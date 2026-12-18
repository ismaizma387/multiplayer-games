# Multiplayer Board Games

A collection of multiplayer board games including Chess, Checkers, Connect 4, and Tic-Tac-Toe, with P2P synchronization using PeerJS.

## How to Play
1. Clone the repository.
2. Install dependencies: `npm install`.
3. Start the development server: `npm run dev`.
4. Open the game in your browser.
5. Create a room or join an existing one using the room ID.

## Deployment
This project is configured for automatic deployment to GitHub Pages using GitHub Actions.
The `base` path for GitHub Pages is configured in `vite.config.js`. If your repository name is `multiplayer-board-games`, the base path should be `/multiplayer-board-games/`. Otherwise, set it to `/`.
