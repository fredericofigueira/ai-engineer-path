"use client";

import { useMemo } from "react";
import { z } from "zod";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_START_DATE, isIsoDate, parseStartDate } from "@/lib/plan-data";

export type ProjectStatus = "planned" | "building" | "shipped";

/**
 * Shape of saved progress. Bump PROGRESS_VERSION and extend `migrate` below
 * whenever this changes, so existing browsers and exported backups keep working.
 */
const PROGRESS_VERSION = 2; // v2: added startDate

const flags = z.record(z.string(), z.boolean());

const progressSchema = z.object({
  doneResources: flags.default({}),
  doneWeeks: flags.default({}),
  doneCriteria: flags.default({}),
  doneActions: flags.default({}),
  projectStatus: z
    .record(z.string(), z.enum(["planned", "building", "shipped"]))
    .default({}),
  startDate: z
    .string()
    .refine(isIsoDate, "expected a date written as YYYY-MM-DD")
    .default(DEFAULT_START_DATE),
});

type ProgressData = z.infer<typeof progressSchema>;

export type ImportResult = { ok: true } | { ok: false; error: string };

interface ProgressState extends ProgressData {
  toggleResource: (id: string) => void;
  toggleWeek: (n: number) => void;
  toggleCriterion: (key: string) => void;
  toggleAction: (id: string) => void;
  setProjectStatus: (id: string, status: ProjectStatus) => void;
  setStartDate: (iso: string) => void;
  reset: () => void;
  importState: (json: string) => ImportResult;
}

const empty = (): ProgressData => ({
  doneResources: {},
  doneWeeks: {},
  doneCriteria: {},
  doneActions: {},
  projectStatus: {},
  startDate: DEFAULT_START_DATE,
});

/** Parse a backup. Accepts the current `{ version, progress }` format and the
 *  original unversioned export (the progress fields at the top level). */
function parseBackup(json: string): ImportResult & { data?: Partial<ProgressData> } {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return { ok: false, error: "That isn't valid JSON." };
  }
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Expected a JSON object exported from this app." };
  }
  const obj = raw as Record<string, unknown>;
  if (typeof obj.version === "number" && obj.version > PROGRESS_VERSION) {
    return {
      ok: false,
      error: `This backup is from a newer version of the app (v${obj.version}).`,
    };
  }
  const body = "progress" in obj ? obj.progress : obj;
  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return {
      ok: false,
      error: `Unexpected data at "${issue.path.join(".") || "root"}": ${issue.message}`,
    };
  }
  const keys = Object.keys(body as object);
  const known = Object.keys(empty());
  if (!keys.some((k) => known.includes(k))) {
    return { ok: false, error: "No progress fields found in this file." };
  }
  // Backups made before the start date was configurable don't carry one:
  // keep whatever start date is currently set instead of resetting it.
  const { startDate: _ignored, ...rest } = parsed.data;
  return { ok: true, data: keys.includes("startDate") ? parsed.data : rest };
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ...empty(),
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
      setStartDate: (iso) => {
        if (isIsoDate(iso)) set({ startDate: iso });
      },
      // Clears ticks only; the chosen start date is a setting, not progress.
      reset: () => set((s) => ({ ...empty(), startDate: s.startDate })),
      importState: (json) => {
        const result = parseBackup(json);
        if (!result.ok) return result;
        set(result.data!);
        return { ok: true };
      },
    }),
    {
      name: "ai-data-roadmap-v1",
      version: PROGRESS_VERSION,
      // v0 (before versioning) and v1 have the same shape minus startDate,
      // which the schema fills in with the default. Anything unreadable
      // falls back to empty rather than crashing the app.
      migrate: (persisted) => {
        const parsed = progressSchema.safeParse(persisted);
        return parsed.success ? parsed.data : empty();
      },
      partialize: (s): ProgressData => ({
        doneResources: s.doneResources,
        doneWeeks: s.doneWeeks,
        doneCriteria: s.doneCriteria,
        doneActions: s.doneActions,
        projectStatus: s.projectStatus,
        startDate: s.startDate,
      }),
    },
  ),
);

/** Snapshot for the "Export progress" backup file. */
export const exportProgress = () => {
  const s = useProgress.getState();
  return {
    app: "ai-engineer-path",
    version: PROGRESS_VERSION,
    exportedAt: new Date().toISOString(),
    progress: {
      doneResources: s.doneResources,
      doneWeeks: s.doneWeeks,
      doneCriteria: s.doneCriteria,
      doneActions: s.doneActions,
      projectStatus: s.projectStatus,
      startDate: s.startDate,
    },
  };
};

/** The user's chosen plan start, as a local-midnight Date. */
export const usePlanStart = () => {
  const iso = useProgress((s) => s.startDate);
  return useMemo(() => parseStartDate(iso), [iso]);
};

export const weekDoneCount = (w: Record<number, boolean>) =>
  Object.values(w).filter(Boolean).length;

export const resourceDoneCount = (r: Record<string, boolean>) =>
  Object.values(r).filter(Boolean).length;
