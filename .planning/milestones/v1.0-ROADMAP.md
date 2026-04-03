# Roadmap

## Proposed Roadmap

**6 phases** | **23 requirements mapped** | All v1 requirements covered ✓

| # | Phase | Goal | Requirements | Success Criteria |
|---|-------|------|--------------|------------------|
| 1 | Infrastructure & UI Shell | Establish PWA shell, PWA offline basics, and Glass/Clay Theme | CORE-01, CORE-02, CORE-03 | 3 |
| 2 | Auth & User Profile | Email & Google Auth working with backend data sync | AUTH-01, AUTH-02, AUTH-03 | 3 |
| 3 | Core Camera & Scan Engine | Food photo capture, basic manual entry, and portion manipulation | SCAN-01, SCAN-02, SCAN-05, SCAN-06 | 3 |
| 4 | Abstract AI Implementation | Wire AI layers (Offline local model + Backend Vision API) | SCAN-03, SCAN-04 | 2 |
| 5 | Dashboard & Meal History | Render visual macro tracking, historical view, and reporting | DASH-01, DASH-02, DASH-03, MEAL-01, MEAL-02, MEAL-03 | 4 |
| 6 | Gamification & Social Engine | Points, Badges, Streaks, Leaderboard | GAME-01, GAME-02, GAME-03, GAME-04, GAME-05, GAME-06 | 4 |

---
### Phase Details

**Phase 1: Infrastructure & UI Shell**
Goal: Establish PWA shell, PWA offline basics, and Glass/Clay Theme
Requirements: CORE-01, CORE-02, CORE-03
Success criteria:
1. PWA installable and loads a shell when internet is disconnected.
2. The UI theme utilizes the "Sunset Botanica" palette and Glass/Clay morphic CSS logic.
3. User can manually toggle Dark/Light mode in the shell.
**UI hint**: yes

**Phase 2: Auth & User Profile**
Goal: Email & Google Auth working with backend data sync
Requirements: AUTH-01, AUTH-02, AUTH-03
Success criteria:
1. User can successfully register using email.
2. User can authenticate with Google.
3. Authentication persists across page reloads and connects to the backend schema.

**Phase 3: Core Camera & Scan Engine**
Goal: Food photo capture, basic manual entry, and portion manipulation
Requirements: SCAN-01, SCAN-02, SCAN-05, SCAN-06
Success criteria:
1. User can allow camera permissions and snap an image.
2. User can upload from file explorer.
3. User can mechanically adjust meal portion metrics.
**UI hint**: yes

**Phase 4: Abstract AI Implementation**
Goal: Wire AI layers (Offline local model + Backend Vision API)
Requirements: SCAN-03, SCAN-04
Success criteria:
1. Image processed via backend returns robust macro metrics payload.
2. Dropping internet connection routes image to an offline local WASM ML model for basic fallback.

**Phase 5: Dashboard & Meal History**
Goal: Render visual macro tracking, historical view, and reporting
Requirements: DASH-01, DASH-02, DASH-03, MEAL-01, MEAL-02, MEAL-03
Success criteria:
1. Dashboard correctly renders today's cumulative calories against goals.
2. User can configure unique goals.
3. User can query backend for previous date ranges.
4. Chart visualizations show weekly trend analysis.
**UI hint**: yes

**Phase 6: Gamification & Social Engine**
Goal: Points, Badges, Streaks, Leaderboard
Requirements: GAME-01, GAME-02, GAME-03, GAME-04, GAME-05, GAME-06
Success criteria:
1. Submitting a meal increments daily streak and updates XP.
2. Visual clay-morphic popovers appear when badges are unlocked.
3. Leaderboard query returns sorted Global array.
4. Web-share API invoked when user clicks share achievement.
**UI hint**: yes
