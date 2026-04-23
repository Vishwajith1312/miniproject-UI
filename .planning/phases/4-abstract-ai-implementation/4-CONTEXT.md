# Phase 4: Abstract AI Implementation - Context

**Gathered:** 2026-04-03
**Status:** Ready for planning

## Phase Boundary
Hooking up the Base64 "Analyze Data" payloads and text-search queries to the actual AI processing logic, and gracefully handling the results (or errors) returned.

## Implementation Decisions

### 1. AI Processing Location
- **D-01 (Backend Segregation):** The React frontend will **not** host any direct dependencies on OpenAI or Claude securely. Instead, it will send a JSON payload (containing either a Base64 string or a Search query string) to the custom backend `POST /api/v1/scan` endpoint. This isolates API keys from the client layer.

### 2. Offline Mode Strategy
- **D-02 (Deferred Sync):** When the browser detects it is offline (`!navigator.onLine`), attempts to analyze foods will not fail rudely. Instead, they will securely cache the Base64 image payload in `IndexedDB`/`localStorage` and inform the user that it has been "Saved to sync when internet is restored".

### 3. AI Uncertainty Handling
- **D-03 (Graceful Text Fallback):** If the AI service returns a low-confidence tag, or throws a 400-level error representing un-identifiable food (e.g. "Picture too blurry"), the UI will immediately toggle to the "Search" text fallback, preserving the image thumbnail and prompting the user: "We couldn't quite see that. What did you eat?"
