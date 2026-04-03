# Phase 1: Infrastructure & UI Shell

## Goal
Establish PWA shell, PWA offline basics, and Glass/Clay Theme architecture. Handle the dual-project codebase cleanup, initialize `vite-plugin-pwa`, and lay down the foundational design tokens.

## Context
- **Baseline Codebase:** `nutrisnap-new/` is our source of truth. We must merge it cleanly into the workspace root.
- **Styling:** Vanilla CSS with advanced variables. No CSS frameworks. Theme: "Sunset Botanica" + Glass/Clay Morphism.
- **PWA:** `vite-plugin-pwa` handles the service worker.
- **Requirements Covered:** CORE-01 (Dark/Light mode), CORE-02 (PWA Offline), CORE-03 (Glass/Clay Morphism CSS structure).

## Execution Steps

### 1. Codebase Consolidation
- **Files to Modify:** `package.json`, `vite.config.js`
- **Actions:**
  - Standardize the root to use React 19 and Vite 8 from `nutrisnap-new/`.
  - Copy all source files (`src/`, `index.html`) from `nutrisnap-new/` to the root.
  - Delete the `nutrisnap-new/` sub-directory completely to eliminate dual-project technical debt.
  - Run `npm install` gracefully.

### 2. Implement Vanilla CSS Design System
- **Files to Modify:** `src/index.css`
- **Actions:**
  - Define root variables for the "Sunset Botanica" palette (`--primary-coral`, `--primary-amber`, `--accent-mint`, etc).
  - Define utility classes for Glassmorphism (`.glass-card`, `.glass-panel`).
  - Define utility classes for Clay Morphism (`.clay-btn`, `.clay-badge`).
  - Implement dynamic logic for Dark mode vs Light mode within the CSS variables (e.g. `[data-theme="dark"]`).

### 3. PWA Plugin Integration
- **Files to Modify:** `package.json`, `vite.config.js`, `index.html`
- **Actions:**
  - Install `vite-plugin-pwa`.
  - Configure `vite.config.js` to include standard React manifest settings, icons, and `registerType: 'autoUpdate'`.
  - Update `index.html` with theme-color meta tags matching Sunset Botanica.

### 4. Refactor App Shell Component Structure
- **Files to Modify:** `src/App.jsx`, new components
- **Actions:**
  - Break down the monolithic `App.jsx` into smaller scaffolded folders (`src/components/`, `src/pages/`, `src/context/`).
  - Implement a `ThemeProvider` context to manage `data-theme` switching (CORE-01).

## Verification Array
- [ ] Directory `nutrisnap-new/` no longer exists, and root directory successfully runs `npm run dev`.
- [ ] Root `package.json` reflects React 19+ and Vite 8.
- [ ] PWA manifest successfully loads in browser DevTools (App is installable or ServiceWorker caches).
- [ ] Toggling dark/light mode successfully swaps `.glass-card` styling variables without breaking.
