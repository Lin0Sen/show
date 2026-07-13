import { useEffect, useLayoutEffect, useState } from "react";

/**
 * 把 1920×1080 的固定舞台用 transform scale 缩到当前视口，外围 letterbox。
 * 没有响应式断点 —— 视频是固定 16:9。
 */
export function useStageScale() {
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setScale(Math.min(w / 1920, h / 1080));
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--stage-scale", String(scale));
  }, [scale]);

  return scale;
}
