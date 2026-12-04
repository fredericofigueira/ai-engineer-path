"use client";

import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Circle,
  DollarSign,
  ExternalLink,
  MessageSquare,
  Users,
} from "lucide-react";
import {
  BOOKS,
  COMMUNITY,
  JOB_CHECKLIST,
  JOB_TIMELINE,
  SALARY_URL,
} from "@/lib/job-data";
import { useProgress } from "@/lib/store";
import { CostBadge } from "@/components/shared";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const PREP = [
  {
    title: "LeetCode — Database problem set",
    source: "leetcode.com",
    url: "https://leetcode.com/problemset/database/",
    desc: "The free SQL interview set. 2 problems/day from Week 28 until offers.",
    cost: "freemium" as const,
  },
  {
    title: "System Design Primer",
    source: "donnemartin · GitHub",
    url: "https://github.com/donnemartin/system-design-primer",
    desc: "Free system-design prep — drill the data-layer chapters (sharding, replication, queues).",
    cost: "free" as const,
  },
  {
    title: "NeetCode roadmap",
    source: "neetcode.io",
    url: "https://neetcode.io",
    desc: "Free coding roadmap — for data roles focus on arrays, hashmaps, two-pointers.",
    cost: "freemium" as const,
  },
  {
    title: "DE Cookbook — interviewing section",
    source: "andkret · GitHub",
    url: "https://github.com/andkret/Cookbook",
    desc: "Field-collected data-engineering interview questions and company lists.",
    cost: "free" as const,
  },
  {
    title: "AI Evals FAQ",
    source: "hamel.dev",
    url: "https://hamel.dev/blog/posts/evals-faq/",
    desc: "Turn its checklists into answers for LLM system-design questions.",
    cost: "free" as const,
  },
  {
    title: "Made With ML",
    source: "madewithml.com",
    url: "https://madewithml.com",
    desc: "MLOps vocabulary for 'how would you productionize this' questions.",
    cost: "free" as const,
  },
];

export function JobView() {
  const doneActions = useProgress((s) => s.doneActions);
  const toggleAction = useProgress((s) => s.toggleAction);

  return (
    <div className="space-y-6">
      {/* Timeline */}
      <Card>
        <CardContent className="p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            <Briefcase className="h-4 w-4" /> Application timeline
          </h3>
          <ol className="mt-5 space-y-5">
            {JOB_TIMELINE.map((item, i) => (
              <li key={item.id} className="relative flex gap-4">
                {i < JOB_TIMELINE.length - 1 ? (
                  <span className="absolute left-[11px] top-7 h-full w-px bg-border" aria-hidden />
                ) : null}
                <span className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1 pb-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-sm font-semibold">{item.title}</span>
                    <span className="rounded-full border border-muted bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                      {item.when}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Checklist */}
        <Card>
          <CardContent className="p-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              <Users className="h-4 w-4" /> Launch checklist
            </h3>
            <ul className="mt-4 space-y-2.5">
              {JOB_CHECKLIST.map((c, i) => {
                const key = `job-${i}`;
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
                        {c}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {/* Interview prep */}
          <Card>
            <CardContent className="p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                <MessageSquare className="h-4 w-4" /> Interview prep — free first
              </h3>
              <div className="mt-4 space-y-3">
                {PREP.map((p) => (
                  <div key={p.title} className="flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium hover:underline"
                      >
                        {p.title}
                        <ExternalLink className="ml-1 inline h-3 w-3 align-super opacity-50" />
                      </a>
                      <p className="text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
                    </div>
                    <CostBadge cost={p.cost} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Salary */}
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2">
                <DollarSign className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <a
                  href={SALARY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold hover:underline"
                >
                  Calibrate your ask — Levels.fyi
                  <ExternalLink className="ml-1 inline h-3 w-3 align-super opacity-50" />
                </a>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Look up AI engineer / data engineer bands in your market before the
                  first recruiter call. Know your number and the two numbers around it.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Book shelf */}
      <Card>
        <CardContent className="p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            <BookOpen className="h-4 w-4" /> Book shelf — paid books are references, free companions included
          </h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {BOOKS.map((b) => (
              <div
                key={b.title}
                className="rounded-lg border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={b.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold leading-snug hover:underline"
                  >
                    {b.title}
                    <ExternalLink className="ml-1 inline h-3 w-3 align-super opacity-50" />
                  </a>
                  <CostBadge cost={b.cost === "paid" ? "paid" : "free"} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{b.author}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{b.why}</p>
                {b.freeCompanion ? (
                  <p className="mt-2 rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    Free companion: {b.freeCompanion}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Community */}
      <Card>
        <CardContent className="p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Stay current — the minimum viable habit
          </h3>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {COMMUNITY.map((c) => (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold group-hover:underline">{c.name}</span>
                  <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    {c.kind}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{c.desc}</p>
              </a>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
