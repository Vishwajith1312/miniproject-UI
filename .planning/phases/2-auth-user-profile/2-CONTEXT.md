# Phase 2: Auth & User Profile - Context

**Gathered:** 2026-04-03
**Status:** Ready for planning

## Phase Boundary

Email & Google Auth working with backend data sync. This captures establishing the authentication frontend components that route requests to the backend REST API, managing local tokens, and updating UI states based on login status.

## Implementation Decisions

### Google OAuth Strategy
- **D-01:** Utilize the official `@react-oauth/google` library for implementing the Google Login flow to ensure a seamless, native-feeling frontend popup experience before passing the authorization code or ID token to the backend.

### Session Persistence & Security
- **D-02:** Persist the backend JWT securely in `localStorage` (or `IndexedDB` if tokens become complex) rather than relying exclusively on `httpOnly` secure cookies. This intentional exposure to the frontend client is required so the PWA service worker can attach authorization headers to cached offline requests when the network drops.

### Authentication UX Structure
- **D-03:** Design the Login and Sign-Up flows as sleek Glassmorphism popup modals overlaying the current page, rather than utilizing hard redirects to dedicated `/login` routes. This maintains context and user engagement.

### the agent's Discretion
- The exact state management mechanism for providing the user profile session data to the broader React application (e.g., standard React Context vs something like Zustand) is at the agent's discretion, provided it's clean and accessible.

## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Specs
- `misc/API-Documentation.md` — REST API specifications detailing the expected `/api/v1/auth/login` and `/api/v1/auth/google` payload schemas for the backend.
- `misc/Design-Specs.md` — Glassmorphism reference for building the Auth modals.
