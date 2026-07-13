import type { ChapterStepProps } from "../../registry/types";
import { narrations } from "./narrations";
import "./VsKpi.css";

export { narrations };

/**
 * vs-kpi · OKR vs KPI：做对的事 vs 把事做对
 * ─────────────────────────────────────────
 * warm-keynote 主题。
 *
 * 视觉演示（每步主导动作不同）：
 * - step 0: VS 巨字砸下 + 双侧占位灰字
 * - step 1: KPI 侧滑入——任务链：老板 → 分活 → 把事做对
 * - step 2: OKR 侧滑入——方向链：选方向 → 自定执行 → 做对的事
 * - step 3: 合一对照——双卡并立，金句聚焦"一字之差，天壤之别"
 */
export default function VsKpi({ step }: ChapterStepProps) {
  // step 0 — VS 引出
  if (step === 0) {
    return (
      <div className="vk-scene vk-scene-0" key={step}>
        <div className="vk-kicker">
          <span className="vk-kicker-line" />
          <span className="vk-kicker-text">01 / 04</span>
        </div>
        <div className="vk-vs-hero">
          <span className="vk-vs-left">OKR</span>
          <span className="vk-vs-mid">vs</span>
          <span className="vk-vs-right">KPI</span>
        </div>
        <div className="vk-vs-sub">到底啥区别？</div>
      </div>
    );
  }

  // step 1 — KPI 侧
  if (step === 1) {
    return (
      <div className="vk-scene vk-scene-1" key={step}>
        <div className="vk-kicker">
          <span className="vk-kicker-line" />
          <span className="vk-kicker-text">02 / 04</span>
        </div>
        <div className="vk-side vk-side-kpi">
          <div className="vk-side-tag">KPI</div>
          <div className="vk-side-flow">
            <div className="vk-flow-node">老板分活</div>
            <div className="vk-flow-arrow">→</div>
            <div className="vk-flow-node">你干</div>
            <div className="vk-flow-arrow">→</div>
            <div className="vk-flow-node vk-flow-em">把事做对</div>
          </div>
          <div className="vk-side-label">任务导向</div>
        </div>
        <div className="vk-side-sub">干不到就不行。像交作业。</div>
      </div>
    );
  }

  // step 2 — OKR 侧
  if (step === 2) {
    return (
      <div className="vk-scene vk-scene-2" key={step}>
        <div className="vk-kicker">
          <span className="vk-kicker-line" />
          <span className="vk-kicker-text">03 / 04</span>
        </div>
        <div className="vk-side vk-side-okr">
          <div className="vk-side-tag">OKR</div>
          <div className="vk-side-flow">
            <div className="vk-flow-node vk-flow-em">选方向</div>
            <div className="vk-flow-arrow">→</div>
            <div className="vk-flow-node">执行自己定</div>
            <div className="vk-flow-arrow">→</div>
            <div className="vk-flow-node">做对的事</div>
          </div>
          <div className="vk-side-label">方向导向</div>
        </div>
        <div className="vk-side-sub">方向对了，路自己走。</div>
      </div>
    );
  }

  // step 3 — 合一对照
  return (
    <div className="vk-scene vk-scene-3" key={step}>
      <div className="vk-kicker">
        <span className="vk-kicker-line" />
        <span className="vk-kicker-text">04 / 04</span>
      </div>
      <div className="vk-duo">
        <div className="vk-duo-card vk-duo-kpi">
          <div className="vk-duo-tag">KPI</div>
          <div className="vk-duo-em">把事做对</div>
          <div className="vk-duo-desc">任务导向 · 老板分活</div>
        </div>
        <div className="vk-duo-vs">vs</div>
        <div className="vk-duo-card vk-duo-okr">
          <div className="vk-duo-tag">OKR</div>
          <div className="vk-duo-em">做对的事</div>
          <div className="vk-duo-desc">方向导向 · 执行自定</div>
        </div>
      </div>
      <div className="vk-quote">
        <span className="vk-quote-mark">"</span>
        一字之差，<span className="vk-quote-em">天壤之别</span>。
        <span className="vk-quote-mark">"</span>
      </div>
    </div>
  );
}
