import type { ComponentType } from "react";

export interface ChapterStepProps {
  /** 章节内 0-indexed step */
  step: number;
}

export interface Chapter {
  /** 与文件夹名、音频子目录名一致，小写连字符 */
  id: string;
  /** 给人看的中文标题 */
  title: string;
  /** 章节在全局 step 中的起始位置（0-indexed） */
  startStep: number;
  /** 该章 step 数 = narrations.ts 数组长度 */
  stepCount: number;
  /** React 组件 */
  component: ComponentType<ChapterStepProps>;
}
