"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ProjectStatus = "planned" | "building" | "shipped";

interface ProgressState {
  doneResources: Record<string, boolean>;
  doneWeeks: Record<number, boolean>;
  doneCriteria: Record<string, boolean>;
  doneActions: Record<string, boolean>;
  projectStatus: Record<string, ProjectStatus>;
  toggleResource: (id: string) => void;
  toggleWeek: (n: number) => void;
  toggleCriterion: (key: string) => void;
  toggleAction: (id: string) => void;
  setProjectStatus: (id: string, status: ProjectStatus) => void;
  reset: () => void;
  importState: (json: string) => boolean;
}

const empty = {
  doneResources: {},
  doneWeeks: {},
  doneCriteria: {},
  doneActions: {},
  projectStatus: {},
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...empty,
      toggleResource: (id) =>
        set((s) => ({
          doneResources: { ...s.doneResources, [id]: !s.doneResources[id] },
        })),
      toggleWeek: (n) =>
        set((s) => ({ doneWeeks: { ...s.doneWeeks, [n]: !s.doneWeeks[n] } })),
      toggleCriterion: (key) =>
        set((s) => ({
          doneCriteria: { ...s.doneCriteria, [key]: !s.doneCriteria[key] },
        })),
      toggleAction: (id) =>
        set((s) => ({
          doneActions: { ...s.doneActions, [id]: !s.doneActions[id] },
        })),
      setProjectStatus: (id, status) =>
        set((s) => ({ projectStatus: { ...s.projectStatus, [id]: status } })),
      reset: () => set(empty),
      importState: (json) => {
        try {
          const data = JSON.parse(json) as Partial<ProgressState>;
          set({
            doneResources: data.doneResources ?? {},
            doneWeeks: data.doneWeeks ?? {},
            doneCriteria: data.doneCriteria ?? {},
            doneActions: data.doneActions ?? {},
            projectStatus: data.projectStatus ?? {},
          });
          return true;
        } catch {
          return false;
        }
      },
    }),
    { name: "ai-data-roadmap-v1" },
  ),
);

export const weekDoneCount = (w: Record<number, boolean>) =>
  Object.values(w).filter(Boolean).length;

export const resourceDoneCount = (r: Record<string, boolean>) =>
  Object.values(r).filter(Boolean).length;
