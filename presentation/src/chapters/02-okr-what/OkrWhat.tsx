import type { ChapterStepProps } from "../../registry/types";
import { narrations } from "./narrations";
import "./OkrWhat.css";

export { narrations };

const O_TAGS = ["定性", "定方向", "令人兴奋"];

/**
 * okr-what · OKR 是什么：O + KR
 * ─────────────────────────────────────────
 * warm-keynote 主题。
 *
 * 视觉演示（每步主导动作不同）：
 * - step 0: O 巨字 + 三标签错峰下落
 * - step 1: 反差对照——左卡"提升销售"被 X 划掉 + 右卡"拿下华东第一"砸下
 * - step 2: KR 巨字 + "关键词 + 结果 + 数字" 三件套横向生长拼接
 * - step 3: 双案例卡 + 数字递增动画（90 / 100万）
 * - step 4: O + KR 两环合成 OKR
 */
export default function OkrWhat({ step }: ChapterStepProps) {
  // step 0 — O 是目标 + 三标签
  if (step === 0) {
    return (
      <div className="ow-scene ow-scene-0" key={step}>
        <div className="ow-kicker">
          <span className="ow-kicker-line" />
          <span className="ow-kicker-text">01 / 05</span>
        </div>
        <div className="ow-o-wrap">
          <div className="ow-o-letter">O</div>
          <div className="ow-o-meaning">
            <div className="ow-o-is">是 目标</div>
            <div className="ow-o-tags">
              {O_TAGS.map((t, i) => (
                <span key={t} className={`ow-o-tag ow-o-tag-${i}`}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // step 1 — 反差对照
  if (step === 1) {
    return (
      <div className="ow-scene ow-scene-1" key={step}>
        <div className="ow-kicker">
          <span className="ow-kicker-line" />
          <span className="ow-kicker-text">02 / 05</span>
        </div>
        <div className="ow-vs-row">
          <div className="ow-vs-card ow-vs-bad">
            <div className="ow-vs-mark">✕</div>
            <div className="ow-vs-label">不是</div>
            <div className="ow-vs-text">提升销售</div>
            <div className="ow-vs-strike" />
          </div>
          <div className="ow-vs-arrow">→</div>
          <div className="ow-vs-card ow-vs-good">
            <div className="ow-vs-mark">✓</div>
            <div className="ow-vs-label">而是</div>
            <div className="ow-vs-text">拿下华东第一</div>
          </div>
        </div>
        <div className="ow-vs-sub">方向要让人兴奋，不是套话</div>
      </div>
    );
  }

  // step 2 — KR + 关键词/结果/数字 三件套
  if (step === 2) {
    return (
      <div className="ow-scene ow-scene-2" key={step}>
        <div className="ow-kicker">
          <span className="ow-kicker-line" />
          <span className="ow-kicker-text">03 / 05</span>
        </div>
        <div className="ow-kr-hero">
          <span className="ow-kr-letter">KR</span>
          <span className="ow-kr-is">是 关键结果</span>
        </div>
        <div className="ow-kr-formula">
          <span className="ow-kr-part ow-kr-part-1">关键词</span>
          <span className="ow-kr-plus">+</span>
          <span className="ow-kr-part ow-kr-part-2">结果</span>
          <span className="ow-kr-plus">+</span>
          <span className="ow-kr-part ow-kr-part-3 ow-kr-part-num">数字</span>
        </div>
      </div>
    );
  }

  // step 3 — 双案例 + 数字递增
  if (step === 3) {
    return (
      <div className="ow-scene ow-scene-3" key={step}>
        <div className="ow-kicker">
          <span className="ow-kicker-line" />
          <span className="ow-kicker-text">04 / 05</span>
        </div>
        <div className="ow-case-row">
          <div className="ow-case-card">
            <div className="ow-case-label">客户满意度</div>
            <div className="ow-case-num">
              <span className="ow-case-num-val" data-target="90">90</span>
              <span className="ow-case-num-unit">分</span>
            </div>
            <div className="ow-case-bar">
              <span className="ow-case-bar-fill" style={{ width: "90%" }} />
            </div>
          </div>
          <div className="ow-case-card">
            <div className="ow-case-label">周活跃用户</div>
            <div className="ow-case-num">
              <span className="ow-case-num-val">100</span>
              <span className="ow-case-num-unit">万</span>
            </div>
            <div className="div-clue">破百万</div>
          </div>
        </div>
        <div className="ow-case-sub">数字就是刻度，能摸到</div>
      </div>
    );
  }

  // step 4 — O + KR 合成 OKR
  return (
    <div className="ow-scene ow-scene-4" key={step}>
      <div className="ow-kicker">
        <span className="ow-kicker-line" />
        <span className="ow-kicker-text">05 / 05</span>
      </div>
      <div className="ow-merge">
        <div className="ow-merge-side ow-merge-o">
          <div className="ow-merge-letter">O</div>
          <div className="ow-merge-role">给方向</div>
        </div>
        <div className="ow-merge-plus">+</div>
        <div className="ow-merge-side ow-merge-kr">
          <div className="ow-merge-letter">KR</div>
          <div className="ow-merge-role">给刻度</div>
        </div>
        <div className="ow-merge-equal">=</div>
        <div className="ow-merge-result">
          <span className="ow-merge-okr">OKR</span>
        </div>
      </div>
    </div>
  );
}
