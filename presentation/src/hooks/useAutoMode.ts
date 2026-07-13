import { useCallback, useEffect, useState } from "react";

/**
 * Auto 模式：音频结束自动推进 step。
 * 半自动（?audio=1）：音频跟 step 切，但手动推进。
 * 全自动（?auto=1）：按 SPACE 启动，整片自动播完。
 * 按 M 切换三种模式：off → audio → auto。
 */
export type PlayMode = "off" | "audio" | "auto";

export function useAutoMode(): [PlayMode, () => void] {
  const [mode, setMode] = useState<PlayMode>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("auto") === "1") return "auto";
    if (params.get("audio") === "1") return "audio";
    return "off";
  });

  const cycle = useCallback(() => {
    setMode((m) => (m === "off" ? "audio" : m === "audio" ? "auto" : "off"));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "m" || e.key === "M") cycle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cycle]);

  return [mode, cycle];
}
