import type { RosaryStep } from '../data/rosarySequence';
import type { FontSize, Language } from '../hooks/useRosarySession';

interface PrayerCardProps {
  currentStep: RosaryStep;
  language: Language;
  fontSize: FontSize;
}

const bodySizeClass: Record<FontSize, string> = {
  normal: 'text-base leading-relaxed',
  large: 'text-lg leading-loose',
};

export function PrayerCard({ currentStep, language, fontSize }: PrayerCardProps) {
  return (
    <article className="flex-1 overflow-y-auto px-4 py-4 bg-surface">
      <h2 className="text-lg font-semibold text-text-primary mb-3">
        {currentStep.title[language]}
      </h2>
      <p className={`${bodySizeClass[fontSize]} text-text-primary whitespace-pre-line`}>
        {currentStep.body[language]}
      </p>
    </article>
  );
}
