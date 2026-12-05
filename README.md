# ChauLe19.github.io

[![Deploy](https://github.com/ChauLe19/ChauLe19.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/ChauLe19/ChauLe19.github.io/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fchaule19.github.io)](https://chaule19.github.io)

My personal portfolio site, built with React and Vite and deployed to GitHub Pages.

**Live site:** https://chaule19.github.io

## Tech Stack

- **React 18** with Vite
- **react-markdown** for blog rendering
- Deployed via **GitHub Actions** to GitHub Pages

## Getting Started

```bash
npm install
npm start        # dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview production build locally
```

## Deployment

Pushing to `main` triggers a GitHub Actions workflow that builds and deploys the site automatically.

To deploy manually:

```bash
npm run deploy
```
