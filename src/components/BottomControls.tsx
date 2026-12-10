import { useState, useCallback } from 'react';
import type { Language } from '../hooks/useRosarySession';

interface BottomControlsProps {
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  language: Language;
}

const labels: Record<Language, {
  back: string;
  next: string;
  reset: string;
  confirmReset: string;
}> = {
  en: {
    back: 'Back',
    next: 'Next Bead',
    reset: 'Reset',
    confirmReset: 'Tap again to confirm',
  },
  es: {
    back: 'Atrás',
    next: 'Siguiente Cuentas',
    reset: 'Reiniciar',
    confirmReset: 'Toca de nuevo para confirmar',
  },
};

export function BottomControls({
  onPrev,
  onNext,
  onReset,
  isFirstStep,
  isLastStep,
  language,
}: BottomControlsProps) {
  const t = labels[language];
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleReset = useCallback(() => {
    if (confirmingReset) {
      onReset();
      setConfirmingReset(false);
    } else {
      setConfirmingReset(true);
      // Auto-cancel confirmation after 3 seconds
      setTimeout(() => setConfirmingReset(false), 3000);
    }
  }, [confirmingReset, onReset]);

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-surface border-t border-border">
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirstStep}
        className="min-h-[48px] w-[28%] rounded-lg bg-surface-alt text-text-primary text-sm font-medium disabled:opacity-40 active:opacity-70"
      >
        {t.back}
      </button>
      <button
        type="button"
        onClick={handleReset}
        className={`min-h-[48px] flex-1 rounded-lg text-sm font-medium active:opacity-70 ${
          confirmingReset
            ? 'bg-warning text-warning-text'
            : 'bg-surface-alt text-text-secondary'
        }`}
      >
        {confirmingReset ? t.confirmReset : t.reset}
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={isLastStep}
        className="min-h-[48px] w-[72%] rounded-lg bg-accent text-accent-text text-sm font-semibold disabled:opacity-40 active:opacity-70"
      >
        {t.next}
      </button>
    </div>
  );
}
