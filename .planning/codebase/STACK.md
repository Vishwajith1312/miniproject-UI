# Stack

## Languages & Runtime

| Technology | Version | Notes |
|-----------|---------|-------|
| JavaScript (JSX) | ES2020+ | ES modules (`"type": "module"`) |
| CSS | Vanilla | No preprocessors or utility frameworks |
| HTML | 5 | Standard entry points |

## Frameworks & Libraries

### Root Project (`/`)

| Dependency | Version | Purpose |
|-----------|---------|---------|
| React | ^18.2.0 | UI framework |
| React DOM | ^18.2.0 | DOM renderer |
| Vite | ^5.0.0 | Build tool / Dev server |

### `nutrisnap-new/` Sub-project

| Dependency | Version | Purpose |
|-----------|---------|---------|
| React | ^19.2.4 | UI framework (newer major version) |
| React DOM | ^19.2.4 | DOM renderer |
| Recharts | ^3.8.1 | Charting library (BarChart for nutrition data) |
| Vite | ^8.0.1 | Build tool / Dev server |
| ESLint | ^9.39.4 | Linting |
| @vitejs/plugin-react | ^6.0.1 | React support for Vite |

## Fonts

- **Fredoka** (400, 500, 600) — Headings, branding
- **Poppins** (300, 400, 500, 600) — Body text (root project)
- **Nunito** (400, 600, 700) — Body text (nutrisnap-new)

Loaded via Google Fonts CDN in `index.html`.

## Build & Dev

| Script | Command | Notes |
|--------|---------|-------|
| `dev` | `vite` | Local dev server with HMR |
| `build` | `vite build` | Production build |
| `preview` | `vite preview` | Preview production build |
| `lint` | `eslint .` | Only in `nutrisnap-new/` |

## Configuration

- `vite.config.js` — Minimal: only `@vitejs/plugin-react` plugin
- No TypeScript configuration
- No environment variable files (`.env`) found
- No path aliases configured

## Key Observations

- **Two separate Vite projects** exist in the workspace: root (`/`) and `nutrisnap-new/`
- Root project uses React 18, `nutrisnap-new` uses React 19 — version mismatch
- Both projects have their own `node_modules/`, `package.json`, and `vite.config.js`
- No routing library installed (everything is in a single `App.jsx`)
- No state management library (only React `useState`)
- No CSS preprocessors or utility frameworks (all vanilla CSS)
