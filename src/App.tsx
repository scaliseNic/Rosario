import { useEffect, useState } from 'react';
import { useRosarySession } from './hooks/useRosarySession';
import { useWakeLock } from './hooks/useWakeLock';
import { TopBar } from './components/TopBar';
import { MysteryHeader } from './components/MysteryHeader';
import { PrayerCard } from './components/PrayerCard';
import { BeadTracker } from './components/BeadTracker';
import { BottomControls } from './components/BottomControls';
import { CompletionScreen } from './components/CompletionScreen';

export default function App() {
  const {
    steps,
    stepIndex,
    currentStep,
    totalSteps,
    mysterySetId,
    language,
    fontSize,
    theme,
    next,
    prev,
    reset,
    setMysterySet,
    toggleLanguage,
    toggleFontSize,
    toggleTheme,
  } = useRosarySession();

  const [completed, setCompleted] = useState(false);

  // Mirror the theme onto <html> so the page background (html/body/#root)
  // always matches the app theme — no white flash or overscroll bleed.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Keep the screen awake while praying.
  useWakeLock(!completed);

  // Leaving the final step (via Reset or a mystery change) hides the screen.
  useEffect(() => {
    if (stepIndex !== totalSteps - 1 && completed) setCompleted(false);
  }, [stepIndex, totalSteps, completed]);

  const isLastStep = stepIndex === totalSteps - 1;

  const handleRestart = () => {
    setCompleted(false);
    reset();
  };

  return (
    <div className="flex flex-col h-app overflow-hidden">
      <TopBar
        language={language}
        onToggleLanguage={toggleLanguage}
        fontSize={fontSize}
        onToggleFontSize={toggleFontSize}
        theme={theme}
        onToggleTheme={toggleTheme}
        mysterySetId={mysterySetId}
        onSelectMysterySet={setMysterySet}
        onReset={handleRestart}
      />
      {completed ? (
        <CompletionScreen language={language} onRestart={handleRestart} />
      ) : (
        <>
          <MysteryHeader
            mysterySetId={mysterySetId}
            currentStep={currentStep}
            language={language}
          />
          <PrayerCard
            currentStep={currentStep}
            language={language}
            fontSize={fontSize}
          />
          <BeadTracker
            steps={steps}
            currentStep={currentStep}
            stepIndex={stepIndex}
            language={language}
          />
          <BottomControls
            onPrev={prev}
            onNext={next}
            onFinish={() => setCompleted(true)}
            isFirstStep={stepIndex === 0}
            isLastStep={isLastStep}
            language={language}
          />
        </>
      )}
    </div>
  );
}