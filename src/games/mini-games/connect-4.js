export function makeMove(board, col) {
  // Simple Connect 4 logic: drop a piece in the lowest available row
  for (let row = 5; row >= 0; row--) {
    if (!board[row][col]) {
      return { valid: true, row, winner: null };
    }
  }
  return { valid: false };
}
