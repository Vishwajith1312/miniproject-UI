# Phase 6: Gamification Architecture

This plan concludes the 6-Phase prototype architecture by turning Nutrition Tracking into a rewarding game! We'll integrate Level thresholds into the User session context and celebrate them globally.

## Proposed Changes

### `src/context/AuthContext.jsx`
#### [MODIFY] `src/context/AuthContext.jsx`
- Introduce a new context export: `addXp(amount)`.
- Re-architect `setCurrentUser` to parse xp thresholds (e.g., Level 1 = 0 XP, Level 2 = 100 XP, Level 3 = 250 XP).
- Introduce a state variable `justLeveledUp` resolving to true momentarily, flagging the DOM that a celebration is due.

### `src/components/Navbar.jsx`
#### [MODIFY] `src/components/Navbar.jsx`
- Read the current `currentUser.level` and `currentUser.xp` from the context.
- Render a sleek horizontal badge inside the Navbar: `🔥 Lv 2 (120/250)` wrapped in our Sunset Botanica CSS.

### `src/components/LevelUpModal.jsx` (New)
#### [NEW] `src/components/LevelUpModal.jsx`
- Construct a standalone Glassmorphic popup listening to the AuthContext `justLeveledUp` boolean.
- When true, render an exciting "Level Up!" text gradient and an animated star element, alongside a "Awesome!" button to dismiss it and reset the trigger.

### `src/pages/Home.jsx`
#### [MODIFY] `src/pages/Home.jsx`
- Import `addXp` from AuthContext.
- Upon successfully fulfilling `handleSaveToDiary()`, optionally wait for the visual ring loop to finish, and immediately trigger `addXp(50)`.

## Open Questions

> [!IMPORTANT]
> A smooth linear progression scale algorithm runs indefinitely (e.g. `Level = Math.floor(Math.sqrt(XP / 50))`). Alternatively, an RPG-style hardcoded exponential map gives us tight control (e.g. Level 1 -> 100XP, Level 2 -> 250XP). For the sake of prototyping, I plan to use a hardcoded exponential map for levels 1-10. Is this approach acceptable?

## Verification Plan

### Automated Tests
- Syntax validation and Vite bundle stability.

### Manual Verification
- Mount the app via `npm run dev`.
- Log into the mock auth account.
- Note the new XP badge in your NavBar (e.g., Level 1, 50 XP) based on standard dummy data.
- Search for a food payload and **Save to Diary**.
- Verify your XP increments smoothly in the Navbar.
- Save a second meal to cross the Level threshold!
- Behold the absolute majesty of the `<LevelUpModal />` interrupting the screen to declare you Level 2!
