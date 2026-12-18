export function makeMove(board, row, col) {
  if (board[row][col] === null) {
    return { valid: true, winner: null };
  }
  return { valid: false };
}
