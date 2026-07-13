import { useCallback, useMemo, useState } from "react";
import { Stage } from "./components/Stage";
import { ProgressBar } from "./components/ProgressBar";
import { AutoStartGate } from "./components/AutoStartGate";
import { AutoToggle } from "./components/AutoToggle";
import { useStageScale } from "./hooks/useStageScale";
import { useStepper } from "./hooks/useStepper";
import { useAutoMode } from "./hooks/useAutoMode";
import { chapters, findChapterByStep, totalSteps } from "./registry/chapters";

export default function App() {
  const scale = useStageScale();
  const { step, next, goTo } = useStepper(totalSteps);
  const [mode, cycleMode] = useAutoMode();
  const [autoStarted, setAutoStarted] = useState(false);

  const currentChapter = useMemo(() => findChapterByStep(step), [step]);

  const handleAudioEnded = useCallback(() => {
    if (mode === "auto" && autoStarted) {
      next();
    }
  }, [mode, autoStarted, next]);

  const audioEnabled = mode !== "off" && autoStarted;

  const showStartGate = mode === "auto" && !autoStarted;

  return (
    <>
      <Stage
        chapter={currentChapter}
        step={step}
        scale={scale}
        audioEnabled={audioEnabled}
        onAudioEnded={handleAudioEnded}
        onBackgroundClick={next}
      />

      <ProgressBar
        chapters={chapters}
        currentStep={step}
        onSeek={goTo}
      />

      <AutoToggle mode={mode} onCycle={cycleMode} />

      <AutoStartGate
        show={showStartGate}
        onStart={() => setAutoStarted(true)}
      />
    </>
  );
}
