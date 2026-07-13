import type { Chapter } from "./types";
import Coldopen, { narrations as coldopenN } from "../chapters/01-coldopen/Coldopen";
import OkrWhat, { narrations as okrWhatN } from "../chapters/02-okr-what/OkrWhat";
import ThreeRoles, { narrations as threeRolesN } from "../chapters/03-three-roles/ThreeRoles";
import VsKpi, { narrations as vsKpiN } from "../chapters/04-vs-kpi/VsKpi";
import GoodBad, { narrations as goodBadN } from "../chapters/05-good-bad/GoodBad";

/**
 * 章节注册表。
 * startStep 自动累加，顺序即章节顺序。
 * 改动此文件后 bump useStepper.ts 的 STORAGE_KEY。
 *
 * 当前：5 章全部实现。
 */
function buildChapters(): Chapter[] {
  const defs: Array<Omit<Chapter, "startStep">> = [
    { id: "coldopen",    title: "都在做事，但做得好怎么说？", stepCount: coldopenN.length,    component: Coldopen },
    { id: "okr-what",    title: "OKR 是什么：O + KR",          stepCount: okrWhatN.length,    component: OkrWhat },
    { id: "three-roles", title: "聚焦 / 对齐 / 可追踪",        stepCount: threeRolesN.length, component: ThreeRoles },
    { id: "vs-kpi",      title: "OKR vs KPI",                  stepCount: vsKpiN.length,      component: VsKpi },
    { id: "good-bad",    title: "好坏 OKR & 实操流程",         stepCount: goodBadN.length,    component: GoodBad },
  ];
  let acc = 0;
  return defs.map((d) => {
    const ch: Chapter = { ...d, startStep: acc };
    acc += d.stepCount;
    return ch;
  });
}

export const chapters: Chapter[] = buildChapters();

export const totalSteps: number = chapters.reduce(
  (sum, ch) => sum + ch.stepCount,
  0
);

export function findChapterByStep(step: number): Chapter {
  for (const ch of chapters) {
    if (step >= ch.startStep && step < ch.startStep + ch.stepCount) {
      return ch;
    }
  }
  return chapters[chapters.length - 1];
}
