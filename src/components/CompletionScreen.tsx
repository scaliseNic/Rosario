import type { Language } from '../hooks/useRosarySession';

interface CompletionScreenProps {
  language: Language;
  onRestart: () => void;
}

const labels: Record<Language, {
  title: string;
  verse: string;
  restart: string;
}> = {
  en: {
    title: 'Rosary Complete!',
    verse:
      'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.',
    restart: 'Start a New Rosary',
  },
  es: {
    title: '¡Rosario Completado!',
    verse:
      'Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.',
    restart: 'Comenzar un Nuevo Rosario',
  },
};

export function CompletionScreen({ language, onRestart }: CompletionScreenProps) {
  const t = labels[language];

  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-surface">
      <div className="min-h-full flex flex-col px-6 py-8">
        <div className="my-auto w-full max-w-prose mx-auto text-center">
          <div className="text-5xl mb-4" aria-hidden="true">🙏</div>
          <h2 className="text-2xl font-semibold text-text-primary mb-4">{t.title}</h2>
          <p className="text-base leading-relaxed text-text-secondary whitespace-pre-line mb-8">
            {t.verse}
          </p>
          <button
            type="button"
            onClick={onRestart}
            className="select-none min-h-[48px] w-full max-w-xs mx-auto block rounded-lg bg-accent text-accent-text text-base font-semibold active:opacity-70"
          >
            {t.restart}
          </button>
        </div>
      </div>
    </div>
  );
}