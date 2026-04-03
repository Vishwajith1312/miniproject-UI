# Phase 3: Core Camera & Scan Engine - Context

**Gathered:** 2026-04-03
**Status:** Ready for planning

## Phase Boundary
Food photo capture, basic manual entry, and portion manipulation. Focuses exclusively on capturing the payload—be it visual or textural—before dispatching it to the backend ML analysis endpoints.

## Implementation Decisions

### 1. Camera Stream UX
- **D-01 (Full-Screen Modal):** The `getUserMedia` stream will NOT be permanently rendered in the dashboard layout. Instead, clicking "Camera" toggles a full-screen Glassmorphic overlay dedicated solely to viewfinder duties, improving mobile resource/battery efficiency and UX flow.

### 2. Portion Adjustment
- **D-02 (Multiplier Slider):** The results UI for scanned food will feature an interactive slider `[0.25x to 3.0x]` allowing users to tactilely scale the macros (Calories, Protein, Fat, Carbs) reported back from the API.

### 3. Manual Entry Fallback
- **D-03 (Search Toggle):** Instead of distinct pages, the UI will feature a segmented toggle (e.g., "Scan" vs "Search"). Searching will provide a text-input interface directly to the backend database / API, acting securely within the same component structure.
