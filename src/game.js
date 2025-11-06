/**
 * 游戏逻辑主文件
 * 管理游戏状态、玩家操作和游戏流程
 */

import { BoardRenderer } from './board.js';
import { checkWin, isBoardFull, isValidMove } from './rules.js';

/**
 * 五子棋游戏类
 */
export class GomokuGame {
  /**
   * @param {HTMLCanvasElement} canvas - Canvas元素
   * @param {number} boardSize - 棋盘大小
   */
  constructor(canvas, boardSize = 15) {
    this.boardSize = boardSize;
    this.renderer = new BoardRenderer(canvas, boardSize);
    this.canvas = canvas;

    // 初始化游戏状态
    this.board = this.createEmptyBoard();
    this.currentPlayer = 1; // 1=黑棋, 2=白棋
    this.gameOver = false;
    this.winner = null;
    this.moveHistory = []; // 记录落子历史用于悔棋
    this.lastMove = null; // 记录最后一步

    // 绑定事件
    this.setupEventListeners();

    // 初始绘制
    this.render();
  }

  /**
   * 创建空棋盘
   * @returns {Array} 二维数组表示的空棋盘
   */
  createEmptyBoard() {
    return Array(this.boardSize)
      .fill(null)
      .map(() => Array(this.boardSize).fill(0));
  }

  /**
   * 设置事件监听器
   */
  setupEventListeners() {
    this.canvas.addEventListener('click', (e) => this.handleClick(e));
  }

  /**
   * 处理点击事件
   * @param {MouseEvent} e - 鼠标事件
   */
  handleClick(e) {
    if (this.gameOver) {
      return;
    }

    // 获取鼠标相对于canvas的坐标
    const rect = this.canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // 转换为棋盘坐标
    const { row, col } = this.renderer.getBoardPosition(mouseX, mouseY);

    // 尝试落子
    this.makeMove(row, col);
  }

  /**
   * 落子
   * @param {number} row - 行索引
   * @param {number} col - 列索引
   * @returns {boolean} 是否成功落子
   */
  makeMove(row, col) {
    // 检查是否可以落子
    if (!isValidMove(this.board, row, col)) {
      return false;
    }

    // 落子
    this.board[row][col] = this.currentPlayer;

    // 记录到历史
    this.moveHistory.push({
      row,
      col,
      player: this.currentPlayer
    });

    this.lastMove = { row, col };

    // 重新渲染
    this.render();

    // 检查是否获胜
    if (checkWin(this.board, row, col, this.currentPlayer)) {
      this.gameOver = true;
      this.winner = this.currentPlayer;
      this.onGameEnd();
      return true;
    }

    // 检查是否平局
    if (isBoardFull(this.board)) {
      this.gameOver = true;
      this.winner = 0; // 0表示平局
      this.onGameEnd();
      return true;
    }

    // 切换玩家
    this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
    this.onPlayerChange();

    return true;
  }

  /**
   * 悔棋
   * @returns {boolean} 是否成功悔棋
   */
  undo() {
    if (this.moveHistory.length === 0 || this.gameOver) {
      return false;
    }

    // 取出最后一步
    const lastMove = this.moveHistory.pop();

    // 清空该位置
    this.board[lastMove.row][lastMove.col] = 0;

    // 更新最后一步标记
    if (this.moveHistory.length > 0) {
      const prevMove = this.moveHistory[this.moveHistory.length - 1];
      this.lastMove = { row: prevMove.row, col: prevMove.col };
    } else {
      this.lastMove = null;
    }

    // 切换回上一个玩家
    this.currentPlayer = lastMove.player;

    // 重新渲染
    this.render();
    this.onPlayerChange();

    return true;
  }

  /**
   * 重新开始游戏
   */
  restart() {
    this.board = this.createEmptyBoard();
    this.currentPlayer = 1;
    this.gameOver = false;
    this.winner = null;
    this.moveHistory = [];
    this.lastMove = null;
    this.render();
    this.onPlayerChange();
    this.onRestart();
  }

  /**
   * 渲染棋盘和棋子
   */
  render() {
    this.renderer.drawBoard();
    this.renderer.drawAllPieces(this.board);

    // 标记最后一步
    if (this.lastMove) {
      this.renderer.drawLastMoveMarker(this.lastMove.row, this.lastMove.col);
    }
  }

  /**
   * 获取当前玩家名称
   * @returns {string} 玩家名称
   */
  getCurrentPlayerName() {
    return this.currentPlayer === 1 ? '黑棋' : '白棋';
  }

  /**
   * 获取胜者名称
   * @returns {string} 胜者名称
   */
  getWinnerName() {
    if (this.winner === 0) {
      return '平局';
    }
    return this.winner === 1 ? '黑棋' : '白棋';
  }

  // 以下方法可以被外部重写以实现自定义行为

  /**
   * 玩家切换时的回调
   */
  onPlayerChange() {
    // 可由外部重写
  }

  /**
   * 游戏结束时的回调
   */
  onGameEnd() {
    // 可由外部重写
  }

  /**
   * 重新开始时的回调
   */
  onRestart() {
    // 可由外部重写
  }
}
