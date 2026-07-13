import type { ChapterStepProps } from "../../registry/types";
import { narrations } from "./narrations";
import "./ThreeRoles.css";

export { narrations };

/** 待办清单里塞满的任务（step 0/1 用）—— 摘自真实 OKR 工作场景 */
const TODO_ITEMS = [
  "洞察时刻链路", "改 bug", "回消息", "多端云函数适配", "查资料",
  "整理文档", "iOS 页面复刻", "做流程图", "上架资料证书", "配置证书",
  "审 PR", "开会", "写周报", "调样式", "测一遍",
];

/** step 1 聚焦后高亮的 4 件关键 OKR 方向（索引） */
const FOCUS_INDICES = [0, 3, 6, 8];

/** step 3 对齐——三个人的 OKR */
const ALIGN_PEOPLE = [
  { role: "产品", o: "提升转化" },
  { role: "研发", o: "上线新功能" },
  { role: "运营", o: "拉新 5 万" },
];
const TEAM_GOAL = "Q3 增长 30%";

/** step 3 可追踪——研发三档进度 */
const TRACK_ITEMS = [
  { label: "系统稳定",   value: 92, status: "green" },
  { label: "交付效率",   value: 68, status: "yellow" },
  { label: "代码质量",   value: 24, status: "red" },
];

/**
 * three-roles · OKR 三大作用：聚焦 / 对齐 / 可追踪
 * ─────────────────────────────────────────
 * warm-keynote 主题。
 *
 * 视觉演示（每步主导动作不同）：
 * - step 0: 反问 hero + 待办清单塞满（15 项涌入）
 * - step 1: 聚焦——一堆任务灰化，4 件关键高亮，划掉其它
 * - step 2: 对齐——三个人 OKR 卡片连线到团队大目标
 * - step 3: 可追踪——红黄绿三档进度条 + 数字
 * - step 4: 三大支柱收束——聚焦 / 对齐 / 可追踪 三柱并立
 */
export default function ThreeRoles({ step }: ChapterStepProps) {
  // step 0 — 反问 + 待办清单塞满
  if (step === 0) {
    return (
      <div className="tr-scene tr-scene-0" key={step}>
        <div className="tr-kicker">
          <span className="tr-kicker-line" />
          <span className="tr-kicker-text">01 / 05</span>
        </div>
        <h1 className="tr-hero">
          <span className="tr-hero-q">为啥不用</span>
          <span className="tr-hero-em">待办清单？</span>
        </h1>
        <div className="tr-todo-flood">
          {TODO_ITEMS.map((t, i) => (
            <span
              key={t}
              className="tr-todo-chip"
              style={{ animationDelay: `${200 + i * 60}ms` }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="tr-sub">啥都往里塞。</div>
      </div>
    );
  }

  // step 1 — 聚焦：挑 3-5 件关键，其它灰化划掉
  if (step === 1) {
    return (
      <div className="tr-scene tr-scene-1" key={step}>
        <div className="tr-kicker">
          <span className="tr-kicker-line" />
          <span className="tr-kicker-text">02 / 05</span>
        </div>
        <div className="tr-role-head">
          <span className="tr-role-num">01</span>
          <span className="tr-role-name">聚焦</span>
        </div>
        <div className="tr-focus-grid">
          {TODO_ITEMS.slice(0, 10).map((t, i) => {
            const isFocus = FOCUS_INDICES.includes(i);
            return (
              <div
                key={t}
                className={`tr-focus-item ${isFocus ? "is-focus" : "is-dim"}`}
              >
                <span className="tr-focus-text">{t}</span>
                {!isFocus && <span className="tr-focus-cross" />}
              </div>
            );
          })}
        </div>
        <div className="tr-sub">
          挑 <span className="tr-em-num">3~5</span> 件关键的。其它砍掉。
        </div>
      </div>
    );
  }

  // step 2 — 对齐：三人 OKR 连线到团队目标
  if (step === 2) {
    return (
      <div className="tr-scene tr-scene-2" key={step}>
        <div className="tr-kicker">
          <span className="tr-kicker-line" />
          <span className="tr-kicker-text">03 / 05</span>
        </div>
        <div className="tr-role-head">
          <span className="tr-role-num">02</span>
          <span className="tr-role-name">对齐</span>
        </div>
        <div className="tr-align-canvas">
          <div className="tr-align-people">
            {ALIGN_PEOPLE.map((p, i) => (
              <div
                key={p.role}
                className="tr-align-card"
                style={{ animationDelay: `${200 + i * 200}ms` }}
              >
                <div className="tr-align-role">{p.role}</div>
                <div className="tr-align-o">{p.o}</div>
              </div>
            ))}
          </div>
          {/* SVG 连线 */}
          <svg className="tr-align-lines" viewBox="0 0 600 200" preserveAspectRatio="none">
            {[0, 1, 2].map((i) => (
              <line
                key={i}
                x1={100 + i * 200}
                y1={50}
                x2={300}
                y2={180}
                className="tr-align-line"
                style={{ animationDelay: `${800 + i * 150}ms` }}
              />
            ))}
          </svg>
          <div className="tr-align-team">
            <div className="tr-align-team-label">团队大目标</div>
            <div className="tr-align-team-o">{TEAM_GOAL}</div>
          </div>
        </div>
        <div className="tr-sub">大家 OKR 互相看，追溯到团队方向。</div>
      </div>
    );
  }

  // step 3 — 可追踪：红黄绿进度条
  if (step === 3) {
    return (
      <div className="tr-scene tr-scene-3" key={step}>
        <div className="tr-kicker">
          <span className="tr-kicker-line" />
          <span className="tr-kicker-text">04 / 05</span>
        </div>
        <div className="tr-role-head">
          <span className="tr-role-num">03</span>
          <span className="tr-role-name">可追踪</span>
        </div>
        <div className="tr-track-list">
          {TRACK_ITEMS.map((it, i) => (
            <div
              key={it.label}
              className={`tr-track-row tr-track-${it.status}`}
              style={{ animationDelay: `${200 + i * 200}ms` }}
            >
              <div className="tr-track-label">{it.label}</div>
              <div className="tr-track-bar">
                <span
                  className="tr-track-fill"
                  style={{ width: `${it.value}%` }}
                />
              </div>
              <div className="tr-track-val">{it.value}%</div>
              <div className={`tr-track-dot tr-track-dot-${it.status}`} />
            </div>
          ))}
        </div>
        <div className="tr-sub">每周看一眼，红黄绿一目了然。</div>
      </div>
    );
  }

  // step 4 — 三大支柱收束
  return (
    <div className="tr-scene tr-scene-4" key={step}>
      <div className="tr-kicker">
        <span className="tr-kicker-line" />
        <span className="tr-kicker-text">05 / 05</span>
      </div>
      <div className="tr-pillars">
        {["聚焦", "对齐", "可追踪"].map((name, i) => (
          <div
            key={name}
            className="tr-pillar"
            style={{ animationDelay: `${200 + i * 250}ms` }}
          >
            <div className="tr-pillar-num">0{i + 1}</div>
            <div className="tr-pillar-name">{name}</div>
          </div>
        ))}
      </div>
      <div className="tr-pillars-equal">三个一起</div>
      <div className="tr-pillars-result">才叫 OKR</div>
    </div>
  );
}
