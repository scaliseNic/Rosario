# Project Rules: Bilingual Rosary PWA

## Overview

A mobile-first, 100% client-side Progressive Web App (PWA) for praying the Catholic Rosary in English and Spanish, designed for an Android phone browser and Home Screen installation.

## Tech Stack

* React 18 + TypeScript + Vite
* Tailwind CSS
* `vite-plugin-pwa` for offline caching and Android "Add to Home Screen" manifest
* Zero backend, zero accounts, zero external API calls

## Architecture \& Conventions

* `src/data/prayers.ts`: Complete bilingual (`en` and `es`) prayer texts and all 20 Mysteries (Joyful, Sorrowful, Glorious, Luminous) with titles, short meditations, and spiritual fruits.
* `src/data/rosarySequence.ts`: Pure deterministic function generating the full ordered 61-step prayer sequence for a selected Mystery set.
* `src/hooks/useRosarySession.ts`: Manages current step index, selected Mystery set (defaulting to today's day of week), language (`en` | `es`), font size, and `localStorage` session recovery.
* `src/components/`: Small, focused UI components (`TopBar`, `MysteryHeader`, `PrayerCard`, `BeadTracker`, `BottomControls`).

## Quality, Git \& Guardrails

* Keep every file concise and modular (< 200 lines per file).
* Use authentic, complete traditional Catholic prayer texts in both English and Spanish (do not abbreviate with placeholders or "...").
* Prioritize large touch targets (minimum 48px height) and readable typography.
* Always run `npm run build` (which runs TypeScript type-checking and Vite bundling) after code changes to verify there are zero errors.
* **Milestone Scope \& Git:** Only implement the single requested milestone per session. Do not modify `.gitignore` to remove `node\_modules/` or `dist/`. Do not run `git commit` automatically unless explicitly asked—instead, leave a clean working tree with a passing `npm run build` and summarize the changed files so the user can inspect and commit the milestone.

## Tool Calling Format
- Always invoke tools via the native JSON tool-calling API. Never write raw XML tags like `<read>`, `<write>`, or `<tool_call>` in plain assistant text.
