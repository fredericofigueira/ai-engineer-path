"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Download,
  Flag,
  Import,
  Target,
  Trash2,
  Zap,
} from "lucide-react";
import {
  PHASES,
  PLAN_WEEKS,
  TOTAL_HOURS,

  WEEKS,
  currentWeek,
  daysUntilStart,
  fmtLong,
  fmtShort,
  planEnd,
  planStatus,
  weekDates,
  type Week,
} from "@/lib/plan-data";
import { ALL_RESOURCES } from "@/lib/guide-data";
import { exportProgress, usePlanStart, useProgress } from "@/lib/store";
import { toast } from "@/hooks/use-toast";
import { PHASE_STYLE, ProgressRing, ResourceLine } from "@/components/shared";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const FIRST_WEEK_ACTIONS = [
  "Install uv + create the `ai-data` workspace repo",
  "GitHub profile README with your transition goal",
  "Skim Python for Data Analysis ch. 1–3",
  "Set 3 calendar blocks/week (recurring) for study",
  "Start a learning journal (one line per study day)",
];

const MILESTONE_WEEKS = WEEKS.filter((w) => w.milestone);

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xl font-bold tracking-tight sm:text-2xl">{value}</span>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

function useFreeShare() {
  return useMemo(() => {
    const all = ALL_RESOURCES;
    const free = all.filter((r) => r.cost === "free").length;
    return Math.round((free / all.length) * 100);
  }, []);
}

function StartDatePicker() {
  const startDate = useProgress((s) => s.startDate);
  const setStartDate = useProgress((s) => s.setStartDate);
  return (
    <label className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 py-0.5 pl-2.5 pr-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
      <CalendarDays className="h-3.5 w-3.5" aria-hidden />
      Start
      <input
        type="date"
        value={startDate}
        onChange={(e) => {
          // Clearing the field gives "": keep the current date rather than break.
          if (e.target.value) setStartDate(e.target.value);
        }}
        aria-label="Plan start date"
        title="Pick the day your week 1 begins — every date in the plan follows it"
        className="cursor-pointer rounded-md bg-transparent px-1 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 dark:[color-scheme:dark]"
      />
    </label>
  );
}

