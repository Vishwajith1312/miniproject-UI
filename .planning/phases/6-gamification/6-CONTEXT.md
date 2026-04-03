# Phase 6: Gamification - Context

**Gathered:** 2026-04-03
**Status:** Ready for planning

## Phase Boundary
Implementation of retention-focused behavioral psychology elements: Points (XP), Level thresholds, and visual celebratory feedback.

## Implementation Decisions

### 1. Gamification Logic Location
- **D-01 (Profile Coupling):** Gamification is inherently a User Profile domain, not a purely "Meal History" domain. Therefore, the `addXp()` logic and `level` mathematical thresholds will be bound tightly into `AuthContext.jsx`. Whenever `useMealHistory` executes a save, it will trigger an `addXp` callback.

### 2. XP UI Feedback
- **D-02 (Navbar Integration):** Progress must be universally visible. The `Navbar.jsx` component will be augmented. Next to the User's name, a branded Claymorphic Badge acting as an XP progress bar will reside.

### 3. Level-Up Presentation
- **D-03 (Immersive Modal):** Achieving a new level should interrupt the flow with absolute positivity. A central `<LevelUpModal />` will be built, triggering a CSS float animation frame over the DOM celebrating the numeric bump.
