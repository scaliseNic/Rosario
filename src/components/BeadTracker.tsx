import type { RosaryStep, StepKind } from '../data/rosarySequence';
import type { Language } from '../hooks/useRosarySession';

interface BeadTrackerProps {
  currentStep: RosaryStep;
  stepIndex: number;
  steps: RosaryStep[];
  language: Language;
}

/** Short localized label shown instead of beads on non-Hail-Mary steps. */
const stepLabels: Record<Language, Partial<Record<StepKind, string>>> = {
  en: {
    'sign-of-the-cross': 'Opening Prayers',
    'apostles-creed': 'Opening Prayers',
    'our-father': 'Our Father',
    'glory-be': 'Glory Be',
    'fatima-prayer': 'Fatima Prayer',
    'mystery-intro': 'Mystery',
    'hail-holy-queen': 'Closing Prayers',
    'closing-prayer': 'Closing Prayers',
  },
  es: {
    'sign-of-the-cross': 'Oraciones Iniciales',
    'apostles-creed': 'Oraciones Iniciales',
    'our-father': 'Padre Nuestro',
    'glory-be': 'Gloria',
    'fatima-prayer': 'Oración de Fátima',
    'mystery-intro': 'Misterio',
    'hail-holy-queen': 'Oraciones Finales',
    'closing-prayer': 'Oraciones Finales',
  },
};

const beadAria: Record<Language, (current: number, total: number) => string> = {
  en: (current, total) => `Bead ${current} of ${total}`,
  es: (current, total) => `Cuenta ${current} de ${total}`,
};

interface BeadGroup {
  total: number;
  /** 1-based index of the bead currently being prayed. */
  current: number;
}

/**
 * Hail Mary steps are prayed on beads: the three opening beads for Faith,
 * Hope, and Charity, then ten beads per decade. Decade Hail Marys carry a
 * mysteryNumber; the opening three do not. Only the contiguous Hail Mary
 * beads of the current group are counted, so each decade starts fresh.
 */
function getBeadGroup(step: RosaryStep, stepIndex: number, steps: RosaryStep[]): BeadGroup | null {
  if (step.kind !== 'hail-mary') return null;
  const isDecade = step.mysteryNumber !== undefined;
  const total = isDecade ? 10 : 3;
  let current = 1;
  for (let i = stepIndex - 1; i >= 0; i--) {
    const s = steps[i];
    if (s.kind !== 'hail-mary') break;
    if ((s.mysteryNumber !== undefined) !== isDecade) break;
    if (isDecade && s.mysteryNumber !== step.mysteryNumber) break;
    current++;
  }
  return { total, current: Math.min(current, total) };
}

export function BeadTracker({ currentStep, stepIndex, steps, language }: BeadTrackerProps) {
  const group = getBeadGroup(currentStep, stepIndex, steps);

  return (
    <div className="flex items-center justify-center px-4 py-3 bg-surface border-t border-border min-h-[3.5rem]">
      {group ? (
        <div
          className={`flex items-center ${group.total === 3 ? 'gap-4' : 'gap-1.5'}`}
          role="img"
          aria-label={beadAria[language](group.current, group.total)}
        >
          {Array.from({ length: group.total }, (_, i) => (
            <span
              key={i}
              className={`rounded-full ${
                group.total === 3 ? 'w-10 h-10' : 'w-6 h-6'
              } ${i < group.current ? 'bg-accent' : 'border-2 border-accent/40'}`}
            />
          ))}
        </div>
      ) : (
        <span className="text-base font-medium text-text-secondary">
          {stepLabels[language][currentStep.kind] ?? ''}
        </span>
      )}
    </div>
  );
}