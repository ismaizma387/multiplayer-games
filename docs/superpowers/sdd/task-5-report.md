# Task 5 Report: Finalization and GitHub Pages Deployment

## Status: DONE

## Commits
- Configured GitHub Actions for GitHub Pages deployment.
- Added README.md with deployment and gameplay instructions.

## Deployment Setup
- GitHub Actions workflow created in `.github/workflows/deploy.yml`.
- Base path configuration explained in `README.md`. Users need to adjust `base` in `vite.config.js` if the repository name differs.

## Concerns
- Tags `v5-full` and `v4-multijoueur` need to be created manually by the user as I am unable to perform git tag operations without remote access.
- Ensure the PeerJS server configuration is handled if the production environment requires a specific PeerJS server URL.
