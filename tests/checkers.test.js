import { setupGame, makeMove } from '../src/games/checkers/checkers-engine.js';
import { expect, test } from 'vitest';

test('basic checkers move', () => {
    const { board } = setupGame();
    // Move white piece from row 5, col 0 to row 4, col 1
    const result = makeMove(board, {row: 5, col: 0}, {row: 4, col: 1});
    expect(result.valid).toBe(true);
    expect(result.newBoard[4][1]).toEqual({ type: 'Checker', color: 'white' });
    expect(result.newBoard[5][0]).toBeNull();
});
