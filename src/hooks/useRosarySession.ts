import { useCallback, useEffect, useMemo, useState } from 'react';
import type { MysterySetId } from '../data/prayers';
import { buildRosarySequence, type RosaryStep } from '../data/rosarySequence';

export type Language = 'en' | 'es';
export type FontSize = 'normal' | 'large';
export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'rosary-session-v1';

interface PersistedState {
  stepIndex: number;
  mysterySetId: MysterySetId;
  language: Language;
  fontSize: FontSize;
  theme: Theme;
}

/** Maps JS day-of-week (0=Sun) to the traditional Rosary mystery set. */
function getMysterySetForToday(): MysterySetId {
  const day = new Date().getDay();
  // Sun & Wed & Fri -> Glorious; Mon & Sat -> Joyful; Tue & Thu -> Sorrowful
  if (day === 0 || day === 3 || day === 5) return 'glorious';
  if (day === 1 || day === 6) return 'joyful';
  return 'sorrowful';
}

function loadPersistedState(): Partial<PersistedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export interface RosarySession {
  /** Full ordered prayer sequence for the selected mystery set. */
  steps: RosaryStep[];
  /** Current step index (0-based). */
  stepIndex: number;
  /** The step currently being prayed. */
  currentStep: RosaryStep;
  /** Total number of steps in the sequence. */
  totalSteps: number;
  /** Selected mystery set id. */
  mysterySetId: MysterySetId;
  /** Language for prayer text. */
  language: Language;
  /** Prayer text font size. */
  fontSize: FontSize;
  /** App theme. */
  theme: Theme;
  /** Whether the user has manually chosen a mystery set (vs auto-detected). */
  isMysteryOverridden: boolean;
  /** Advance to the next step; no-op at the end. */
  next: () => void;
  /** Go back one step; no-op at the start. */
  prev: () => void;
  /** Jump to a specific step index (clamped). */
  goToStep: (index: number) => void;
  /** Reset the session back to step 0 (keeps preferences). */
  reset: () => void;
  /** Change the mystery set; resets to step 0. */
  setMysterySet: (id: MysterySetId) => void;
  /** Toggle between English and Spanish. */
  toggleLanguage: () => void;
  /** Toggle between normal and large font size. */
  toggleFontSize: () => void;
  /** Toggle between dark and light theme. */
  toggleTheme: () => void;
}

export function useRosarySession(): RosarySession {
  const [persisted] = useState(loadPersistedState);

  const [stepIndex, setStepIndex] = useState(() => {
    const saved = persisted.stepIndex;
    return typeof saved === 'number' && saved >= 0 ? saved : 0;
  });

  const [mysterySetId, setMysterySetId] = useState<MysterySetId>(() => {
    const saved = persisted.mysterySetId;
    return saved ?? getMysterySetForToday();
  });

  const [language, setLanguage] = useState<Language>(() => {
    return persisted.language === 'es' ? 'es' : 'en';
  });

  const [fontSize, setFontSize] = useState<FontSize>(() => {
    return persisted.fontSize === 'large' ? 'large' : 'normal';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    return persisted.theme === 'light' ? 'light' : 'dark';
  });

  const steps = useMemo(() => buildRosarySequence(mysterySetId), [mysterySetId]);

  const totalSteps = steps.length;

  // Clamp step index if the sequence changes (e.g. mystery set switch).
  const safeStepIndex = Math.min(stepIndex, Math.max(0, totalSteps - 1));

  const currentStep = steps[safeStepIndex] ?? steps[0];

  // Persist session state whenever it changes.
  useEffect(() => {
    const state: PersistedState = {
      stepIndex: safeStepIndex,
      mysterySetId,
      language,
      fontSize,
      theme,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage failures (e.g. private browsing).
    }
  }, [safeStepIndex, mysterySetId, language, fontSize, theme]);

  const next = useCallback(() => {
    setStepIndex((i) => Math.min(i + 1, totalSteps - 1));
  }, [totalSteps]);

  const prev = useCallback(() => {
    setStepIndex((i) => Math.max(i - 1, 0));
  }, []);

  const goToStep = useCallback(
    (index: number) => {
      setStepIndex(Math.max(0, Math.min(index, totalSteps - 1)));
    },
    [totalSteps],
  );

  const reset = useCallback(() => {
    setStepIndex(0);
  }, []);

  const setMysterySet = useCallback((id: MysterySetId) => {
    setMysterySetId(id);
    setStepIndex(0);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage((l) => (l === 'en' ? 'es' : 'en'));
  }, []);

  const toggleFontSize = useCallback(() => {
    setFontSize((f) => (f === 'normal' ? 'large' : 'normal'));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const isMysteryOverridden = persisted.mysterySetId != null;

  return {
    steps,
    stepIndex: safeStepIndex,
    currentStep,
    totalSteps,
    mysterySetId,
    language,
    fontSize,
    theme,
    isMysteryOverridden,
    next,
    prev,
    goToStep,
    reset,
    setMysterySet,
    toggleLanguage,
    toggleFontSize,
    toggleTheme,
  };
}
