# 塔罗牌在线选择器

一个基于 Angular + TypeScript 前端和 PHP + MySQL 后端的塔罗牌选择程序，支持通过摄像头手势识别进行交互。

## 功能特性

- 🔮 22张大阿卡纳塔罗牌
- 📹 摄像头手势识别
- 👋 手势滑动切换卡片
- 💾 选择记录保存到数据库
- 🎨 现代化的 UI 设计

## 技术栈

### 前端
- Angular 17+
- TypeScript
- MediaPipe Hands（手势识别）

### 后端
- PHP 7.4+
- MySQL 5.7+
- RESTful API

## 安装步骤

### 1. 安装前端依赖

```bash
npm install
```

### 2. 配置数据库

1. 确保 MySQL 服务正在运行
2. 导入数据库结构：

```bash
mysql -u root -p < database/init.sql
```

或手动执行 `database/init.sql` 文件中的 SQL 语句。

3. 修改 `api/config.php` 中的数据库配置：

```php
define('DB_HOST', 'localhost');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
define('DB_NAME', 'tarot_cards');
```

### 3. 配置后端 API

确保 PHP 服务正在运行，并将 `api` 目录配置为可访问的 Web 目录。

例如使用 PHP 内置服务器：

```bash
cd api
php -S localhost:8000
```

### 4. 更新前端 API 地址

如果后端 API 地址不是 `http://localhost/api`，请修改 `src/app/tarot-selector/tarot-selector.component.ts` 中的 API 地址。

### 5. 启动开发服务器

```bash
npm start
```

浏览器访问 `http://localhost:4200`

## 使用说明

1. 点击"开始选牌"按钮
2. 允许浏览器访问摄像头
3. 在摄像头前左右移动手来浏览卡片
4. 找到想要的卡片后，点击"选择当前牌"
5. 可以多次选择多张卡片
6. 点击"重置"开始新的选择

## 项目结构

```
tarot/
├── src/                    # Angular 前端源码
│   ├── app/
│   │   ├── services/       # 服务
│   │   │   └── hand-gesture.service.ts
│   │   └── tarot-selector/ # 主组件
│   └── ...
├── api/                    # PHP 后端 API
│   ├── config.php         # 数据库配置
│   ├── get_cards.php      # 获取卡片列表
│   └── save_selection.php # 保存选择记录
├── database/              # 数据库脚本
│   └── init.sql          # 初始化 SQL
└── package.json          # 前端依赖配置
```

## API 接口

### GET /api/get_cards.php
获取所有塔罗牌列表

**响应：**
```json
[
  {
    "id": 0,
    "name": "愚者",
    "image": "",
    "description": "新的开始，冒险精神",
    "upright": "新的开始，冒险",
    "reversed": "鲁莽，缺乏计划"
  }
]
```

### POST /api/save_selection.php
保存卡片选择记录

**请求体：**
```json
{
  "card_id": 0,
  "timestamp": "2024-01-01T00:00:00.000Z",
  "session_id": "optional_session_id"
}
```

**响应：**
```json
{
  "success": true,
  "message": "卡片选择已保存",
  "selection_id": 1
}
```

## 注意事项

1. 需要 HTTPS 或 localhost 环境才能访问摄像头
2. 手势识别需要良好的光照条件
3. 建议在 Chrome 或 Edge 浏览器中使用
4. 确保摄像头权限已授予浏览器

## 许可证

MIT License

