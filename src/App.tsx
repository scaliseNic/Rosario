import { useRosarySession } from './hooks/useRosarySession';
import { TopBar } from './components/TopBar';
import { MysteryHeader } from './components/MysteryHeader';
import { PrayerCard } from './components/PrayerCard';
import { BeadTracker } from './components/BeadTracker';
import { BottomControls } from './components/BottomControls';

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

  return (
    <div
      className={`flex flex-col h-[100dvh] overflow-hidden ${
        theme === 'dark' ? 'dark' : ''
      }`}
    >
      <TopBar
        language={language}
        onToggleLanguage={toggleLanguage}
        fontSize={fontSize}
        onToggleFontSize={toggleFontSize}
        theme={theme}
        onToggleTheme={toggleTheme}
        mysterySetId={mysterySetId}
        onSelectMysterySet={setMysterySet}
      />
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
        totalSteps={totalSteps}
        language={language}
      />
      <BottomControls
        onPrev={prev}
        onNext={next}
        onReset={reset}
        isFirstStep={stepIndex === 0}
        isLastStep={stepIndex === totalSteps - 1}
        language={language}
      />
    </div>
  );
}
