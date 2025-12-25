import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { HandGestureService } from '../services/hand-gesture.service';

interface TarotCard {
  id: number;
  name: string;
  image: string;
  description: string;
  upright: string;
  reversed: string;
}

@Component({
  selector: 'app-tarot-selector',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarot-selector.component.html',
  styleUrls: ['./tarot-selector.component.css']
})
export class TarotSelectorComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('videoElement', { static: false }) videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasElement', { static: false }) canvasElement!: ElementRef<HTMLCanvasElement>;
  
  cards: TarotCard[] = [];
  selectedCards: TarotCard[] = [];
  isSelecting = false;
  currentCardIndex = 0;
  handPosition: { x: number; y: number } | null = null;
  swipeDirection: 'left' | 'right' | 'none' = 'none';
  
  constructor(
    private http: HttpClient,
    private handGestureService: HandGestureService
  ) {}

  ngOnInit() {
    this.loadCards();
  }

  ngAfterViewInit() {
    this.initCamera();
  }

  ngOnDestroy() {
    this.handGestureService.cleanup();
  }

  async initCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 }
        } 
      });
      
      if (this.videoElement?.nativeElement) {
        this.videoElement.nativeElement.srcObject = stream;
        this.videoElement.nativeElement.play();
        
        // 初始化手势识别
        await this.handGestureService.initialize(
          this.videoElement.nativeElement,
          this.canvasElement.nativeElement
        );
        
        // 监听手势事件
        this.handGestureService.onHandDetected().subscribe(position => {
          if (this.isSelecting) {
            this.handPosition = position;
          }
        });
        
        this.handGestureService.onSwipeLeft().subscribe(() => {
          if (this.isSelecting) {
            this.swipeLeft();
          }
        });
        
        this.handGestureService.onSwipeRight().subscribe(() => {
          if (this.isSelecting) {
            this.swipeRight();
          }
        });
      }
    } catch (error) {
      console.error('无法访问摄像头:', error);
      alert('无法访问摄像头，请检查权限设置');
    }
  }

  swipeLeft() {
    if (this.currentCardIndex < this.cards.length - 1) {
      this.swipeDirection = 'left';
      this.currentCardIndex++;
      setTimeout(() => {
        this.swipeDirection = 'none';
      }, 300);
    }
  }

  swipeRight() {
    if (this.currentCardIndex > 0) {
      this.swipeDirection = 'right';
      this.currentCardIndex--;
      setTimeout(() => {
        this.swipeDirection = 'none';
      }, 300);
    }
  }

  loadCards() {
    this.http.get<TarotCard[]>('http://localhost/api/get_cards.php')
      .subscribe({
        next: (cards) => {
          this.cards = cards;
        },
        error: (error) => {
          console.error('加载卡片失败:', error);
          // 使用默认卡片数据
          this.loadDefaultCards();
        }
      });
  }

  loadDefaultCards() {
    // 默认的大阿卡纳牌（22张）
    this.cards = [
      { id: 0, name: '愚者', image: '', description: '新的开始，冒险精神', upright: '新的开始，冒险', reversed: '鲁莽，缺乏计划' },
      { id: 1, name: '魔术师', image: '', description: '创造力，行动力', upright: '技能，意志力', reversed: '缺乏方向' },
      { id: 2, name: '女祭司', image: '', description: '直觉，潜意识', upright: '直觉，洞察', reversed: '缺乏连接' },
      { id: 3, name: '皇后', image: '', description: '丰饶，母性', upright: '丰饶，创造力', reversed: '依赖，过度保护' },
      { id: 4, name: '皇帝', image: '', description: '权威，结构', upright: '权威，稳定', reversed: '僵化，控制欲' },
      { id: 5, name: '教皇', image: '', description: '传统，精神指导', upright: '传统，精神指导', reversed: '教条主义，传统束缚' },
      { id: 6, name: '恋人', image: '', description: '爱情，选择', upright: '爱情，选择', reversed: '不和谐，错误选择' },
      { id: 7, name: '战车', image: '', description: '胜利，意志力', upright: '胜利，意志力', reversed: '失控，缺乏方向' },
      { id: 8, name: '力量', image: '', description: '内在力量，耐心', upright: '内在力量，耐心', reversed: '缺乏自信，软弱' },
      { id: 9, name: '隐者', image: '', description: '内省，寻求真理', upright: '内省，寻求真理', reversed: '孤独，过度内省' },
      { id: 10, name: '命运之轮', image: '', description: '变化，周期', upright: '变化，新的周期', reversed: '抗拒变化，坏运气' },
      { id: 11, name: '正义', image: '', description: '平衡，公正', upright: '平衡，公正', reversed: '不平衡，不公正' },
      { id: 12, name: '倒吊人', image: '', description: '牺牲，等待', upright: '牺牲，等待，新视角', reversed: '无意义的牺牲，延迟' },
      { id: 13, name: '死神', image: '', description: '结束，转变', upright: '结束，转变，重生', reversed: '抗拒变化，停滞' },
      { id: 14, name: '节制', image: '', description: '平衡，调和', upright: '平衡，调和，耐心', reversed: '不平衡，过度' },
      { id: 15, name: '恶魔', image: '', description: '束缚，诱惑', upright: '束缚，诱惑', reversed: '摆脱束缚，自由' },
      { id: 16, name: '塔', image: '', description: '突然变化，启示', upright: '突然变化，启示', reversed: '避免灾难，抗拒变化' },
      { id: 17, name: '星星', image: '', description: '希望，灵感', upright: '希望，灵感，平静', reversed: '绝望，失去信心' },
      { id: 18, name: '月亮', image: '', description: '幻觉，恐惧', upright: '幻觉，恐惧，潜意识', reversed: '释放恐惧，面对现实' },
      { id: 19, name: '太阳', image: '', description: '快乐，成功', upright: '快乐，成功，活力', reversed: '过度乐观，缺乏喜悦' },
      { id: 20, name: '审判', image: '', description: '重生，内在召唤', upright: '重生，内在召唤，宽恕', reversed: '缺乏自我意识，自我怀疑' },
      { id: 21, name: '世界', image: '', description: '完成，实现', upright: '完成，实现，旅行', reversed: '未完成，缺乏成就感' }
    ];
  }

  startSelection() {
    this.isSelecting = true;
    this.currentCardIndex = 0;
    this.selectedCards = [];
  }

  selectCurrentCard() {
    if (this.isSelecting && this.cards[this.currentCardIndex]) {
      this.selectedCards.push(this.cards[this.currentCardIndex]);
      this.saveSelectedCard(this.cards[this.currentCardIndex]);
    }
  }

  saveSelectedCard(card: TarotCard) {
    const sessionId = this.getSessionId();
    this.http.post('http://localhost/api/save_selection.php', {
      card_id: card.id,
      timestamp: new Date().toISOString(),
      session_id: sessionId
    }).subscribe({
      next: () => console.log('卡片已保存'),
      error: (error) => console.error('保存失败:', error)
    });
  }

  private getSessionId(): string {
    let sessionId = sessionStorage.getItem('tarot_session_id');
    if (!sessionId) {
      sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      sessionStorage.setItem('tarot_session_id', sessionId);
    }
    return sessionId;
  }

  reset() {
    this.isSelecting = false;
    this.selectedCards = [];
    this.currentCardIndex = 0;
  }
}

