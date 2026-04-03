# Architecture

## Pattern

**Monolithic Single-Page Application (SPA)** — All UI and logic lives in a single `App.jsx` component per project. No component decomposition, no routing, no state management library.

## Layers

```
┌────────────────────────────────────┐
│          index.html                │  Entry point
├────────────────────────────────────┤
│          main.jsx                  │  React root mount
├────────────────────────────────────┤
│          App.jsx                   │  All UI + logic (monolithic)
├────────────────────────────────────┤
│     style.css / App.css            │  Styling (vanilla CSS)
│        index.css                   │  CSS variables & resets
└────────────────────────────────────┘
```

No service layer, no API layer, no routing layer, no utility modules.

## Data Flow

### Root Project (`/`)

```
App.jsx renders static content → No state, no data flow
```

- Pure presentational landing page
- No user interaction beyond hover effects
- External CDN images loaded directly in JSX

### `nutrisnap-new/` Sub-project

```
App.jsx
  ├── loggedIn state → toggles Login vs Main view
  ├── dark state → toggles CSS class on root div
  ├── image state → stores uploaded file preview URL
  └── result state → stores random mock nutrition data
        └── chartData derived → feeds Recharts BarChart
```

- Login is a simple boolean toggle (no validation, no persistence)
- Dark mode is a CSS class toggle on the wrapper `<div>`
- Food scanning generates random numbers, not actual analysis
- Recharts `BarChart` renders protein/carbs/fat from mock data

## Key Abstractions

None. The codebase has zero abstractions:

- No custom hooks
- No context providers
- No HOCs
- No utility functions
- No shared components
- No constants/config files

## Entry Points

| Project | Entry | Mount |
|---------|-------|-------|
| Root (`/`) | `index.html` → `src/main.jsx` → `App.jsx` | `#root` |
| `nutrisnap-new/` | `index.html` → `src/main.jsx` → `App.jsx` | `#root` |

## Sections in `nutrisnap-new/src/App.jsx`

The single component renders these sections conditionally:

1. **Login screen** (if `!loggedIn`)
2. **Navbar** with dark mode toggle
3. **Hero section** with CTA buttons + food image
4. **Stats bar** (50k+ Users, 1M+ Meals, 4.8 Rating, 98% Success)
5. **Feature cards** (2x2 grid)
6. **Scan section** with camera, upload, analyze buttons
7. **CTA section** ("Ready to start your journey?")
8. **Footer** with links

## Key Observations

- **Two separate, unrelated Vite projects** share the same workspace — unclear which is the "active" one
- `nutrisnap-new/` is a more complete iteration with login, dark mode, scanning, and charts
- Root `/` project is a minimal landing page prototype
- Everything is in one component — no separation of concerns
- Zero testability (no pure functions, no injectable dependencies)
