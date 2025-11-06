/**
 * 棋盘渲染模块
 * 负责在Canvas上绘制棋盘和棋子
 */

/**
 * 棋盘渲染器类
 */
export class BoardRenderer {
  /**
   * @param {HTMLCanvasElement} canvas - Canvas元素
   * @param {number} boardSize - 棋盘大小（格子数）
   */
  constructor(canvas, boardSize = 15) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.boardSize = boardSize;
    this.cellSize = canvas.width / (boardSize + 1); // 留出边距
    this.padding = this.cellSize;
  }

  /**
   * 绘制整个棋盘
   */
  drawBoard() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.drawGrid();
    this.drawStarPoints();
  }

  /**
   * 绘制棋盘网格
   */
  drawGrid() {
    this.ctx.strokeStyle = '#000';
    this.ctx.lineWidth = 1;

    // 绘制竖线
    for (let i = 0; i < this.boardSize; i++) {
      const x = this.padding + i * this.cellSize;
      this.ctx.beginPath();
      this.ctx.moveTo(x, this.padding);
      this.ctx.lineTo(x, this.padding + (this.boardSize - 1) * this.cellSize);
      this.ctx.stroke();
    }

    // 绘制横线
    for (let i = 0; i < this.boardSize; i++) {
      const y = this.padding + i * this.cellSize;
      this.ctx.beginPath();
      this.ctx.moveTo(this.padding, y);
      this.ctx.lineTo(this.padding + (this.boardSize - 1) * this.cellSize, y);
      this.ctx.stroke();
    }
  }

  /**
   * 绘制星位（天元和四个角的标记点）
   */
  drawStarPoints() {
    const starPositions = [
      [3, 3], [3, 11], [11, 3], [11, 11], // 四个角
      [7, 7] // 天元
    ];

    this.ctx.fillStyle = '#000';
    for (const [row, col] of starPositions) {
      const x = this.padding + col * this.cellSize;
      const y = this.padding + row * this.cellSize;
      this.ctx.beginPath();
      this.ctx.arc(x, y, 4, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  /**
   * 绘制单个棋子
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @param {number} player - 玩家标识(1=黑棋, 2=白棋)
   */
  drawPiece(row, col, player) {
    const x = this.padding + col * this.cellSize;
    const y = this.padding + row * this.cellSize;
    const radius = this.cellSize * 0.4;

    // 绘制棋子阴影
    this.ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    this.ctx.shadowBlur = 8;
    this.ctx.shadowOffsetX = 2;
    this.ctx.shadowOffsetY = 2;

    // 绘制棋子
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);

    if (player === 1) {
      // 黑棋 - 渐变效果
      const gradient = this.ctx.createRadialGradient(
        x - radius * 0.3,
        y - radius * 0.3,
        0,
        x,
        y,
        radius
      );
      gradient.addColorStop(0, '#666');
      gradient.addColorStop(1, '#000');
      this.ctx.fillStyle = gradient;
    } else {
      // 白棋 - 渐变效果
      const gradient = this.ctx.createRadialGradient(
        x - radius * 0.3,
        y - radius * 0.3,
        0,
        x,
        y,
        radius
      );
      gradient.addColorStop(0, '#fff');
      gradient.addColorStop(1, '#ddd');
      this.ctx.fillStyle = gradient;
    }

    this.ctx.fill();
    this.ctx.strokeStyle = player === 1 ? '#000' : '#999';
    this.ctx.lineWidth = 1;
    this.ctx.stroke();

    // 重置阴影
    this.ctx.shadowColor = 'transparent';
    this.ctx.shadowBlur = 0;
    this.ctx.shadowOffsetX = 0;
    this.ctx.shadowOffsetY = 0;
  }

  /**
   * 绘制所有棋子
   * @param {Array} board - 棋盘数组
   */
  drawAllPieces(board) {
    for (let row = 0; row < this.boardSize; row++) {
      for (let col = 0; col < this.boardSize; col++) {
        if (board[row][col] !== 0) {
          this.drawPiece(row, col, board[row][col]);
        }
      }
    }
  }

  /**
   * 在最后落子位置绘制标记
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   */
  drawLastMoveMarker(row, col) {
    const x = this.padding + col * this.cellSize;
    const y = this.padding + row * this.cellSize;
    const size = this.cellSize * 0.15;

    this.ctx.strokeStyle = '#f00';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.moveTo(x - size, y);
    this.ctx.lineTo(x + size, y);
    this.ctx.moveTo(x, y - size);
    this.ctx.lineTo(x, y + size);
    this.ctx.stroke();
  }

  /**
   * 将鼠标坐标转换为棋盘坐标
   * @param {number} mouseX - 鼠标X坐标
   * @param {number} mouseY - 鼠标Y坐标
   * @returns {{row: number, col: number}} 棋盘坐标
   */
  getBoardPosition(mouseX, mouseY) {
    const col = Math.round((mouseX - this.padding) / this.cellSize);
    const row = Math.round((mouseY - this.padding) / this.cellSize);
    return { row, col };
  }
}
