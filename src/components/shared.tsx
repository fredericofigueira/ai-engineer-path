"use client";

import {
  BookOpen,
  Code2,
  FileText,
  GraduationCap,
  Library,
  ListChecks,
  Mic,
  Youtube,
  Wrench,
  ScrollText,
  ExternalLink,
} from "lucide-react";
import type { Kind, PhaseId } from "@/lib/plan-data";
import type { Cost } from "@/lib/plan-data";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { useProgress } from "@/lib/store";

export const PHASE_STYLE: Record<
  PhaseId,
  { chip: string; bar: string; text: string; dot: string }
> = {
  P0: {
    chip: "bg-zinc-500/10 text-zinc-700 dark:text-zinc-300 border-zinc-500/30",
    bar: "bg-zinc-400 dark:bg-zinc-500",
    text: "text-zinc-600 dark:text-zinc-400",
    dot: "bg-zinc-400",
  },
  P1: {
    chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    bar: "bg-emerald-500",
    text: "text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
  P2: {
    chip: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
    bar: "bg-amber-500",
    text: "text-amber-700 dark:text-amber-300",
    dot: "bg-amber-500",
  },
  P3: {
    chip: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30",
    bar: "bg-violet-500",
    text: "text-violet-700 dark:text-violet-300",
    dot: "bg-violet-500",
  },
  P4: {
    chip: "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/30",
    bar: "bg-teal-500",
    text: "text-teal-700 dark:text-teal-300",
    dot: "bg-teal-500",
  },
  P5: {
    chip: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30",
    bar: "bg-rose-500",
    text: "text-rose-700 dark:text-rose-300",
    dot: "bg-rose-500",
  },
};

export const KIND_META: Record<
  Kind,
  { icon: typeof BookOpen; label: string; color: string }
> = {
  video: { icon: Youtube, label: "Video", color: "text-rose-500" },
  course: { icon: GraduationCap, label: "Course", color: "text-emerald-600 dark:text-emerald-400" },
  book: { icon: BookOpen, label: "Book", color: "text-amber-600 dark:text-amber-400" },
  post: { icon: FileText, label: "Post", color: "text-violet-600 dark:text-violet-400" },
  docs: { icon: Library, label: "Docs", color: "text-teal-600 dark:text-teal-400" },
  repo: { icon: Code2, label: "Repo", color: "text-zinc-600 dark:text-zinc-300" },
  tool: { icon: Wrench, label: "Tool", color: "text-orange-600 dark:text-orange-400" },
  practice: { icon: ListChecks, label: "Practice", color: "text-cyan-700 dark:text-cyan-300" },
  podcast: { icon: Mic, label: "Podcast", color: "text-pink-600 dark:text-pink-400" },
  paper: { icon: ScrollText, label: "Paper", color: "text-sky-600 dark:text-sky-400" },
};

export function CostBadge({ cost }: { cost: Cost }) {
  const cls =
    cost === "free"
      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
      : cost === "paid"
        ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30"
        : "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/30";
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide",
        cls,
      )}
    >
      {cost}
    </span>
  );
}

export function ProgressRing({
  value,
  size = 84,
  stroke = 8,
  label,
  sub,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  sub?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="stroke-zinc-300 dark:stroke-zinc-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (pct / 100) * c}
          className="stroke-emerald-500 transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold leading-none">{label ?? `${pct}%`}</span>
        {sub ? (
          <span className="mt-0.5 text-[10px] text-muted-foreground">{sub}</span>
        ) : null}
      </div>
    </div>
  );
}

export function ResourceLine({
  resource,
  showPhaseTag,
}: {
  resource: import("@/lib/plan-data").Resource;
  showPhaseTag?: string;
}) {
  const done = useProgress((s) => s.doneResources[resource.id]);
  const toggle = useProgress((s) => s.toggleResource);
  const meta = KIND_META[resource.kind];
  const Icon = meta.icon;
  return (
    <div
      className={cn(
        "group flex items-start gap-3 rounded-lg border border-transparent px-2 py-2 transition-colors hover:bg-muted/60",
        done && "opacity-60",
      )}
    >
      <Checkbox
        checked={!!done}
        onCheckedChange={() => toggle(resource.id)}
        aria-label={`Mark ${resource.title} as done`}
        className="mt-1"
      />
      <Icon className={cn("mt-1 h-4 w-4 shrink-0", meta.color)} aria-hidden />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          {resource.url ? (
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "text-sm font-medium leading-snug hover:underline",
                done && "line-through decoration-1",
              )}
            >
              {resource.title}
              <ExternalLink className="ml-1 inline h-3 w-3 align-super opacity-50" />
            </a>
          ) : (
            <span className="text-sm font-medium">{resource.title}</span>
          )}
          <CostBadge cost={resource.cost} />
          {showPhaseTag ? (
            <span className="rounded-full border border-muted bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
              {showPhaseTag}
            </span>
          ) : null}
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{resource.source}</p>
        {resource.note ? (
          <p className="mt-1 text-xs italic leading-relaxed text-muted-foreground">
            {resource.note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
