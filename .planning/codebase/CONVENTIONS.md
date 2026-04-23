# Conventions

## Code Style

### JavaScript/JSX

- No TypeScript — pure JavaScript with JSX
- ES module imports (`import ... from ...`)
- Functional components only (no class components)
- Arrow functions for event handlers and callbacks
- Inline event handlers in JSX (`onClick={()=>setState(true)}`)
- No semicolons (inconsistent — some files use them, others don't)
- Single quotes for strings
- Minimal whitespace in JSX attributes (`className="card"`)

### CSS

- Vanilla CSS only (no Sass, Less, CSS Modules, or Tailwind)
- Class-based selectors (`.login-box`, `.nav-btn`, `.camera-box`)
- Kebab-case class names (`.scan-actions`, `.upload-btn`)
- CSS custom properties in `nutrisnap-new/src/index.css` (`:root` with `--text`, `--bg`, etc.)
- Inline styles used occasionally in JSX (`style={{display:"flex", gap:"10px"}}`)
- Color scheme: green-centric (`#7FB77E`, `#5fa764`, `#eaf4ea`, `#f4f8f4`)

### Naming

| Element | Convention | Example |
|---------|-----------|---------|
| Components | PascalCase | `App` |
| CSS classes | kebab-case | `.camera-box`, `.scan-actions` |
| State vars | camelCase | `loggedIn`, `videoRef` |
| Event handlers | camelCase with verb | `handleScan`, `startCamera` |
| Files | PascalCase for components, lowercase for styles | `App.jsx`, `style.css` |

## Git Conventions

- Follow **Conventional Commits** specification.
- Use **Phase IDs** in scopes for project work (e.g., `feat(phase-1): ...`).
- Use **Debug** scope for fixing session issues (e.g., `fix(debug): ...`).
- See detailed standards in `.planning/debug/git-commit-standards.md`.

## Patterns

### State Management

- React `useState` for all state
- `useRef` for DOM references (video element)
- No `useEffect`, no `useContext`, no `useReducer`
- No external state library

### Component Patterns

- **Monolithic component** — all UI in one `App.jsx`
- **Conditional rendering** via early return (`if (!loggedIn) return <Login/>`)
- **Inline event handlers** — no separate handler functions for simple toggles
- **Derived state** — `chartData` computed from `result` in render

### CSS Patterns

- **Dark mode** via CSS class toggle (`.dark` class on wrapper)
- **Float animation** via `@keyframes float`
- **Responsive** via `@media (max-width: 768px)`
- **Gradients** for buttons (`linear-gradient(135deg, #7FB77E, #5fa764)`)

## Error Handling

None. Zero error handling anywhere:

- No try/catch around `getUserMedia()` (camera access can fail)
- No null checks on file upload (`e.target.files[0]` can be undefined)
- No error boundaries
- No loading states
- No fallback UI

## Key Observations

- Code quality is prototype-level — minimal structure, no error handling
- Inconsistent patterns between root and `nutrisnap-new/` projects
- CSS has competing design systems (Poppins vs Nunito, different index.css variables)
- `nutrisnap-new/src/index.css` has a purple accent (`--accent: #aa3bff`) that conflicts with the green theme in `App.css`
