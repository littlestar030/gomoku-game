# 五子棋游戏 (Gomoku Game)

一个基于Web的五子棋小游戏，使用原生JavaScript和Canvas实现。

## 功能特性

- ✨ 精美的棋盘和棋子渲染
- 🎮 支持双人对战
- ↩️ 悔棋功能
- 🔄 重新开始
- 📱 响应式设计
- 🎨 现代化UI界面

## 游戏规则

1. 黑棋先行，双方轮流落子
2. 在横、竖、斜任一方向形成连续五个棋子即获胜
3. 点击棋盘交叉点位置落子
4. 棋盘填满且无人获胜则为平局

## 项目结构

```
gomoku-game/
├── index.html          # HTML入口文件
├── package.json        # 项目配置
├── tsconfig.json       # TypeScript配置
├── README.md           # 项目说明文档
└── src/
    ├── main.js         # 入口文件
    ├── game.js         # 游戏逻辑
    ├── board.js        # 棋盘渲染
    ├── rules.js        # 游戏规则
    └── styles.css      # 样式文件
```

## 技术栈

- 原生 JavaScript (ES6+)
- Canvas API
- CSS3
- Vite (开发服务器和构建工具)

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:5173` 即可开始游戏。

### 构建项目

```bash
npm run build
```

构建后的文件将输出到 `dist` 目录。

### 类型检查

```bash
npm run typecheck
```

## 代码架构

### 模块说明

#### `rules.js` - 游戏规则模块
- `checkWin()` - 检查是否有玩家获胜
- `isBoardFull()` - 检查棋盘是否已满
- `isValidMove()` - 检查落子是否有效

#### `board.js` - 棋盘渲染模块
- `BoardRenderer` 类 - 负责绘制棋盘、棋子和标记
- 支持高质量的Canvas渲染
- 棋子渐变和阴影效果

#### `game.js` - 游戏逻辑模块
- `GomokuGame` 类 - 管理游戏状态和流程
- 支持落子、悔棋、重新开始等操作
- 提供回调接口供UI层使用

#### `main.js` - 入口模块
- 初始化游戏实例
- 绑定UI事件
- 更新游戏状态显示

## 开发规范

- 使用ES模块（import/export）语法
- 采用解构导入方式
- 代码包含中文注释
- 完成修改后进行类型检查

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## License

MIT
