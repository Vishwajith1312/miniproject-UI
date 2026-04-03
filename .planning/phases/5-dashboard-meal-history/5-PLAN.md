# Phase 5: Dashboard & Meal History

This plan outlines abstracting our data into a `useMealHistory` hook and crafting a premium Daily Dashboard rendering for Logged-In users.

## Proposed Changes

### `src/hooks/useMealHistory.js` (New)
#### [NEW] `src/hooks/useMealHistory.js`
- Create a custom hook that parses `nutrisnap-meals` from `localStorage`.
- Provide an `addMeal(mealObj)` function to aggregate a new entry.
- Provide a `getTodayMeals()` function that filters the array down to meals logged since midnight.
- Provide derived data properties: `todayCalories`, `todayProtein`, etc.

### `src/components/ProgressRing.jsx` (New)
#### [NEW] `src/components/ProgressRing.jsx`
- Construct a raw generic SVG component `circle` manipulated via `strokeDasharray` and `strokeDashoffset` dynamically derived from `(current / max) * 100`.
- Infuse the element's stroke with `url(#sunsetGradient)`.

### `src/pages/Home.jsx`
#### [MODIFY] `src/pages/Home.jsx`
- Import `useAuth` to extract `isAuthenticated`.
- Import `useMealHistory`.
- In the top block, render conditionals:
  - If `!isAuthenticated`: Show existing Hero Section ("Eat Better, Feel Better").
  - If `isAuthenticated`: Render `<div className="glass-card">` acting as the Dashboard block.
    - Mount `<ProgressRing />` communicating `todayCalories` against a static goal (e.g. 2000).
    - Map over `getTodayMeals()` and render a simple list of `{meal.title} - {meal.calories} Cal`.
- Hook up our existing "Save to Diary" button at the bottom of the Camera Results card to call `addMeal(result)`.
- Upon saving, seamlessly clear the `result` state to reset the Camera view!

## Open Questions

> [!IMPORTANT]
> The current global caloric goal will be hardcoded (e.g., 2000 Calories) for this phase since we haven't built a User settings page yet. Is that acceptable for Phase 5 scope, or did you want me to spin up a quick way for users to define their target now? (I recommend hardcoding 2000 to keep velocity high, saving Settings for Phase 6).

## Verification Plan

### Automated Tests
- Syntax and compilation check via Vite dev server.

### Manual Verification
- Mount the app via `npm run dev`.
- Ensure you are logged into your Mock Auth account. 
- You should see the Progress Ring at 0 / 2000 kcal!
- Scan a payload or type "2 scrambled eggs", get the AI mock response, and press **"Save to Diary"**.
- Confirm that the UI snaps back to Scan mode, and your Dashboard instantly updates to show the caloric animation spinning to its new percentage!
- Refresh the browser to prove `localStorage` memory permanence.
