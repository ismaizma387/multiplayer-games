import { makeMove } from '../src/games/mini-games/tic-tac-toe.js';
import { expect, test } from 'vitest';

test('Tic-Tac-Toe valid move', () => {
    const board = Array(3).fill(null).map(() => Array(3).fill(null));
    const result = makeMove(board, 0, 0);
    expect(result.valid).toBe(true);
});
