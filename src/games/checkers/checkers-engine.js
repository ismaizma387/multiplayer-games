export function setupGame() {
  const board = Array(8).fill(null).map(() => Array(8).fill(null));
  // Initialize checkers
  for (let row = 0; row < 3; row++) {
    for (let col = (row % 2 === 0 ? 1 : 0); col < 8; col += 2) {
      board[row][col] = { type: 'Checker', color: 'black' };
    }
  }
  for (let row = 5; row < 8; row++) {
    for (let col = (row % 2 === 0 ? 1 : 0); col < 8; col += 2) {
      board[row][col] = { type: 'Checker', color: 'white' };
    }
  }
  return { board, currentPlayer: 'white' };
}

export function makeMove(board, from, to) {
  // Simple check for move (diagonal forward)
  const piece = board[from.row][from.col];
  if (!piece) return { valid: false };

  const rowDiff = to.row - from.row;
  const colDiff = Math.abs(to.col - from.col);

  // Normal move
  if (colDiff === 1 && (piece.color === 'white' ? rowDiff === -1 : rowDiff === 1)) {
    if (!board[to.row][to.col]) {
      const newBoard = board.map(row => [...row]);
      newBoard[to.row][to.col] = piece;
      newBoard[from.row][from.col] = null;
      return { valid: true, newBoard };
    }
  }

  return { valid: false };
}
