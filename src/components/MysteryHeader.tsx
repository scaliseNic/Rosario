import type { MysterySetId } from '../data/prayers';
import { getMysterySetById } from '../data/prayers';
import type { RosaryStep } from '../data/rosarySequence';
import type { Language } from '../hooks/useRosarySession';

interface MysteryHeaderProps {
  mysterySetId: MysterySetId;
  currentStep: RosaryStep;
  language: Language;
}

const labels: Record<Language, { mystery: string; meditation: string; fruit: string }> = {
  en: {
    mystery: 'Mystery',
    meditation: 'Meditation',
    fruit: 'Spiritual Fruit',
  },
  es: {
    mystery: 'Misterio',
    meditation: 'Meditación',
    fruit: 'Fruto Espiritual',
  },
};

export function MysteryHeader({ mysterySetId, currentStep, language }: MysteryHeaderProps) {
  const t = labels[language];
  const set = getMysterySetById(mysterySetId);
  const mystery = currentStep.mysteryNumber != null ? set.mysteries[currentStep.mysteryNumber - 1] : undefined;

  return (
    <div className="px-4 py-3 bg-surface-alt border-b border-border">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-text-primary">
          {set.name[language]}
        </span>
        {mystery && (
          <span className="text-xs text-text-secondary">
            {t.mystery} {currentStep.mysteryNumber}/5
          </span>
        )}
      </div>
      {mystery && (
        <div className="mt-2">
          <p className="text-sm text-text-primary font-medium">{mystery.title[language]}</p>
          <p className="mt-1 text-xs text-text-secondary leading-relaxed">
            {mystery.meditation[language]}
          </p>
          <p className="mt-1 text-xs text-accent italic">
            {t.fruit}: {mystery.fruit[language]}
          </p>
        </div>
      )}
    </div>
  );
}
