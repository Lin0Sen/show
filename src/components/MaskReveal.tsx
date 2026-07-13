import type { ReactNode } from "react";

interface MaskRevealProps {
  show: boolean;
  children: ReactNode;
  delay?: number;
  duration?: number;
}

/**
 * Mask reveal 原语：从 mask clip-path 揭示内容。
 * 默认从下到上揭示。show=true 时跑一次入场，false 不渲染。
 */
export function MaskReveal({
  show,
  children,
  delay = 0,
  duration = 800,
}: MaskRevealProps) {
  if (!show) return null;
  return (
    <span
      className="mask-reveal"
      style={{
        animation: `mask-reveal-up ${duration}ms var(--ease-quart) ${delay}ms backwards`,
      }}
    >
      {children}
    </span>
  );
}

export default MaskReveal;
