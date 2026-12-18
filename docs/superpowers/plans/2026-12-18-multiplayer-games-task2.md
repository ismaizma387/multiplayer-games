# Task 2: Chess Rules Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the core chess rules and board rendering, including piece movement, castling, en passant, and check/checkmate detection.

**Architecture:** The chess logic will be in `src/games/chess/`. The board rendering will use the PeerJS connection established in Task 1 to synchronize state between players.

**Tech Stack:** Vite, Vanilla JS, Tailwind CSS, PeerJS.

**Spec:** Multiplayer Board Games Spec (see Task 1 plan doc).

## Global Constraints

- All chess rules must be implemented according to FIDE standards.
- Board state must be synchronizable via PeerJS (PeerJS `peer.id` and `peer.connect()` used from Task 1).
- Must support 2-player turn-based mode.
- No heavy chess libraries; logic should be vanilla JS for GitHub Pages compatibility.

## Review Focus

1. **Piece Movement Validation:** Ensure each piece type moves according to FIDE rules.
2. **Check/Checkmate Detection:** Logic must correctly identify when a king is in check or checkmate.
3. **Castling Logic:** Must verify that castling is legal (king not in check, path not crossed, rook not moved).
4. **En Passant Logic:** Must handle the special pawn capture rule correctly.
5. **Turn Synchronization:** The PeerJS connection from Task 1 must correctly sync whose turn it is.

---

### Task 2: Chess Rules and Board

**Files:**
- Create: `src/games/chess/chess-engine.js`
- Modify: `src/network/lobby.js` (add turn sync)
- Test: `tests/chess.test.js`

**Interfaces:**
- Consumes: `peer` object from Task 1 lobby, `roomId`
- Produces: `makeMove(piece, from, to)` -> { valid: boolean, reason?: string }, `getBoardState()` -> array

- [ ] **Step 1: Write the failing test**

```javascript
import { setupGame, makeMove } from '../src/games/chess/chess-engine';

test('Pawn moves forward one square', () => {
  const { board, currentPlayer } = setupGame();
  const result = makeMove(board, 'Pawn', { from: { row: 1, col: 0 }, to: { row: 2, col: 0 } });
  expect(result.valid).toBe(true);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- tests/chess.test.js`
Expected: FAIL with "function not defined" or similar.

- [ ] **Step 3: Implement `chess-engine.js`**

Implement the minimal chess engine logic: board representation, piece movement vectors, turn tracking.

One line on the approach: Use a 2D array for the 8x8 board. Track piece types and colors.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- tests/chess.test.js`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add tests/chess.test.js src/games/chess/chess-engine.js
git commit -m "feat: add chess engine with basic piece movement"
```
