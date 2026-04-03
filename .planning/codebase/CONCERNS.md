# Concerns

## Critical Issues

### 1. Two Competing Projects in One Workspace

**Risk: HIGH** | **Files:** `package.json`, `nutrisnap-new/package.json`

Two separate Vite projects exist with different React versions (18 vs 19), different font families, and independent `node_modules`. It's unclear which is the "real" project. The root project appears to be an older prototype; `nutrisnap-new/` is a more complete iteration.

**Impact:** Confusing structure, duplicated dependencies, unclear build target.
**Recommendation:** Decide which project to keep and consolidate.

### 2. Missing CSS Import

**Risk: MEDIUM** | **File:** `src/App.jsx` (root)

`App.jsx` imports `'./App.css'` but no `App.css` file exists in `/src/` — only `style.css`. This would cause a build error if the root project is run.

**Impact:** Root project likely doesn't build/run.

### 3. Zero Error Handling

**Risk: HIGH** | **File:** `nutrisnap-new/src/App.jsx`

- `navigator.mediaDevices.getUserMedia()` called without try/catch — crashes if camera is denied/unavailable
- `e.target.files[0]` accessed without null check — crashes if user cancels file picker
- No React error boundaries

**Impact:** App crashes on common user interactions.

### 4. No Authentication

**Risk: HIGH** | **File:** `nutrisnap-new/src/App.jsx`

Login accepts any input and just toggles a boolean. No email validation, no password field, no session persistence. Refreshing the page logs the user out.

**Impact:** No real user management possible.

## Technical Debt

### 5. Monolithic Component

**Debt Level: HIGH** | **File:** `nutrisnap-new/src/App.jsx` (182 lines)

All UI, state, and logic in one component. Login screen, navbar, hero, stats, features, scanner, CTA, and footer — all in one function. No testability, no reusability.

### 6. Mock Nutrition Data

**Debt Level: HIGH** | **File:** `nutrisnap-new/src/App.jsx`

The core feature (food scanning → nutrition info) generates random numbers. No actual image analysis, no API integration, no food database.

```javascript
const data = {
  calories: Math.floor(Math.random()*300)+150,
  protein: Math.floor(Math.random()*20),
  // ...
}
```

### 7. Conflicting Design Systems

**Debt Level: MEDIUM** | **Files:** `nutrisnap-new/src/index.css`, `nutrisnap-new/src/App.css`

`index.css` defines a purple accent (`--accent: #aa3bff`) with system fonts, while `App.css` uses a green theme (`#7FB77E`) with Fredoka/Nunito. These are from different design philosophies and don't align.

### 8. Hardcoded External URLs

**Debt Level: LOW** | **File:** `src/App.jsx`, `nutrisnap-new/src/App.jsx`

Images loaded directly from Flaticon CDN and Unsplash URLs. If these services change URLs or go down, images break.

## Security

### 9. Camera Access Without Consent UI

**Risk: MEDIUM** | **File:** `nutrisnap-new/src/App.jsx`

Camera is requested immediately on button click without explaining why. No permissions UI, no fallback message if denied.

### 10. No Content Security Policy

**Risk: LOW**

External resources loaded from multiple CDNs without CSP headers. Not critical for a dev prototype.

## Performance

No significant performance issues for current scale (tiny app with minimal content). Future concerns:

- Recharts adds ~40KB gzipped to bundle
- External images not lazy-loaded
- No code splitting (single bundle)

## Key Observations

- This is a **prototype/proof-of-concept** — not production-ready code
- The most impactful decision is resolving the dual-project structure
- Core app promise (AI food scanning) is entirely unimplemented
- Good visual design instinct but needs engineering foundation
