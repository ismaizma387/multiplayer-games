import { setupGame, makeMove } from '../src/games/chess/chess-engine';
import { test, expect } from 'vitest';

test('Pawn moves forward one square', () => {
  const { board, currentPlayer } = setupGame();
  const result = makeMove(board, 'Pawn', { from: { row: 1, col: 0 }, to: { row: 2, col: 0 } });
  expect(result.valid).toBe(true);
});

test('Pawn cannot move forward if blocked', () => {
  const { board, currentPlayer } = setupGame();
  board[2][0] = { type: 'Pawn', color: 'black' }; // Blocked
  const result = makeMove(board, 'Pawn', { from: { row: 1, col: 0 }, to: { row: 2, col: 0 } });
  expect(result.valid).toBe(false);
});
