# Implementation Plan

## Milestone 1: Project Scaffold & PWA Setup
- Initialize Vite + React + TypeScript + Tailwind CSS in the current directory.
- Configure `vite-plugin-pwa` with app name "Rosary / Rosario", standalone display mode, theme colors, and placeholder SVG/PNG icons.
- Verify `npm run build` succeeds cleanly.

## Milestone 2: Bilingual Prayer & Mystery Data (`src/data/`)
- Create `src/data/prayers.ts` containing complete, unabbreviated English and Spanish texts for:
  - Sign of the Cross, Apostles' Creed, Our Father, Hail Mary, Glory Be, Fatima Prayer, Hail Holy Queen, Closing Prayer.
  - All 4 Mystery sets (Joyful, Sorrowful, Glorious, Luminous) with all 5 mysteries each, day-of-week mapping, short meditation text, and spiritual fruit in both EN and ES.
- Create `src/data/rosarySequence.ts` that builds the complete ordered array of steps from Opening -> 5 Decades -> Closing.

## Milestone 3: State Hook & Core Prayer UI
- Build `src/hooks/useRosarySession.ts` with step navigation (`next`, `prev`, `reset`), auto-detection of today's Mystery set, manual Mystery override, language toggle (`en`/`es`), and `localStorage` persistence.
- Build mobile-first UI:
  - Top bar: Mystery selector dropdown, EN/ES toggle button, font-size toggle (`A` / `A+`), and Reset button.
  - Main card: Current Mystery banner (during decades), Prayer title, large readable prayer text.
  - Bead indicator: Visual 10-bead decade tracker (`1–10`) during Hail Marys, plus overall progress indicator.
  - Bottom controls: Large primary "Next" button (with optional `navigator.vibrate(20)`) and secondary "Previous" button.

## Milestone 4: Polish & Android Usability
- Add Screen Wake Lock hook (`navigator.wakeLock`) during active sessions so the phone screen stays on while praying.
- Add completion screen at the end of the 61st step with an option to start over.
- Run final `npm run build` and test responsive mobile viewport (390x844).