/**
 * 入口文件
 * 初始化游戏并设置UI交互
 */

import { GomokuGame } from './game.js';

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', () => {
  // 获取DOM元素
  const canvas = document.getElementById('game-board');
  const currentPlayerElement = document.getElementById('current-player');
  const gameStatusElement = document.getElementById('game-status');
  const restartButton = document.getElementById('restart-btn');
  const undoButton = document.getElementById('undo-btn');

  // 创建游戏实例
  const game = new GomokuGame(canvas);

  /**
   * 更新UI显示当前玩家
   */
  const updatePlayerDisplay = () => {
    currentPlayerElement.textContent = game.getCurrentPlayerName();
    currentPlayerElement.style.color = game.currentPlayer === 1 ? '#333' : '#667eea';
  };

  /**
   * 更新游戏状态显示
   * @param {string} message - 要显示的消息
   */
  const updateGameStatus = (message) => {
    gameStatusElement.textContent = message;
  };

  /**
   * 清除游戏状态显示
   */
  const clearGameStatus = () => {
    gameStatusElement.textContent = '';
  };

  // 设置游戏回调函数
  game.onPlayerChange = () => {
    updatePlayerDisplay();
    clearGameStatus();
  };

  game.onGameEnd = () => {
    if (game.winner === 0) {
      updateGameStatus('游戏平局！');
    } else {
      updateGameStatus(`🎉 ${game.getWinnerName()}获胜！`);
    }
    // 游戏结束后禁用悔棋按钮
    undoButton.disabled = true;
  };

  game.onRestart = () => {
    updatePlayerDisplay();
    clearGameStatus();
    undoButton.disabled = false;
  };

  // 重新开始按钮事件
  restartButton.addEventListener('click', () => {
    game.restart();
  });

  // 悔棋按钮事件
  undoButton.addEventListener('click', () => {
    const success = game.undo();
    if (!success) {
      // 如果悔棋失败，可以给用户一个提示
      updateGameStatus('无法悔棋');
      setTimeout(() => clearGameStatus(), 1500);
    }
  });

  // 初始化显示
  updatePlayerDisplay();
  clearGameStatus();
});
