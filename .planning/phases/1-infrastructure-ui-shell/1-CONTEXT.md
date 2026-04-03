# Phase 1: Infrastructure & UI Shell - Context

**Gathered:** 2026-04-03
**Status:** Ready for planning

## Phase Boundary

Establish PWA shell, PWA offline basics, and Glass/Clay Theme. This handles standardizing the codebase on a single root, setting up offline service workers, and creating the UI foundations for our premium aesthetic.

## Implementation Decisions

### Project Baseline
- **D-01:** Establish `nutrisnap-new/` (React 19 + Vite 8) as the definitive codebase moving forward to resolve the dual-project conflict. The root directory should reflect this base.

### CSS Framework Strategy
- **D-02:** Adhere to Vanilla CSS with advanced variables for implementing the Glass/Clay Morphism and Sunset Botanica theme. Do not add component libraries like Tailwind, Chakra, or MUI. Keep it lightweight and maintainable as per current patterns.

### PWA Offline Implementation
- **D-03:** Utilize `vite-plugin-pwa` for out-of-the-box, robust offline support (manifest generation and service worker caching). Avoid a custom, manual Service Worker implementation.

### the agent's Discretion
- Code reorganization (moving from monolithic `App.jsx` into smaller folders like `/components`, `/pages`, `/styles` is highly encouraged and left to the agent's implementation strategy).

## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Assets & Specs
- `misc/PRD.md` — Complete Product Requirements covering vision, audience, features, offline mode, and MVP scope.
- `misc/Design-Specs.md` — Includes the Sunset Botanica color values, typography rules, layout instructions, and links to your mockups.
- `misc/API-Documentation.md` — REST API specifications.

### Codebase Maps
- `.planning/codebase/CONCERNS.md` — Technical debt around the dual-project structure which must be resolved in this phase.
- `.planning/codebase/STRUCTURE.md` — Existing directory layout overview.
