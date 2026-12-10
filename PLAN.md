# Implementation Plan

## Milestone 1: Project Scaffold & PWA Setup
- Initialize Vite + React + TypeScript + Tailwind CSS in the current directory (preserving `AGENTS.md`, `PLAN.md`, `.git/`, and `.gitignore`).
- Configure `vite-plugin-pwa` with app name "Rosary / Rosario", standalone display mode, theme colors, and placeholder SVG/PNG icons.
- Verify `npm run build` succeeds cleanly.
- **Git Checkpoint (User):** Inspect `git status` and commit (`git add . && git commit -m "Milestone 1: scaffold and PWA setup"`).

## Milestone 2: Bilingual Prayer & Mystery Data (`src/data/`)
- Create `src/data/prayers.ts` containing complete, unabbreviated English and Spanish texts for:
  - Sign of the Cross, Apostles' Creed, Our Father, Hail Mary, Glory Be, Fatima Prayer, Hail Holy Queen, Closing Prayer.
  - All 4 Mystery sets (Joyful, Sorrowful, Glorious, Luminous) with all 5 mysteries each, day-of-week mapping, short meditation text, and spiritual fruit in both EN and ES.
- Create `src/data/rosarySequence.ts` that builds the complete ordered array of steps from Opening -> 5 Decades -> Closing.
- Verify `npm run build` succeeds cleanly.
- **Git Checkpoint (User):** Inspect `git status` and commit (`git add . && git commit -m "Milestone 2: bilingual prayer and mystery data"`).

## Milestone 3: State Hook & Core Prayer UI
- Build `src/hooks/useRosarySession.ts` with step navigation (`next`, `prev`, `reset`), auto-detection of today's Mystery set, manual Mystery override, language toggle (`en`/`es`), and `localStorage` persistence.
- Build mobile-first UI:
  - Top bar: Mystery selector dropdown, EN/ES toggle button, font-size toggle (`A` / `A+`), and Reset button.
  - Main card: Current Mystery banner (during decades), Prayer title, large readable prayer text.
  - Bead indicator: Visual 10-bead decade tracker (`1–10`) during Hail Marys, plus overall progress indicator.
  - Bottom controls: Large primary "Next" button (with optional `navigator.vibrate(20)`) and secondary "Previous" button.
- Verify `npm run build` succeeds cleanly.
- **Git Checkpoint (User):** Inspect `git status` and commit (`git add . && git commit -m "Milestone 3: rosary state hook and core UI"`).

## Milestone 4: Polish & Android Usability
- Add Screen Wake Lock hook (`navigator.wakeLock`) during active sessions so the phone screen stays on while praying.
- Add completion screen at the end of the 61st step with an option to start over.
- Run final `npm run build` and verify responsive mobile layout (390x844).
- **Git Checkpoint (User):** Inspect `git status` and commit (`git add . && git commit -m "Milestone 4: wake lock and completion screen"`).