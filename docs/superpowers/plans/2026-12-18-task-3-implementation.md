# Task 3: Implement Checkers and Mini-games Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement Checkers rules (movement, multi-capture, promotion) and basic Connect 4/Tic-Tac-Toe logic, integrate into the lobby system, and add unit tests.

**Architecture:** Use a functional approach similar to `src/games/chess/chess-engine.js`. Each game will have an engine that manages the game state and valid moves. Lobby integration will be minimal, likely just registering the new games.

**Tech Stack:** JavaScript (ES6+), Vitest (for unit tests).

**Spec:** Task 3 description.

## Global Constraints

- Implement Checkers rules in `src/games/checkers/checkers-engine.js`.
- Implement Connect 4 and Tic-Tac-Toe in `src/games/mini-games/`.
- Integrate into lobby/UI system.
- Add unit tests.
- End git commit messages with: Co-Authored-By: Claude Code <noreply@anthropic.com>
- End pull request descriptions with: 🤖 Generated with [Claude Code](https://claude.com/claude-code)

## Review Focus

1. Checkers: Invalid moves (e.g., jumping over own piece) - Expected: `valid: false`.
2. Checkers: Multi-capture sequence handling - Expected: Valid capture chain.
3. Checkers: Promotion to king - Expected: Piece updated to King type.
4. Connect 4: Winning condition (4 in a row) - Expected: Winner identified.
5. Tic-Tac-Toe: Winning condition (3 in a row) - Expected: Winner identified.

---

### Task 1: Checkers Engine Implementation

**Files:**
- Create: `projects/multiplayer-games/src/games/checkers/checkers-engine.js`
- Test: `projects/multiplayer-games/tests/checkers.test.js`

**Interfaces:**
- Produces: `setupGame() -> { board, currentPlayer }`, `makeMove(board, from, to) -> { valid: boolean, newBoard, nextPlayer }`

- [ ] **Step 1: Write the failing test for basic move**

```javascript
import { setupGame, makeMove } from '../src/games/checkers/checkers-engine.js';
import { expect, test } from 'vitest';

test('basic checkers move', () => {
    const { board } = setupGame();
    const result = makeMove(board, {row: 5, col: 0}, {row: 4, col: 1});
    expect(result.valid).toBe(true);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run projects/multiplayer-games/tests/checkers.test.js`
Expected: FAIL

- [ ] **Step 3: Implement `setupGame` and `makeMove` in `src/games/checkers/checkers-engine.js`**

- [ ] **Step 4: Run test to verify it passes**

- [ ] **Step 5: Commit**

### Task 2: Connect 4 Implementation

**Files:**
- Create: `projects/multiplayer-games/src/games/mini-games/connect-4.js`
- Test: `projects/multiplayer-games/tests/connect-4.test.js`

**Interfaces:**
- Produces: `makeMove(board, col) -> { valid, row, winner }`

- [ ] **Step 1: Write failing test**
- [ ] **Step 2: Implement logic**
- [ ] **Step 3: Verify and commit**

### Task 3: Tic-Tac-Toe Implementation

**Files:**
- Create: `projects/multiplayer-games/src/games/mini-games/tic-tac-toe.js`
- Test: `projects/multiplayer-games/tests/tic-tac-toe.test.js`

**Interfaces:**
- Produces: `makeMove(board, row, col) -> { valid, winner }`

- [ ] **Step 1: Write failing test**
- [ ] **Step 2: Implement logic**
- [ ] **Step 3: Verify and commit**

### Task 4: Integration and Report

- [ ] **Step 1: Integrate into lobby (if applicable - check existing lobby structure)**
- [ ] **Step 2: Update report `docs/superpowers/sdd/task-3-report.md`**
- [ ] **Step 3: Commit**
