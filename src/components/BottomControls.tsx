import type { Language } from '../hooks/useRosarySession';

interface BottomControlsProps {
  onPrev: () => void;
  onNext: () => void;
  onFinish: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  language: Language;
}

const labels: Record<Language, {
  back: string;
  next: string;
  finish: string;
}> = {
  en: {
    back: 'Back',
    next: 'Next Bead',
    finish: 'Finish',
  },
  es: {
    back: 'Atrás',
    next: 'Siguiente Cuentas',
    finish: 'Terminar',
  },
};

export function BottomControls({
  onPrev,
  onNext,
  onFinish,
  isFirstStep,
  isLastStep,
  language,
}: BottomControlsProps) {
  const t = labels[language];

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 bg-surface border-t border-border pb-safe-bottom"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirstStep}
        className="select-none min-h-[48px] w-[30%] rounded-lg bg-surface-alt text-text-primary text-sm font-medium disabled:opacity-40 active:opacity-70"
      >
        {t.back}
      </button>
      {isLastStep ? (
        <button
          type="button"
          onClick={onFinish}
          className="select-none min-h-[48px] flex-1 rounded-lg bg-accent text-accent-text text-sm font-semibold active:opacity-70"
        >
          {t.finish}
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="select-none min-h-[48px] flex-1 rounded-lg bg-accent text-accent-text text-sm font-semibold active:opacity-70"
        >
          {t.next}
        </button>
      )}
    </div>
  );
}