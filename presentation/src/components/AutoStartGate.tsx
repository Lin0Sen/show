interface AutoStartGateProps {
  show: boolean;
  onStart: () => void;
}

/**
 * Auto 模式启动门：URL 带 ?auto=1 时显示。
 * 浏览器要求用户首次交互才能播放音频。按 SPACE 或点按钮启动。
 */
export function AutoStartGate({ show, onStart }: AutoStartGateProps) {
  if (!show) return null;
  return (
    <div className="auto-start-gate" data-no-advance onClick={onStart}>
      <div className="auto-start-gate-card">
        <div className="auto-start-gate-kicker">全自动录屏模式</div>
        <div className="auto-start-gate-hint">按 SPACE 或点这里开始</div>
        <div className="auto-start-gate-sub">
          整片按音频时长自动推进，一镜到底
        </div>
      </div>
    </div>
  );
}

export default AutoStartGate;
