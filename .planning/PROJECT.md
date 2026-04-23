# Project Context

## What This Is
NutriSnap is an AI-powered fitness and nutrition tracking web application. It uses artificial intelligence to identify food from photos and automatically tracks daily nutrition. Unlike traditional trackers, NutriSnap is designed to remove the hassle of diet tracking while keeping users engaged through robust gamification (streaks, badges, XP, levels). It is accessible for beginners to advanced gym-goers and offers full offline capabilities (PWA).

## Core Value
The single most important objective is to make fitness easy without hassle — allowing users to log meals with nothing more than a photo snap.

## Target Audience
- **Fitness Beginners**: Overwhelmed by MyFitnessPal and numbers.
- **Busy Professionals**: Want to eat healthy but don't have time to barcode-scan everything or search for elements.
- **Gym Goers**: Need macro tracking without the tedious spreadsheet feel.

## Current Milestone: v1.3 (Smart Intelligence & Community)

**Goal:** Enhance the app with AI-driven insights, community sharing, and advanced hydration tracking.

**Target features:**
- AI Nutrition Insights
- "Snap Circle" Community Feed
- High-fidelity Hydration Tracking

<details>
<summary>Shipped Version: v1.2 (Engagement & Analytics)</summary>

**Status:** App includes streak tracking, meal categorization, and weekly progress charts. Search is powered by real Open Food Facts data.
**Achievements:** Automated habit tracking, visual calorie trends, and real-world food database integration.
</details>

<details>
<summary>Shipped Version: v1.1 (Fullstack Integration)</summary>

**Status:** App features a Node.js Express backend connected to MongoDB Atlas. Vision AI is powered by OpenAI's `gpt-4o-mini` API.
**Achievements:** Real macro scanning, cloud-synced meal history, and user settings for dietary targets.
</details>

<details>
<summary>Shipped Version: v1.0 (MVP Prototype)</summary>

**Status:** App features PWA offline functionality, functional Auth bridged with Google OAuth, local memory meal tracking, abstraction ML modules intercepting `<canvas>` inputs, and a Gamified UX.
</details>

## Requirements

### Validated
- ✓ [Landing Page] — Marketing site indicating AI capability
- ✓ [Web App Shell] — Basic web framework setup (React, Vite) exist in codebase
- ✓ [AI Food Recognition] — OpenAI Vision integration completed in v1.1
- ✓ [Meal History] — Cloud-synced logging completed in v1.1
- ✓ [Engagement Engine] — Streaks and XP completed in v1.2
- ✓ [Progress Charts] — Weekly calorie analytics completed in v1.2

### Active
- [ ] Implement Smart Hydration (Wave Animations)
- [ ] Build AI Smart Substitutions ("Smart Swaps")
- [ ] Develop AI Nutrition Insight Cards
- [ ] Build "Snap Circle" Community Feed
- [ ] Implement Offline Mode (Service Workers + Local AI Fallback)

### Out of Scope
- [Native Mobile App] — Platform is web-only website (PWA)

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Glass+Clay Morphism UI | Best aligns with premium fitness aesthetic | Pending |
| "Sunset Botanica" Palette | Warm, appetizing tones unique in fitness apps | Pending |
| Web-only (PWA) | Broadest reach without native store hassle | Pending |
| Multiple AI Providers | Ensures offline fallback | Pending |

## Evolution
This document evolves at phase transitions and milestone boundaries.
