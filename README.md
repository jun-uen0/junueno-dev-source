# junueno.dev — source

Source for <https://junueno.dev>, my personal site / lightweight tech blog.

> **Snapshot, not the live source.** The actively edited source lives in a private repo and is mirrored here as a periodic snapshot for portfolio visibility. Last refresh: 2026-05.

## Stack

- React 18 + TypeScript (Create React App)
- MUI v6 (`@mui/material`, `@emotion/react`, `@emotion/styled`)
- React Router v7 (SPA routing with fallback to `index.html`)
- `react-markdown` + `react-syntax-highlighter` for article rendering
- Firebase Hosting for static deployment (custom domain `junueno.dev`)

## Layout

```
src/
├── App.tsx                  # Root component
├── components/Layout/       # Layout shell (NavBar, SideBar, CardArea, ContentsArea)
├── contents/*.json          # Section metadata (about / algorithms / projects / etc.)
└── contexts/                # ThemeContext, etc.

public/
└── articles/                # Markdown article sources (ja / en / th variants)
    ├── about/               # Profile pages
    └── articles/            # Published technical notes
```

Article content under `public/articles/` is loaded at runtime by language and route — adding a new article is just dropping a Markdown file in the right directory and registering it in `src/contents/*.json`.

## Running locally

```bash
nvm use           # Node version pinned in .nvmrc
npm install
npm start         # http://localhost:3000
```

## Deploying

Manual via Firebase CLI:

```bash
sh ./scripts/deploy.sh
```

(`scripts/deploy.sh` runs `npm run build` then `firebase deploy`, gated on an interactive login + project confirmation.)

## Why a snapshot?

The active source carries some workflow-specific commit history that I'd rather not publish (rapid iteration on profile content, branch-level experimentation). This repo is a periodic snapshot of the deployable state — enough to demonstrate stack and architecture, without the messy intermediate history.
