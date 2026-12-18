# Multiplayer Board Games Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a real-time multiplayer board games application (Chess, Checkers, Tic-Tac-Toe, Connect 4) hosted on GitHub Pages using PeerJS for P2P networking.

**Architecture:** Frontend-only application using Vite, Vanilla JS, and Tailwind CSS. PeerJS manages P2P connections directly between players for real-time state synchronization.

**Tech Stack:** Vite, Vanilla JS, Tailwind CSS, PeerJS.

**Spec:** Provided in pasted context (Lobby, P2P network, Chess/Checkers/Mini-games, GitHub Pages hosting).

## Global Constraints

- GitHub Pages hosting (static frontend).
- PeerJS for real-time P2P (no server-side backend).
- Responsive design (Desktop & Mobile).
- Atomic commits and tags (`v1-lobby`, `v2-echecs`, `v3-dames`, `v4-multijoueur`).

## Review Focus

1. **Network Disconnection:** Players should be alerted if their peer disconnects, and be able to reconnect.
2. **Game State Desync:** If player moves differ, the game should force a state resync.
3. **Turn-based strictness:** The client must strictly enforce whose turn it is.
4. **Mobile Responsiveness:** Touch targets must be sized appropriately (44px+).
5. **Base URL:** GitHub Pages deployment must handle the `base` path correctly.

---

### Task 1: Scaffolding and Lobby System

**Files:**
- Create: `index.html`, `src/main.js`, `src/network/lobby.js`, `tailwind.config.js`
- Test: `tests/lobby.test.js`

**Interfaces:**
- Produces: `initLobby()` -> { roomId: string, peer: Peer }

- [ ] **Step 1: Scaffolding**
- [ ] **Step 2: Implement Lobby (Create/Join)**
- [ ] **Step 3: Verification**
- [ ] **Step 4: Commit with tag `v1-lobby`**
