import type { Chapter } from "../registry/types";

interface ProgressBarProps {
  chapters: Chapter[];
  currentStep: number;
  onSeek: (step: number) => void;
}

/**
 * 隐形进度条：默认 opacity 0，鼠标悬到底部边缘才出现。
 * 可点击任意 step 跳转。data-no-advance 阻止舞台推进。
 */
export function ProgressBar({
  chapters,
  currentStep,
  onSeek,
}: ProgressBarProps) {
  return (
    <div className="progress-bar" data-no-advance>
      <div className="progress-bar-track">
        {chapters.map((ch) => {
          const chapterSteps = Array.from(
            { length: ch.stepCount },
            (_, i) => ch.startStep + i
          );
          return (
            <div key={ch.id} className="progress-bar-group">
              {chapterSteps.map((s) => (
                <button
                  key={s}
                  className={`progress-bar-tick ${
                    s === currentStep ? "is-current" : s < currentStep ? "is-past" : ""
                  }`}
                  onClick={() => onSeek(s)}
                  aria-label={`跳到第 ${s + 1} 步`}
                />
              ))}
            </div>
          );
        })}
      </div>
      <div className="progress-bar-labels">
        {chapters.map((ch) => (
          <span
            key={ch.id}
            className={`progress-bar-label ${
              currentStep >= ch.startStep && currentStep < ch.startStep + ch.stepCount
                ? "is-active"
                : ""
            }`}
          >
            {ch.title}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProgressBar;
