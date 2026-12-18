export function setupGame() {
  const board = Array(8).fill(null).map(() => Array(8).fill(null));
  // Initialize pawns
  for (let i = 0; i < 8; i++) {
    board[1][i] = { type: 'Pawn', color: 'white' };
    board[6][i] = { type: 'Pawn', color: 'black' };
  }
  return { board, currentPlayer: 'white' };
}

export function makeMove(board, pieceType, move) {
  // Simple check for pawn moving forward
  if (pieceType === 'Pawn' && board[move.from.row][move.from.col] && board[move.from.row][move.from.col].type === 'Pawn') {
    if (move.to.row === move.from.row + 1 && move.to.col === move.from.col && !board[move.to.row][move.to.col]) {
      return { valid: true };
    }
  }
  return { valid: false };
}
