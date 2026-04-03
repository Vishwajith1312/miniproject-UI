# Project Context

## What This Is
NutriSnap is an AI-powered fitness and nutrition tracking web application. It uses artificial intelligence to identify food from photos and automatically tracks daily nutrition. Unlike traditional trackers, NutriSnap is designed to remove the hassle of diet tracking while keeping users engaged through robust gamification (streaks, badges, XP, levels). It is accessible for beginners to advanced gym-goers and offers full offline capabilities (PWA).

## Core Value
The single most important objective is to make fitness easy without hassle — allowing users to log meals with nothing more than a photo snap.

## Target Audience
- **Fitness Beginners**: Overwhelmed by MyFitnessPal and numbers.
- **Busy Professionals**: Want to eat healthy but don't have time to barcode-scan everything or search for elements.
- **Gym Goers**: Need macro tracking without the tedious spreadsheet feel.

## Current Milestone: v1.1 Fullstack Integration

**Goal:** Transform the frontend prototype into a production-grade application by wiring it to a Node.js Express backend, a MongoDB cloud database, and replacing mock calculations with the OpenAI Vision API.

**Target features:**
- Cloud Database Migration (Express.js / MongoDB)
- Real Vision AI Integration (OpenAI API)
- User Profile Settings UI

## Requirements

### Validated
- ✓ [Landing Page] — Marketing site indicating AI capability
- ✓ [Web App Shell] — Basic web framework setup (React, Vite) exist in codebase

### Active
- [ ] Implement abstract AI Food Recognition (Photo Scan)
- [ ] Build Gamification Engine (Streaks, Badges, XP)
- [ ] Implement Offline Mode (Service Workers + Local AI Fallback)
- [ ] Build Daily Dashboard (Calories, Macros, UI/UX implementation)
- [ ] Develop Meal History / Log browser
- [ ] Implement Target & Goal Setting
- [ ] Implement User Accounts (Email + Google Auth)
- [ ] Develop Social & Leaderboard features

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
