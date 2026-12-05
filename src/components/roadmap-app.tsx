"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Sun, Route } from "lucide-react";
import { useTheme } from "next-themes";
import { Dashboard } from "@/components/dashboard";
import { Roadmap } from "@/components/roadmap";
import { GuideView } from "@/components/guide-view";
import { ProjectsView } from "@/components/projects-view";
import { ResourcesView } from "@/components/resources-view";
import { JobView } from "@/components/job-view";
import { ProgressRing } from "@/components/shared";
import { usePlanStart, useProgress } from "@/lib/store";
import {
  WEEKS,
  TOTAL_HOURS,
  PLAN_WEEKS,
  currentWeek,
  daysUntilStart,
  planRange,
  planStatus,
} from "@/lib/plan-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";

const subscribeNoop = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useHydrated();
  if (!mounted) {
    return <div className="h-9 w-9" aria-hidden />;
  }
  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}

export function RoadmapApp() {
  const [tab, setTab] = useState("dashboard");
  const [phaseFilter, setPhaseFilter] = useState("ALL");
  const [highlightWeek, setHighlightWeek] = useState<number | null>(null);
  const mounted = useHydrated();
  const now = mounted ? new Date() : null;
  const doneWeeks = useProgress((s) => s.doneWeeks);
  const start = usePlanStart();

  const openWeek = (n: number) => {
    setPhaseFilter("ALL");
    setHighlightWeek(n);
    setTab("roadmap");
  };

  const openProject = (id: string) => {
    setTab("projects");
    requestAnimationFrame(() => {
      const el = document.getElementById(`project-${id}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const weeksDone = Object.values(doneWeeks).filter(Boolean).length;
  const pct = Math.round((weeksDone / WEEKS.length) * 100);

  const status = now ? planStatus(start, now) : "before";
  const daysToStart = now ? daysUntilStart(start, now) : 0;
  const currentWk = now && status === "running" ? currentWeek(start, now) : null;

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mx-auto max-w-6xl space-y-6">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div id="top" className="flex min-h-screen flex-col bg-background text-foreground">
      <Tabs value={tab} onValueChange={setTab} className="contents">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10">
                <Route className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold tracking-tight">AI × Data Engineer Roadmap</p>
                <p className="text-[11px] text-muted-foreground">
                  32-week plan · learning guide · real-world resources
                </p>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <span className="hidden rounded-full border border-muted bg-muted px-3 py-1 text-xs text-muted-foreground sm:inline-block">
                {status === "running"
                  ? `Week ${currentWk} of ${PLAN_WEEKS}`
                  : status === "before"
                    ? daysToStart === 1
                      ? "Starts tomorrow"
                      : `Starts in ${daysToStart} days`
                    : "Program finished — keep shipping"}
              </span>
              <ProgressRing value={pct} size={40} stroke={5} label={`${pct}`} />
              <ThemeToggle />
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-4 pb-2 sm:px-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="dashboard" className="text-[10px] sm:text-sm">Dashboard</TabsTrigger>
              <TabsTrigger value="roadmap" className="text-[10px] sm:text-sm">Roadmap</TabsTrigger>
              <TabsTrigger value="guide" className="text-[10px] sm:text-sm">Guide</TabsTrigger>
              <TabsTrigger value="projects" className="text-[10px] sm:text-sm">Projects</TabsTrigger>
              <TabsTrigger value="resources" className="text-[10px] sm:text-sm">Resources</TabsTrigger>
              <TabsTrigger value="job" className="text-[10px] sm:text-sm">Job Hunt</TabsTrigger>
            </TabsList>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          <TabsContent value="dashboard" className="mt-0">
            <Dashboard today={now} onOpenWeek={openWeek} />
          </TabsContent>
          <TabsContent value="roadmap" className="mt-0">
            <Roadmap
              phaseFilter={phaseFilter}
              setPhaseFilter={setPhaseFilter}
              highlightWeek={highlightWeek}
              onOpenProject={openProject}
            />
          </TabsContent>
          <TabsContent value="guide" className="mt-0">
            <GuideView onOpenWeek={openWeek} />
          </TabsContent>
          <TabsContent value="projects" className="mt-0">
            <ProjectsView />
          </TabsContent>
          <TabsContent value="resources" className="mt-0">
            <ResourcesView />
          </TabsContent>
          <TabsContent value="job" className="mt-0">
            <JobView />
          </TabsContent>
        </main>

        <footer className="border-t bg-muted/40">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-4 text-xs text-muted-foreground sm:px-6">
            <span className="font-medium text-foreground">
              {planRange(start)} · {TOTAL_HOURS} h · 6 projects
            </span>
            <span>Companion to the PDF roadmap & Excel tracker</span>
            <span className="ml-auto">Progress saved locally — export a backup from the Dashboard</span>
          </div>
        </footer>
      </Tabs>
    </div>
  );
}
