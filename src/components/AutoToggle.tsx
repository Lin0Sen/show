import type { PlayMode } from "../hooks/useAutoMode";

interface AutoToggleProps {
  mode: PlayMode;
  onCycle: () => void;
}

/**
 * 隐形控件：右上角悬停出现，显示当前播放模式 + 切换。
 * data-no-advance 阻止舞台推进。
 */
export function AutoToggle({ mode, onCycle }: AutoToggleProps) {
  const labelMap: Record<PlayMode, string> = {
    off: "手动",
    audio: "半自动",
    auto: "全自动",
  };
  return (
    <div className="auto-toggle" data-no-advance onClick={onCycle}>
      <span className="auto-toggle-dot" data-mode={mode} />
      <span className="auto-toggle-label">{labelMap[mode]}</span>
      <span className="auto-toggle-hint">M</span>
    </div>
  );
}

export default AutoToggle;
