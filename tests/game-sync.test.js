import { GameSync } from '../src/network/game-sync.js';
import { expect, test, vi } from 'vitest';

// Mock PeerJS
vi.mock('peerjs', () => {
  return {
    default: class Peer {
      constructor(id) { this.id = id; }
      connect(remoteId) {
        return {
          on: vi.fn(),
          send: vi.fn(),
          close: vi.fn(),
          peer: remoteId
        };
      }
    }
  };
});

test('GameSync handles turn management', () => {
  const game = new GameSync('player1', 'white');
  game.setTurn('white');
  expect(game.canMove()).toBe(true);

  game.setTurn('black');
  expect(game.canMove()).toBe(false);
});

test('GameSync handles new game', () => {
    const game = new GameSync('player1');
    game.connection = { send: vi.fn() };
    game.newGame();
    expect(game.gameOver).toBe(false);
    expect(game.turn).toBe('white');
    expect(game.connection.send).toHaveBeenCalledWith({ type: 'new-game' });
});
