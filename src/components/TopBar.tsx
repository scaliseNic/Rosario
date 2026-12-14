import { useCallback, useEffect, useRef, useState } from 'react';
import type { MysterySetId } from '../data/prayers';
import { getMysterySetById } from '../data/prayers';
import type { FontSize, Language, Theme } from '../hooks/useRosarySession';

interface TopBarProps {
  language: Language;
  onToggleLanguage: () => void;
  fontSize: FontSize;
  onToggleFontSize: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  mysterySetId: MysterySetId;
  onSelectMysterySet: (id: MysterySetId) => void;
  onReset: () => void;
}

const MYSTERY_SETS: MysterySetId[] = ['joyful', 'sorrowful', 'glorious', 'luminous'];

const labels: Record<Language, {
  font: string;
  theme: string;
  mysteries: string;
  reset: string;
  confirmReset: string;
  sets: Record<MysterySetId, string>;
}> = {
  en: {
    font: 'Font size',
    theme: 'Theme',
    mysteries: 'Mysteries',
    reset: 'Reset',
    confirmReset: 'Tap again',
    sets: {
      joyful: 'Joyful',
      sorrowful: 'Sorrowful',
      glorious: 'Glorious',
      luminous: 'Luminous',
    },
  },
  es: {
    font: 'Tamaño de letra',
    theme: 'Tema',
    mysteries: 'Misterios',
    reset: 'Reiniciar',
    confirmReset: 'Otra vez',
    sets: {
      joyful: 'Gozosos',
      sorrowful: 'Dolorosos',
      glorious: 'Gloriosos',
      luminous: 'Luminosos',
    },
  },
};

export function TopBar({
  language,
  onToggleLanguage,
  fontSize,
  onToggleFontSize,
  theme,
  onToggleTheme,
  mysterySetId,
  onSelectMysterySet,
  onReset,
}: TopBarProps) {
  const t = labels[language];
  const set = getMysterySetById(mysterySetId);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const confirmTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear any pending confirmation timer when the component unmounts.
  useEffect(() => () => {
    if (confirmTimer.current) clearTimeout(confirmTimer.current);
  }, []);

  const handleReset = useCallback(() => {
    if (confirmingReset) {
      if (confirmTimer.current) clearTimeout(confirmTimer.current);
      setConfirmingReset(false);
      onReset();
    } else {
      setConfirmingReset(true);
      // Auto-cancel confirmation after 3 seconds
      confirmTimer.current = setTimeout(() => setConfirmingReset(false), 3000);
    }
  }, [confirmingReset, onReset]);

  return (
    <header className="flex flex-col gap-2 px-4 pt-4 pb-2 bg-surface border-b border-border">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-text-primary">📿 Rosario</h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            aria-label={t.reset}
            className={`select-none min-w-[48px] min-h-[48px] px-3 rounded-lg text-sm font-medium active:opacity-70 ${
              confirmingReset
                ? 'bg-warning text-warning-text'
                : 'bg-surface-alt text-text-primary'
            }`}
          >
            {confirmingReset ? t.confirmReset : '↺'}
          </button>
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={language === 'en' ? 'Cambiar a Español' : 'Switch to English'}
            className="select-none min-w-[48px] min-h-[48px] px-3 rounded-lg bg-surface-alt text-text-primary text-sm font-medium active:opacity-70"
          >
            {language === 'en' ? 'EN' : 'ES'}
          </button>
          <button
            type="button"
            onClick={onToggleFontSize}
            aria-label={`${t.font}: ${fontSize}`}
            className="select-none min-w-[48px] min-h-[48px] px-3 rounded-lg bg-surface-alt text-text-primary text-sm font-medium active:opacity-70"
          >
            {fontSize === 'normal' ? 'A' : 'A+'}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`${t.theme}: ${theme}`}
            className="select-none min-w-[48px] min-h-[48px] px-3 rounded-lg bg-surface-alt text-text-primary text-sm font-medium active:opacity-70"
          >
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 overflow-x-auto">
        <span className="text-xs text-text-secondary whitespace-nowrap">{t.mysteries}:</span>
        {MYSTERY_SETS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelectMysterySet(id)}
            className={`select-none min-h-[48px] px-3 rounded-lg text-xs font-medium whitespace-nowrap active:opacity-70 ${
              id === mysterySetId
                ? 'bg-accent text-accent-text'
                : 'bg-surface-alt text-text-secondary'
            }`}
          >
            {t.sets[id]}
          </button>
        ))}
        <span className="sr-only">{set.name[language]}</span>
      </div>
    </header>
  );
}