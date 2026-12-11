import type { RosaryStep } from '../data/rosarySequence';
import type { Language } from '../hooks/useRosarySession';

interface BeadTrackerProps {
  currentStep: RosaryStep;
  stepIndex: number;
  totalSteps: number;
  language: Language;
  steps: RosaryStep[];
}

const labels: Record<Language, { step: string; of: string }> = {
  en: { step: 'Step', of: 'of' },
  es: { step: 'Paso', of: 'de' },
};

/**
 * Number of bead dots to show for a step.
 * - Hail Mary steps inside a decade: 10 dots (one per bead of the decade)
 * - Opening Hail Mary steps (Faith, Hope, Charity): 1 dot each, matching
 *   the three beads they are prayed on
 * - Other steps: no dots
 */
function getBeadCount(step: RosaryStep, stepIndex: number, steps: RosaryStep[]): number {
  if (step.kind !== 'hail-mary') return 0;
  // Opening Hail Marys have no mystery-intro before them; decade Hail Marys
  // always follow one.
  const isDecadeHailMary = steps.some(
    (s, i) => i < stepIndex && s.kind === 'mystery-intro',
  );
  return isDecadeHailMary ? 10 : 1;
}

export function BeadTracker({ currentStep, stepIndex, totalSteps, language, steps }: BeadTrackerProps) {
  const t = labels[language];
  const beadCount = getBeadCount(currentStep, stepIndex, steps);

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-surface border-t border-border">
      <span className="text-sm text-text-secondary">
        {t.step} {stepIndex + 1} {t.of} {totalSteps}
      </span>
      {beadCount > 0 && (
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: beadCount }, (_, i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-accent opacity-60"
            />
          ))}
        </div>
      )}
    </div>
  );
}
