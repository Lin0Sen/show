import { useAudioPlayer } from "../hooks/useAudioPlayer";
import type { Chapter, ChapterStepProps } from "../registry/types";

interface StageProps {
  chapter: Chapter;
  step: number;
  scale: number;
  audioEnabled: boolean;
  onAudioEnded: () => void;
  onBackgroundClick: () => void;
}

/**
 * 16:9 固定舞台，1920×1080，transform scale 缩放，letterbox。
 * 点击空白处推进 step。所有 chrome 控件加 data-no-advance 阻止冒泡。
 */
export function Stage({
  chapter,
  step,
  scale,
  audioEnabled,
  onAudioEnded,
  onBackgroundClick,
}: StageProps) {
  const localStep = step - chapter.startStep;
  const ChapterComp = chapter.component;

  const chapterStepProps: ChapterStepProps = { step: localStep };

  // 音频桥接：在 Stage 内部跑 useAudioPlayer，跟随 chapter/step
  useAudioPlayer(chapter.id, localStep, {
    audioEnabled,
    onEnded: onAudioEnded,
  });

  return (
    <div
      className="stage-letterbox"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("[data-no-advance]")) return;
        onBackgroundClick();
      }}
    >
      <div
        className="stage-frame"
        style={{ transform: `scale(${scale})` }}
      >
        <ChapterComp {...chapterStepProps} />
      </div>
    </div>
  );
}

export default Stage;
