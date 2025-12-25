# 快速启动指南

## 前置要求

1. Node.js 18+ 和 npm
2. PHP 7.4+ 和 MySQL 5.7+
3. 现代浏览器（Chrome/Edge 推荐）

## 步骤 1: 安装前端依赖

```bash
npm install
```

## 步骤 2: 设置数据库

### 方法 1: 使用命令行

```bash
mysql -u root -p < database/init.sql
```

### 方法 2: 使用 phpMyAdmin 或其他工具

1. 打开 phpMyAdmin 或 MySQL 客户端
2. 导入 `database/init.sql` 文件

### 方法 3: 手动执行

1. 创建数据库：
```sql
CREATE DATABASE tarot_cards CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. 执行 `database/init.sql` 中的所有 SQL 语句

## 步骤 3: 配置数据库连接

编辑 `api/config.php`，修改以下配置：

```php
define('DB_HOST', 'localhost');
define('DB_USER', 'your_username');  // 修改为你的 MySQL 用户名
define('DB_PASS', 'your_password');  // 修改为你的 MySQL 密码
define('DB_NAME', 'tarot_cards');
```

## 步骤 4: 启动后端 API 服务器

### 方法 1: 使用 PHP 内置服务器（开发环境）

```bash
cd api
php -S localhost:8000
```

### 方法 2: 使用 Apache/Nginx（生产环境）

将 `api` 目录配置为 Web 服务器的文档根目录或虚拟主机。

## 步骤 5: 启动前端开发服务器

在新终端中：

```bash
npm start
```

前端将在 `http://localhost:4200` 启动

## 步骤 6: 访问应用

打开浏览器访问 `http://localhost:4200`

## 故障排除

### 摄像头无法访问

- 确保使用 HTTPS 或 localhost
- 检查浏览器权限设置
- 尝试使用 Chrome 或 Edge 浏览器

### API 请求失败

- 检查后端服务器是否运行
- 检查 `api/config.php` 中的数据库配置
- 查看浏览器控制台的错误信息
- 确保 CORS 配置正确

### 手势识别不工作

- 确保光线充足
- 手部距离摄像头适中（30-60cm）
- 检查浏览器控制台是否有错误
- MediaPipe 模型首次加载可能需要一些时间

## 生产环境部署

1. 构建前端：
```bash
npm run build
```

2. 将 `dist/tarot-selector` 目录部署到 Web 服务器

3. 配置后端 API 路径

4. 确保使用 HTTPS（摄像头功能需要）

