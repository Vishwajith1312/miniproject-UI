# Debug Session: dashboard-navigation-bug

## Symptoms
- **Expected behavior**: "get started button should let me go to the landing page where i can access all the functionality but the user should also be able to navigate back to the dashboard."
- **Actual behavior**: Clicking "Get Started" on the dashboard takes the user to the landing page and they cannot navigate back.
- **Error messages**: None.
- **Timeline**: Started after the landing page redesign.
- **Reproduction**: Happens every time the button is clicked.

## Hypotheses
1. **Logic Flip**: The "Get Started" button might be calling a function that toggles authentication state off instead of on, or the user is confused about what the button does.
2. **Routing Lock**: `Home.jsx` uses `isAuthenticated` to switch views. There is no route for "Marketing/Landing" while authenticated, so if the user manages to see the landing page, they might be logged out or stuck.
3. **Ghost Button**: A "Get Started" button might be unintentionally visible on the dashboard (e.g., in the Navbar or a footer) even when authenticated.

## Evidence
- `Home.jsx` renders `LandingPage` if `!isAuthenticated`.
- `Navbar.jsx` renders "Get Started" if `!isAuthenticated`.
- `LandingPage.jsx` has multiple "Get Started" buttons that call `loginAsGuest()`.

## Investigation Notes
- [ ] Check if `isAuthenticated` is becoming `false` unexpectedly.
- [ ] Check for any "Get Started" buttons that remain visible on the dashboard.
- [ ] Verify if the user wants to toggle between Landing and Dashboard and how to support that.

## Root Cause Found
1.  **Navbar State Desync**: The `Navbar` renders marketing links ("Features", "How it Works") even when authenticated because the conditional logic is either lagging or not properly handling the Guest state transitions.
2.  **Hard-locked Views**: `Home.jsx` uses a binary `isAuthenticated` toggle. If a user wants to see the landing page while logged in, there is no state to support "Authenticated but viewing Landing".
3.  **Missing Navigation**: When an authenticated user is on the Landing Page, the "Get Started" buttons call `loginAsGuest()` which is a no-op if already logged in, effectively leaving them stuck on the landing page with no "Back to Dashboard" button.

## Fix Plan
1.  **Update `Navbar.jsx`**:
    *   Strictly hide "Features", "How it Works", and "Get Started" when `isAuthenticated` is true.
    *   Add a "Dashboard" link to the Navbar that appears when authenticated and viewing the landing page.
2.  **Update `Home.jsx`**:
    *   Add a `viewMode` state (`'app'` | `'marketing'`).
    *   When `isAuthenticated` is true, default to `'app'` but allow switching to `'marketing'`.
3.  **Update `LandingPage.jsx`**:
    *   If `isAuthenticated` is true, change "Get Started" buttons to "Back to Dashboard".
