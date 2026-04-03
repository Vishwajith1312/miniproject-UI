# Milestone v1.1 Requirements

### Category: Backend Architecture
- [ ] **BACK-01**: Define an Express.js server in a `/server` directory capable of handling CORS requests from Vite.
- [ ] **BACK-02**: Establish a secure connection to a hosted MongoDB database.

### Category: Artificial Intelligence
- [ ] **AI-01**: Extend `/server` to securely route Base64 payloads to the `gpt-4o-mini` API endpoint.
- [ ] **AI-02**: Parse OpenAI Vision JSON arrays to match the expected formatting of our localized `api.js` abstraction.

### Category: Cloud Persistence
- [ ] **SYNC-01**: Refactor `useMealHistory.js` to dispatch `POST` requests to `/server/api/meals` instead of pushing to localStorage.
- [ ] **SYNC-02**: Ensure the Home Dashboard triggers a `GET` request on mount to download previous timeline logs.

### Category: User Profile
- [ ] **USER-01**: Build a Profile Settings `<Modal />` allowing the user to set their caloric limit (replacing the `2000` hardcode).

## Traceability
*(To be populated by Roadmap)*
