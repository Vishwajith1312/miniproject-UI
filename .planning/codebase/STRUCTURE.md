# Structure

## Directory Layout

```
nutrisnap-react/                    # Root project (React 18 + Vite 5)
├── index.html                      # HTML entry point (Fredoka + Poppins fonts)
├── package.json                    # name: "nutrisnap", React 18.2, Vite 5
├── package-lock.json               # Lock file
├── vite.config.js                  # Vite config (react plugin only)
├── node_modules/                   # Dependencies
├── src/
│   ├── main.jsx                    # React root mount → imports style.css
│   ├── App.jsx                     # Landing page with floating fruits
│   └── style.css                   # Global styles (Poppins/Fredoka, green theme)
│
├── nutrisnap-new/                  # Sub-project (React 19 + Vite 8)
│   ├── index.html                  # HTML entry point (Fredoka + Nunito fonts)
│   ├── package.json                # name: "nutrisnap-new", React 19.2, Recharts
│   ├── package-lock.json           # Lock file
│   ├── eslint.config.js            # ESLint config
│   ├── vite.config.js              # Vite config (react plugin only)
│   ├── README.md                   # Default Vite template README
│   ├── node_modules/               # Dependencies
│   ├── public/                     # Static assets (served as-is)
│   └── src/
│       ├── main.jsx                # React root mount → imports index.css
│       ├── App.jsx                 # Full app: login, nav, hero, scan, chart
│       ├── App.css                 # Component styles (265 lines)
│       ├── index.css               # CSS variables, resets, dark theme tokens
│       └── assets/
│           ├── hero.png            # Hero section image (45KB)
│           ├── react.svg           # React logo
│           └── vite.svg            # Vite logo
│
├── .planning/                      # GSD planning directory (generated)
│   └── codebase/                   # This mapping output
│
├── .git/                           # Git repository (just initialized)
└── init.json                       # GSD init output (temp)
```

## Key Locations

| What | Path |
|------|------|
| Root app entry | `src/main.jsx` |
| Root app component | `src/App.jsx` |
| Root styles | `src/style.css` |
| New app entry | `nutrisnap-new/src/main.jsx` |
| New app component | `nutrisnap-new/src/App.jsx` |
| New app styles | `nutrisnap-new/src/App.css` |
| New app CSS variables | `nutrisnap-new/src/index.css` |
| Static assets | `nutrisnap-new/src/assets/` |

## Naming Conventions

- **Components:** PascalCase (`App.jsx`)
- **Styles:** lowercase with dots (`style.css`, `App.css`, `index.css`)
- **Config files:** lowercase with dots (`vite.config.js`, `eslint.config.js`)
- **File extensions:** `.jsx` for React components, `.css` for styles, `.js` for config

## Key Observations

- Two separate project roots with independent `node_modules` — duplicated dependency management
- No `components/`, `pages/`, `hooks/`, `utils/`, or `services/` directories
- No test directories or test files
- `nutrisnap-new/src/assets/` contains Vite template defaults (`react.svg`, `vite.svg`) plus a `hero.png`
- Root project references `App.css` in import but the file doesn't exist (only `style.css` exists in `/src/`)
