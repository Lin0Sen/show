import type { ChapterStepProps } from "../../registry/types";
import { narrations } from "./narrations";
import "./GoodBad.css";

export { narrations };

const GOOD_TAGS = ["有挑战", "有衡量", "有方向"];
const BAD_TAGS  = ["任务清单", "过于简单", "方向模糊"];

const FLOW_STEPS = [
  { num: "01", text: "看团队大目标" },
  { num: "02", text: "想自己的发力点" },
  { num: "03", text: "定 O 和 KR" },
  { num: "04", text: "发群里对齐" },
];

/**
 * good-bad · 好坏 OKR & 实操流程
 * ─────────────────────────────────────────
 * warm-keynote 主题。
 *
 * 视觉演示（每步主导动作不同）：
 * - step 0: 反问双行 + 好/坏 占位灰字
 * - step 1: 好 OKR 三标签从下错峰弹起
 * - step 2: 坏 OKR 三标签砸下 + 划掉感
 * - step 3: 好坏案例对照双栏（提升销售 vs Q3 华东销售额破千万）
 * - step 4: 实操 4 步流程横向推进
 */
export default function GoodBad({ step }: ChapterStepProps) {
  // step 0 — 反问
  if (step === 0) {
    return (
      <div className="gb-scene gb-scene-0" key={step}>
        <div className="gb-kicker">
          <span className="gb-kicker-line" />
          <span className="gb-kicker-text">01 / 05</span>
        </div>
        <h1 className="gb-hero">
          <span className="gb-hero-line gb-hero-line-1">好 OKR 长啥样？</span>
          <span className="gb-hero-line gb-hero-line-2">坏 OKR 又长啥样？</span>
        </h1>
      </div>
    );
  }

  // step 1 — 好 OKR 三标签
  if (step === 1) {
    return (
      <div className="gb-scene gb-scene-1" key={step}>
        <div className="gb-kicker">
          <span className="gb-kicker-line" />
          <span className="gb-kicker-text">02 / 05</span>
        </div>
        <div className="gb-head">
          <span className="gb-head-mark gb-head-good">✓</span>
          <span className="gb-head-title">好的 OKR</span>
        </div>
        <div className="gb-tags gb-tags-good">
          {GOOD_TAGS.map((t, i) => (
            <div
              key={t}
              className={`gb-tag gb-tag-good gb-tag-${i}`}
            >
              <span className="gb-tag-num">0{i + 1}</span>
              <span className="gb-tag-text">{t}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // step 2 — 坏 OKR 三标签
  if (step === 2) {
    return (
      <div className="gb-scene gb-scene-2" key={step}>
        <div className="gb-kicker">
          <span className="gb-kicker-line" />
          <span className="gb-kicker-text">03 / 05</span>
        </div>
        <div className="gb-head">
          <span className="gb-head-mark gb-head-bad">✕</span>
          <span className="gb-head-title">坏的 OKR</span>
        </div>
        <div className="gb-tags gb-tags-bad">
          {BAD_TAGS.map((t, i) => (
            <div
              key={t}
              className={`gb-tag gb-tag-bad gb-tag-${i}`}
            >
              <span className="gb-tag-num">0{i + 1}</span>
              <span className="gb-tag-text">{t}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // step 3 — 好坏案例对照
  if (step === 3) {
    return (
      <div className="gb-scene gb-scene-3" key={step}>
        <div className="gb-kicker">
          <span className="gb-kicker-line" />
          <span className="gb-kicker-text">04 / 05</span>
        </div>
        <div className="gb-case-duo">
          <div className="gb-case-card gb-case-bad">
            <div className="gb-case-mark">✕</div>
            <div className="gb-case-label">坏</div>
            <div className="gb-case-text">提升销售</div>
            <div className="gb-case-strike" />
            <div className="gb-case-note">模糊 · 没数 · 套话</div>
          </div>
          <div className="gb-case-card gb-case-good">
            <div className="gb-case-mark">✓</div>
            <div className="gb-case-label">好</div>
            <div className="gb-case-text">Q3 华东销售额破千万</div>
            <div className="gb-case-note">有方向 · 有数 · 有挑战</div>
          </div>
        </div>
      </div>
    );
  }

  // step 4 — 实操 4 步流程
  return (
    <div className="gb-scene gb-scene-4" key={step}>
      <div className="gb-kicker">
        <span className="gb-kicker-line" />
        <span className="gb-kicker-text">05 / 05</span>
      </div>
      <div className="gb-flow-head">实操就四步</div>
      <div className="gb-flow">
        {FLOW_STEPS.map((s, i) => (
          <div key={s.num} className="gb-flow-item">
            <div className="gb-flow-num">{s.num}</div>
            <div className="gb-flow-text">{s.text}</div>
            {i < FLOW_STEPS.length - 1 && <div className="gb-flow-conn">→</div>}
          </div>
        ))}
      </div>
      <div className="gb-flow-sub">就这么干。</div>
    </div>
  );
}
