import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { Hands } from '@mediapipe/hands';

interface HandPosition {
  x: number;
  y: number;
}

@Injectable({
  providedIn: 'root'
})
export class HandGestureService {
  private hands!: Hands;
  private videoElement!: HTMLVideoElement;
  private canvasElement!: HTMLCanvasElement;
  private animationFrameId!: number;
  private handDetectedSubject = new Subject<HandPosition>();
  private swipeLeftSubject = new Subject<void>();
  private swipeRightSubject = new Subject<void>();
  
  private lastHandPosition: HandPosition | null = null;
  private swipeThreshold = 80; // 滑动检测阈值
  private lastSwipeTime = 0;
  private swipeCooldown = 800; // 滑动冷却时间（毫秒）
  private isRunning = false;

  onHandDetected(): Observable<HandPosition> {
    return this.handDetectedSubject.asObservable();
  }

  onSwipeLeft(): Observable<void> {
    return this.swipeLeftSubject.asObservable();
  }

  onSwipeRight(): Observable<void> {
    return this.swipeRightSubject.asObservable();
  }

  async initialize(videoElement: HTMLVideoElement, canvasElement: HTMLCanvasElement): Promise<void> {
    this.videoElement = videoElement;
    this.canvasElement = canvasElement;
    
    // 等待视频元数据加载
    await new Promise<void>((resolve) => {
      const onLoadedMetadata = () => {
        canvasElement.width = videoElement.videoWidth;
        canvasElement.height = videoElement.videoHeight;
        videoElement.removeEventListener('loadedmetadata', onLoadedMetadata);
        resolve();
      };
      
      if (videoElement.readyState >= 1) {
        // 如果已经加载，直接设置
        canvasElement.width = videoElement.videoWidth || 640;
        canvasElement.height = videoElement.videoHeight || 480;
        resolve();
      } else {
        videoElement.addEventListener('loadedmetadata', onLoadedMetadata);
      }
    });

    this.hands = new Hands({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
      }
    });

    this.hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });

    this.hands.onResults((results) => {
      this.processResults(results);
    });

    // 开始处理视频帧
    this.isRunning = true;
    this.processVideo();
  }

  private processVideo(): void {
    if (!this.isRunning || !this.videoElement) return;

    if (this.videoElement.readyState === this.videoElement.HAVE_ENOUGH_DATA) {
      this.hands.send({ image: this.videoElement });
    }

    this.animationFrameId = requestAnimationFrame(() => this.processVideo());
  }

  private processResults(results: any): void {
    const ctx = this.canvasElement.getContext('2d');
    if (!ctx) return;

    // 清空画布
    ctx.save();
    ctx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);
    ctx.drawImage(results.image, 0, 0, this.canvasElement.width, this.canvasElement.height);

    // 如果检测到手
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      const handLandmarks = results.multiHandLandmarks[0];
      
      // 计算手部中心位置（使用手腕和手指的平均位置）
      const wrist = handLandmarks[0];
      const indexFingerBase = handLandmarks[5];
      
      const handCenter = {
        x: ((wrist.x + indexFingerBase.x) / 2) * this.canvasElement.width,
        y: ((wrist.y + indexFingerBase.y) / 2) * this.canvasElement.height
      };

      // 绘制手部关键点
      this.drawHandLandmarks(ctx, handLandmarks);

      // 检测滑动
      this.detectSwipe(handCenter);

      // 发送手部位置
      this.handDetectedSubject.next(handCenter);
      this.lastHandPosition = handCenter;
    } else {
      this.lastHandPosition = null;
    }

    ctx.restore();
  }

  private drawHandLandmarks(ctx: CanvasRenderingContext2D, landmarks: any[]): void {
    // 绘制连接线
    ctx.strokeStyle = '#00FF00';
    ctx.lineWidth = 2;

    const connections = [
      [0, 1], [1, 2], [2, 3], [3, 4], // 拇指
      [0, 5], [5, 6], [6, 7], [7, 8], // 食指
      [0, 9], [9, 10], [10, 11], [11, 12], // 中指
      [0, 13], [13, 14], [14, 15], [15, 16], // 无名指
      [0, 17], [17, 18], [18, 19], [19, 20], // 小指
      [5, 9], [9, 13], [13, 17] // 手掌连接
    ];

    connections.forEach(([start, end]) => {
      const startPoint = landmarks[start];
      const endPoint = landmarks[end];
      ctx.beginPath();
      ctx.moveTo(startPoint.x * this.canvasElement.width, startPoint.y * this.canvasElement.height);
      ctx.lineTo(endPoint.x * this.canvasElement.width, endPoint.y * this.canvasElement.height);
      ctx.stroke();
    });

    // 绘制关键点
    ctx.fillStyle = '#FF0000';
    landmarks.forEach((landmark) => {
      ctx.beginPath();
      ctx.arc(
        landmark.x * this.canvasElement.width, 
        landmark.y * this.canvasElement.height, 
        4, 
        0, 
        2 * Math.PI
      );
      ctx.fill();
    });
  }

  private detectSwipe(currentPosition: HandPosition): void {
    if (!this.lastHandPosition) return;

    const now = Date.now();
    if (now - this.lastSwipeTime < this.swipeCooldown) return;

    const deltaX = currentPosition.x - this.lastHandPosition.x;
    const absDeltaX = Math.abs(deltaX);

    // 检测水平滑动（只检测较大的移动）
    if (absDeltaX > this.swipeThreshold) {
      if (deltaX > 0) {
        // 向右滑动
        this.swipeRightSubject.next();
        this.lastSwipeTime = now;
      } else {
        // 向左滑动
        this.swipeLeftSubject.next();
        this.lastSwipeTime = now;
      }
    }
  }

  cleanup(): void {
    this.isRunning = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    if (this.hands) {
      this.hands.close();
    }
  }
}
