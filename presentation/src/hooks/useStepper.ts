import { useCallback, useEffect, useMemo, useState } from "react";

/**
 * 全局 step 计数器 —— 章节是 step 的纯函数。
 * 点击空白处或按 → 推进，← 后退。
 * 持久化到 localStorage；改 chapters.ts 后 bump STORAGE_KEY 避免游标越界。
 */

const STORAGE_KEY = "okr-video-stepper-v5";

export function useStepper(totalSteps: number) {
  const [step, setStep] = useState(0);

  // 恢复
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const n = Number.parseInt(raw, 10);
        if (!Number.isNaN(n) && n >= 0 && n < totalSteps) {
          setStep(n);
        }
      }
    } catch {
      /* ignore */
    }
  }, [totalSteps]);

  // 持久化 + 边界保护
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(step));
    } catch {
      /* ignore */
    }
  }, [step]);

  const next = useCallback(() => {
    setStep((s) => Math.min(s + 1, totalSteps - 1));
  }, [totalSteps]);

  const prev = useCallback(() => {
    setStep((s) => Math.max(s - 1, 0));
  }, []);

  const goTo = useCallback(
    (n: number) => {
      setStep(Math.max(0, Math.min(n, totalSteps - 1)));
    },
    [totalSteps]
  );

  // 键盘
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return useMemo(() => ({ step, next, prev, goTo, total: totalSteps }), [
    step,
    next,
    prev,
    goTo,
    totalSteps,
  ]);
}
