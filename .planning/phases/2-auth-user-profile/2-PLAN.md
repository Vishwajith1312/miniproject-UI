# Phase 2: Auth & User Profile

## Goal
Implement Email & Google Authentication working with backend data sync. Ensure that authenticating updates the application state, caches credentials securely for offline capabilities, and presents a sleek Glassmorphism popup experience.

## Context
- **Google Auth:** Use `@react-oauth/google` for a native-feeling frontend component.
- **Session Focus:** `localStorage` for offline caching fallback capability.
- **UX Styling:** Auth will be presented as a modal (Glassmorphism), averting hard routing to a discrete `/login` page.
- **Requirements Covered:** AUTH-01 (Email/PW), AUTH-02 (Google OAuth), AUTH-03 (Backend sync).

## Execution Steps

### 1. Dependency Integration
- **Files to Modify:** `package.json`
- **Actions:**
  - Install `@react-oauth/google`.
  - Install `lucide-react` for simple iconography if required in the modal.

### 2. State Management via AuthContext
- **Files to Modify:** `src/context/AuthContext.jsx`, `src/App.jsx`
- **Actions:**
  - Build `AuthContext` to manage `currentUser`, `jwt_token`, and the visibility state of the `AuthModal` (`isAuthModalOpen`).
  - Read from and write to `localStorage` to manage persistent sessions.
  - Expose `login`, `logout`, and `openAuthModal` functions to child components.
  - Wrap the generic `App` in `GoogleOAuthProvider` (configure placeholder client ID) and our `AuthProvider`.

### 3. Glassmorphic Auth Modal Implementation
- **Files to Modify:** `src/components/AuthModal.jsx`, `src/index.css`
- **Actions:**
  - Create a modal overlay using the `.glass-card` classes defined in Phase 1.
  - The modal will have two tabs: "Login" and "Sign Up".
  - Build forms for Email and Password.
  - Integrate the `<GoogleLogin />` component beneath the email forms.

### 4. Wire Frontend to REST APIs
- **Files to Modify:** `src/services/api.js` (NEW)
- **Actions:**
  - Create a lightweight `api.js` wrapper utilizing `fetch`.
  - Stub endpoints for `/api/v1/auth/login`, `/api/v1/auth/register`, and `/api/v1/auth/google`.
  - Hook the AuthModal form submissions to these API stubs. (They can print console logs and resolve locally until the backend is fully available).

### 5. Navbar Integration
- **Files to Modify:** `src/components/Navbar.jsx`
- **Actions:**
  - Connect Navbar to `AuthContext`.
  - If unauthenticated, show "Login / Get Started" -> opens `AuthModal`.
  - If authenticated, display customized Greeting ("Welcome, Jane") and a "Logout" clay-button.

## Verification Array
- [ ] `@react-oauth/google` installed and running without errors.
- [ ] Clicking "Login" in Navbar correctly overlays the generic `AuthModal` with a glass backdrop.
- [ ] Submitting the Email form simulates a network payload dispatch.
- [ ] Successfully authenticating changes the Navbar to display "Logout".
- [ ] Refreshing the screen preserves the logged-in state via `localStorage`.
