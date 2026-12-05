"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  FolderGit2,
  Flag,
} from "lucide-react";
import {
  PHASES,
  WEEKS,
  weekDates,
  phaseOf,
  type Week,
} from "@/lib/plan-data";
import { usePlanStart, useProgress } from "@/lib/store";
import { PHASE_STYLE, ResourceLine } from "@/components/shared";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const ALL = "ALL";

function WeekCard({
  week,
  highlighted,
  onOpenProject,
}: {
  week: Week;
  highlighted: boolean;
  onOpenProject: (id: string) => void;
}) {
  const done = useProgress((s) => s.doneWeeks[week.n]);
  const toggleWeek = useProgress((s) => s.toggleWeek);
  const start = usePlanStart();
  const phase = PHASES.find((p) => p.id === week.phase)!;
  const style = PHASE_STYLE[week.phase];
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (highlighted && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlighted]);

  const theoryPct = Math.round((week.theory / (week.theory + week.practice)) * 100);

  return (
    <div ref={ref} id={`week-${week.n}`} className="scroll-mt-24">
      <Card
        className={cn(
          "transition-all",
          highlighted && "ring-2 ring-emerald-500/60",
          done && "border-emerald-500/40 bg-emerald-500/[0.03]",
        )}
      >
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                style.chip,
              )}
            >
              {week.phase} · {phase.short}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              W{String(week.n).padStart(2, "0")}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays className="h-3 w-3" /> {weekDates(start, week.n)}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" /> {week.theory + week.practice} h
              <span className="ml-1 rounded bg-muted px-1.5 py-0.5 text-[10px]">
                {theoryPct}% theory
              </span>
            </span>
            {week.project ? (
              <button
                onClick={() => onOpenProject(week.project!)}
                className="ml-auto inline-flex items-center gap-1 rounded-full border border-teal-500/40 bg-teal-500/10 px-2.5 py-0.5 text-xs font-medium text-teal-700 transition-colors hover:bg-teal-500/20 dark:text-teal-300"
              >
                <FolderGit2 className="h-3 w-3" /> Project build week
              </button>
            ) : null}
            {week.milestone ? (
              <span
                className={cn(
                  "ml-auto inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
                  done
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
                )}
              >
                <Flag className="h-3 w-3" /> {week.milestone}
              </span>
            ) : null}
          </div>

          <h3 className="mt-3 text-lg font-semibold leading-snug">{week.title}</h3>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {week.topics.map((t) => (
              <span
                key={t}
                className="rounded-md border border-muted bg-muted px-2 py-0.5 text-xs text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-4 border-t pt-2">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Study resources — {week.resources.length}
            </p>
            <div className="mt-1">
              {week.resources.map((r) => (
                <ResourceLine key={r.id} resource={r} />
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t pt-4">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
              <Checkbox
                checked={!!done}
                onCheckedChange={() => toggleWeek(week.n)}
                aria-label={`Mark week ${week.n} complete`}
              />
              Week complete
            </label>
            <a
              href="#top"
              className="text-xs text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Back to top <ArrowRight className="ml-0.5 inline h-3 w-3" />
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function Roadmap({
  phaseFilter,
  setPhaseFilter,
  highlightWeek,
  onOpenProject,
}: {
  phaseFilter: string;
  setPhaseFilter: (v: string) => void;
  highlightWeek: number | null;
  onOpenProject: (id: string) => void;
}) {
  const doneWeeks = useProgress((s) => s.doneWeeks);
  const [hideDone, setHideDone] = useState(false);

  const weeks = useMemo(() => {
    let list = WEEKS;
    if (phaseFilter !== ALL) {
      list = list.filter((w) => phaseOf(w.n).id === phaseFilter);
    }
    if (hideDone) list = list.filter((w) => !doneWeeks[w.n]);
    return list;
  }, [phaseFilter, hideDone, doneWeeks]);

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setPhaseFilter(ALL)}
          className={cn(
            "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
            phaseFilter === ALL
              ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-border text-muted-foreground hover:bg-muted",
          )}
        >
          All 32 weeks
        </button>
        {PHASES.map((p) => {
          const style = PHASE_STYLE[p.id];
          const active = phaseFilter === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setPhaseFilter(active ? ALL : p.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                active ? style.chip : "border-border text-muted-foreground hover:bg-muted",
              )}
              title={p.goal}
            >
              {p.id} · {p.short}
            </button>
          );
        })}
        <label className="ml-auto flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
          <Checkbox checked={hideDone} onCheckedChange={(v) => setHideDone(!!v)} />
          Hide completed
        </label>
      </div>

      {/* Phase summary when filtered */}
      {phaseFilter !== ALL ? (
        <Card>
          <CardContent className="p-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">
                {PHASES.find((p) => p.id === phaseFilter)?.name}
              </span>{" "}
              — {PHASES.find((p) => p.id === phaseFilter)?.goal}
            </p>
          </CardContent>
        </Card>
      ) : null}

      <div className="space-y-5">
        {weeks.map((w) => (
          <WeekCard
            key={w.n}
            week={w}
            highlighted={highlightWeek === w.n}
            onOpenProject={onOpenProject}
          />
        ))}
        {weeks.length === 0 ? (
          <Card>
            <CardContent className="p-10 text-center text-sm text-muted-foreground">
              Nothing here — everything in this phase is completed.
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
