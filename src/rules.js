/**
 * 游戏规则模块
 * 负责判断游戏胜负和游戏状态
 */

// 四个方向：横、竖、左斜、右斜
const DIRECTIONS = [
  { dx: 1, dy: 0 },   // 横向
  { dx: 0, dy: 1 },   // 纵向
  { dx: 1, dy: 1 },   // 右斜
  { dx: 1, dy: -1 }   // 左斜
];

/**
 * 检查指定位置是否在棋盘范围内
 * @param {number} row - 行索引
 * @param {number} col - 列索引
 * @param {number} boardSize - 棋盘大小
 * @returns {boolean} 是否在范围内
 */
export const isInBounds = (row, col, boardSize) => {
  return row >= 0 && row < boardSize && col >= 0 && col < boardSize;
};

/**
 * 检查指定位置在某个方向上的连续棋子数量
 * @param {Array} board - 棋盘数组
 * @param {number} row - 行索引
 * @param {number} col - 列索引
 * @param {number} player - 玩家标识(1或2)
 * @param {Object} direction - 方向向量 {dx, dy}
 * @returns {number} 连续棋子数量
 */
const countInDirection = (board, row, col, player, direction) => {
  const { dx, dy } = direction;
  const boardSize = board.length;
  let count = 0;
  let currentRow = row + dy;
  let currentCol = col + dx;

  // 沿着指定方向计数
  while (
    isInBounds(currentRow, currentCol, boardSize) &&
    board[currentRow][currentCol] === player
  ) {
    count++;
    currentRow += dy;
    currentCol += dx;
  }

  return count;
};

/**
 * 检查是否有玩家获胜
 * @param {Array} board - 棋盘数组
 * @param {number} row - 最后落子的行索引
 * @param {number} col - 最后落子的列索引
 * @param {number} player - 玩家标识(1或2)
 * @returns {boolean} 是否获胜
 */
export const checkWin = (board, row, col, player) => {
  // 检查四个方向
  for (const direction of DIRECTIONS) {
    // 计算正向和反向的连续棋子数量
    const count1 = countInDirection(board, row, col, player, direction);
    const count2 = countInDirection(board, row, col, player, {
      dx: -direction.dx,
      dy: -direction.dy
    });

    // 加上当前位置的1个棋子
    const totalCount = count1 + count2 + 1;

    // 如果连续5个或以上，则获胜
    if (totalCount >= 5) {
      return true;
    }
  }

  return false;
};

/**
 * 检查棋盘是否已满（平局）
 * @param {Array} board - 棋盘数组
 * @returns {boolean} 是否已满
 */
export const isBoardFull = (board) => {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      if (board[row][col] === 0) {
        return false;
      }
    }
  }
  return true;
};

/**
 * 检查指定位置是否可以落子
 * @param {Array} board - 棋盘数组
 * @param {number} row - 行索引
 * @param {number} col - 列索引
 * @returns {boolean} 是否可以落子
 */
export const isValidMove = (board, row, col) => {
  const boardSize = board.length;
  return isInBounds(row, col, boardSize) && board[row][col] === 0;
};
