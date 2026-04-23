# Phase 3: Core Camera & Scan Engine

This plan covers rebuilding the camera logic into an efficient fullscreen PWA-native overlay, supporting manual text search fallbacks, and enabling macro slider adjustments.

## Proposed Changes

### `src/components/CameraModal.jsx` (New)
#### [NEW] `src/components/CameraModal.jsx`
- Extract the `navigator.mediaDevices.getUserMedia` logic from `Home.jsx`.
- Implement a massive fullscreen blackout/glass container (`position: fixed; z-index: 2000`).
- Show the `<video>` element stretching to fill the screen (object-fit: cover).
- Add a bottom control bar featuring:
  - "Close" (X button).
  - "Capture" (Large Clay button to freeze a frame on a hidden `<canvas>` and convert it to Base64).
  - "Flip Camera" (Toggle facingMode between 'user' and 'environment').

### `src/components/PortionSlider.jsx` (New)
#### [NEW] `src/components/PortionSlider.jsx`
- Reusable UI element taking `baseNutrition` (the 1.0x metrics) as props.
- Implements an `<input type="range" min="0.25" max="3" step="0.25" />`.
- Returns updated real-time macros via a callback `onChangeMultiplier(val)`.

### `src/pages/Home.jsx`
#### [MODIFY] `src/pages/Home.jsx`
- Remove the inline camera (`<video>`) stream and inline `handleScan` mock data generator.
- Implement a Segmented Control (Toggle: **Scan Photo** | **Search Database**).
- If **Scan Photo** is active: 
  - Render an "Open Camera" trigger button to mount `<CameraModal />`.
  - Render an "Upload File" trigger.
- If **Search Database** is active:
  - Render a text input: "e.g., 2 Eggs and Toast" and a "Search" button.
- Integrate the `<PortionSlider />` inside the existing Results Card to multiply the `<BarChart>` values dynamically when a food is locked in.

## Open Questions

> [!IMPORTANT]
> The HTML/CSS standard `<input type="range">` can look ugly natively. Are you okay if I just write some custom CSS for the track and thumb to make it match the Sunset Botanica theme, or do you want me to install a slider library?

## Verification Plan

### Automated Tests
- Run `npm run build` to ensure the new imports compile cleanly against Rolldown limits.

### Manual Verification
- Mount the app via `npm run dev`.
- Click "Open Camera" and verify the fullscreen modal covers the view and the browser prompts for video permissions.
- Validate the "Flip Camera" button cycles hardware devices.
- Verify that moving the Portion Slider smoothly recalculates and scales the BarChart.
