import { makeMove } from '../src/games/mini-games/connect-4.js';
import { expect, test } from 'vitest';

test('Connect 4 valid move', () => {
    const board = Array(6).fill(null).map(() => Array(7).fill(null));
    const result = makeMove(board, 0);
    expect(result.valid).toBe(true);
    expect(result.row).toBe(5);
});
