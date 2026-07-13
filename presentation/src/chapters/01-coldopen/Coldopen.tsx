import type { ChapterStepProps } from "../../registry/types";
import { narrations } from "./narrations";
import "./Coldopen.css";

// re-export 让 registry/chapters.ts 单点 import
export { narrations };

/**
 * coldopen · 都在做事，但"做得好"怎么说？
 * ─────────────────────────────────────────
 * warm-keynote 主题：奶油底 + 青色 accent + 32px glass slab + Inter 黑体
 * 签名：粗黑 hero 数字 + 大圆角玻璃卡 + 暖色 40px 网格背景
 *
 * 视觉演示（每步主导动作不同，禁全章同一种入场）：
 * - step 0：hero 大字 + 暖色网格淡入 + 角标 mono 序号
 * - step 1：反差句 + 一个大问号砸下 + 句子被青色横线划过
 * - step 2：双栏对照"老板 / 你" + 两个问号同步抖动 + 灰化
 * - step 3：OKR 三字母 mask 揭示 + 一道青色横条贯穿整屏
 */
export default function Coldopen({ step }: ChapterStepProps) {
  // step 0 — hero 大字"大家都在做工作"
  if (step === 0) {
    return (
      <div className="cd-scene cd-scene-0" key={step}>
        <div className="cd-kicker">
          <span className="cd-kicker-line" />
          <span className="cd-kicker-text">01 / 04</span>
        </div>
        <h1 className="cd-hero">
          <span className="cd-hero-line cd-hero-fade-1">都在</span>
          <span className="cd-hero-line cd-hero-fade-2">做工作。</span>
        </h1>
        <div className="cd-sub">任务都安排了，所有人都在干。</div>
      </div>
    );
  }

  // step 1 — 反差句 + 问号砸下 + 青线划过
  if (step === 1) {
    return (
      <div className="cd-scene cd-scene-1" key={step}>
        <div className="cd-kicker">
          <span className="cd-kicker-line" />
          <span className="cd-kicker-text">02 / 04</span>
        </div>
        <div className="cd-question-mark">?</div>
        <h1 className="cd-hero cd-hero-strike">
          <span className="cd-strike-text">做得好不好？</span>
          <span className="cd-strike-line" />
        </h1>
        <div className="cd-sub">没人答得上来。</div>
      </div>
    );
  }

  // step 2 — 双栏对照"老板 / 你"
  if (step === 2) {
    return (
      <div className="cd-scene cd-scene-2" key={step}>
        <div className="cd-kicker">
          <span className="cd-kicker-line" />
          <span className="cd-kicker-text">03 / 04</span>
        </div>
        <div className="cd-duo">
          <div className="cd-duo-card cd-duo-card-l">
            <div className="cd-duo-label">老板</div>
            <div className="cd-duo-mark">?</div>
            <div className="cd-duo-text">说不清</div>
          </div>
          <div className="cd-duo-vs">VS</div>
          <div className="cd-duo-card cd-duo-card-r">
            <div className="cd-duo-label">你自己</div>
            <div className="cd-duo-mark">?</div>
            <div className="cd-duo-text">也说不清</div>
          </div>
        </div>
      </div>
    );
  }

  // step 3 — OKR 三字母 + 青色横条贯穿
  return (
    <div className="cd-scene cd-scene-3" key={step}>
      <div className="cd-kicker">
        <span className="cd-kicker-line" />
        <span className="cd-kicker-text">04 / 04</span>
      </div>
      <span className="cd-accent-bar" />
      <h1 className="cd-hero cd-hero-okr">
        <span className="cd-okr-letter cd-okr-o">O</span>
        <span className="cd-okr-letter cd-okr-k">K</span>
        <span className="cd-okr-letter cd-okr-r">R</span>
      </h1>
      <div className="cd-sub cd-sub-okr">就是为这事生的。</div>
    </div>
  );
}
