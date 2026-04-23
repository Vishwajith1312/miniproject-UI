# Phase 4: Abstract AI Implementation

This plan covers connecting the Camera and Text log inputs to the robust REST API stubs, alongside handling Network Connectivity checking for offline deferment.

## Proposed Changes

### `src/services/api.js`
#### [MODIFY] `src/services/api.js`
- Append the `scan` endpoints to our mock API interface.
- Add `scanImage(base64Uri)` simulating an AI photo analysis (returns macros + food title).
- Add `searchFood(query)` simulating an NLP text analysis.

### `src/pages/Home.jsx`
#### [MODIFY] `src/pages/Home.jsx`
- Introduce a network listener wrapper (or just rely on `navigator.onLine` conditionally check) tightly bounding `handleAnalyze` and `handleSearch`.
- **Offline Logic:** If offline, route payload to `localStorage.setItem('pending-scans', ...)` and show an alert/toast indicating deferral.
- **Error Logic:** If the AI mock throws an error simulating "Low Confidence", automatically set the Segment mode back to 'search' and pre-fill an error box.
- Provide a loading state (e.g. "AI is analyzing...") while awaiting the stub promises, locking the Shutter and Upload buttons so duplicate requests aren't fired.

## Open Questions

> [!IMPORTANT]
> Is it okay to use standard `alert(...)` popups to communicate the "Saved offline" messages for the scope of Phase 4, or do you want me to also build a custom Toast notification context? (I recommend sticking to default `alert()` for this phase and we'll upgrade it globally in our UI polishing phase).

## Verification Plan

### Automated Tests
- Syntax and compilation check via Vite dev server.

### Manual Verification
- Mount the app via `npm run dev`.
- Turn off your internet (or flip the Chrome Network tab to "Offline").
- Click "Take Photo", allow it to capture.
- Verify the system triggers the "Offline! Saved to Sync." logic.
- Turn internet back on.
- Capture a photo again and verify the simulated AI loading lag (~1.5s) successfully fetches the mock API Response!