function WeekMini({ week, onOpen }: { week: Week; onOpen: (n: number) => void }) {
  const start = usePlanStart();
  const phase = PHASES.find((p) => p.id === week.phase)!;
  const style = PHASE_STYLE[week.phase];
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-semibold", style.chip)}>
          {phase.id} · {phase.short}
        </span>
        <span className="text-xs text-muted-foreground">
          Week {week.n} · {weekDates(start, week.n)}
        </span>
        <span className="text-xs text-muted-foreground">
          {week.theory + week.practice} h planned
        </span>
      </div>
      <h4 className="mt-2 text-base font-semibold">{week.title}</h4>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {week.topics.slice(0, 3).map((t) => (
          <span
            key={t}
            className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-3 space-y-0.5">
        {week.resources.slice(0, 3).map((r) => (
          <ResourceLine key={r.id} resource={r} />
        ))}
      </div>
      <Button size="sm" variant="outline" className="mt-2" onClick={() => onOpen(week.n)}>
        Open full week
      </Button>
    </div>
  );
}

export function Dashboard({
  today,
  onOpenWeek,
}: {
  today: Date | null;
  onOpenWeek: (n: number) => void;
}) {
  const doneWeeks = useProgress((s) => s.doneWeeks);
  const doneActions = useProgress((s) => s.doneActions);
  const toggleAction = useProgress((s) => s.toggleAction);
  const toggleWeek = useProgress((s) => s.toggleWeek);
  const reset = useProgress((s) => s.reset);
  const importState = useProgress((s) => s.importState);
  const freeShare = useFreeShare();
  const start = usePlanStart();

  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");

  const weeksDone = Object.values(doneWeeks).filter(Boolean).length;
  const pct = Math.round((weeksDone / WEEKS.length) * 100);

  const status = today ? planStatus(start, today) : "before";
  const daysToStart = daysUntilStart(start, today ?? new Date());
  const focusWeek = today ? WEEKS[currentWeek(start, today) - 1] : WEEKS[0];

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(exportProgress(), null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-data-roadmap-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Hero */}
      <Card className="overflow-hidden">
        <CardContent className="grid gap-6 p-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <StartDatePicker />
              <span className="text-xs text-muted-foreground">
                → ends {fmtLong(planEnd(start))}
              </span>
              <span className="rounded-full border border-muted bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                {status === "before"
                  ? daysToStart === 1
                    ? "starts tomorrow"
                    : `starts in ${daysToStart} days`
                  : status === "running"
                    ? `week ${focusWeek.n} of ${PLAN_WEEKS} in progress`
                    : "plan finished"}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              AI Engineer × Data Engineer — 32-week hybrid track
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Built for a 12-year developer moving from JS/Java/SQL into AI + data
              engineering. Six phases, six portfolio projects, every resource hand-picked
              and verified — free-first ({freeShare}% of the library is free).
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Stat value={`${TOTAL_HOURS} h`} label="planned hours" />
              <Stat value="32" label="weeks" />
              <Stat value="6" label="portfolio projects" />
              <Stat value={`${ALL_RESOURCES.length}`} label="curated resources" />
            </div>
          </div>
          <div className="flex items-center justify-center gap-6 lg:flex-col">
            <ProgressRing value={pct} size={112} stroke={10} sub={`${weeksDone}/32 weeks`} />
            <div className="text-center text-xs text-muted-foreground lg:text-left">
              <p className="font-medium text-foreground">
                {weeksDone === 0 ? "Not started yet" : `${weeksDone} week${weeksDone > 1 ? "s" : ""} completed`}
              </p>
              <p>Progress saves automatically in this browser.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Phase progress */}
        <Card>
          <CardContent className="p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              <Target className="h-4 w-4" /> Phase progress
            </h3>
            <div className="mt-4 space-y-4">
              {PHASES.map((p) => {
                const [a, b] = p.weeks;
                const done = Array.from({ length: b - a + 1 }, (_, i) => a + i).filter(
                  (n) => doneWeeks[n],
                ).length;
                const pctP = Math.round((done / (b - a + 1)) * 100);
                const style = PHASE_STYLE[p.id];
                return (
                  <button
                    key={p.id}
                    className="w-full text-left"
                    onClick={() => onOpenWeek(a)}
                    aria-label={`Open ${p.name}`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium">
                        <span className={cn("mr-2 font-mono text-xs", style.text)}>{p.id}</span>
                        {p.name}
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        W{a}–{b} · {done}/{b - a + 1}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className={cn("h-full rounded-full transition-all duration-500", style.bar)}
                        style={{ width: `${pctP}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Click any phase (or milestone) to jump straight to its weeks in the Roadmap.
            </p>
          </CardContent>
        </Card>

        {/* Milestones */}
        <Card>
          <CardContent className="p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              <Flag className="h-4 w-4" /> Milestones
            </h3>
            <ul className="mt-4 space-y-2.5">
              {MILESTONE_WEEKS.map((w) => {
                const done = doneWeeks[w.n];
                return (
                  <li key={w.n}>
                    <button
                      className="flex w-full items-start gap-3 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-muted/60"
                      onClick={() => onOpenWeek(w.n)}
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50" />
                      )}
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block text-sm font-medium",
                            done && "text-muted-foreground line-through",
                          )}
                        >
                          {w.milestone}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          Week {w.n} · {weekDates(start, w.n)}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        {/* Focus week */}
        <Card>
          <CardContent className="p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              <Zap className="h-4 w-4 text-emerald-500" /> Focus now
            </h3>
            <div className="mt-4">
              <WeekMini week={focusWeek} onOpen={onOpenWeek} />
            </div>
          </CardContent>
        </Card>

        {/* First week actions */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Week 0 — before {fmtShort(start)}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FIRST_WEEK_ACTIONS.map((a, i) => {
                const key = `fw-${i}`;
                const done = doneActions[key];
                return (
                  <li key={key}>
                    <button
                      className="flex w-full items-start gap-3 text-left"
                      onClick={() => toggleAction(key)}
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50" />
                      )}
                      <span
                        className={cn(
                          "text-sm leading-snug",
                          done && "text-muted-foreground line-through",
                        )}
                      >
                        {a}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Data controls */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-6">
          <p className="mr-auto text-xs text-muted-foreground">
            Progress is stored locally in your browser. Export a backup before
            switching devices — or to paste into your Excel tracker notes.
          </p>
          <Button size="sm" variant="outline" onClick={exportJson}>
            <Download className="mr-2 h-4 w-4" /> Export progress
          </Button>
          <Dialog open={importOpen} onOpenChange={setImportOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline">
                <Import className="mr-2 h-4 w-4" /> Import
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Import progress backup</DialogTitle>
              </DialogHeader>
              <Textarea
                rows={8}
                placeholder="Paste the exported JSON here…"
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
              />
              <Button
                onClick={() => {
                  const result = importState(importText);
                  if (result.ok) {
                    setImportOpen(false);
                    setImportText("");
                    toast({ title: "Progress imported" });
                  } else {
                    toast({
                      variant: "destructive",
                      title: "Import failed — nothing was changed",
                      description: result.error,
                    });
                  }
                }}
              >
                Import
              </Button>
            </DialogContent>
          </Dialog>
          <Separator orientation="vertical" className="hidden h-6 sm:block" />
          <Button
            size="sm"
            variant="ghost"
            className="text-destructive hover:text-destructive"
            onClick={() => {
              if (confirm("Reset all progress? This cannot be undone.")) reset();
            }}
          >
            <Trash2 className="mr-2 h-4 w-4" /> Reset
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
