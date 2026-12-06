"use client";

import { useMemo, useState } from "react";
import { BookMarked, CalendarDays, Search } from "lucide-react";
import {
  GUIDE,
  GUIDE_PARTS,
  GUIDE_RESOURCES,
  type GuidePartId,
  type GuideTopic,
} from "@/lib/guide-data";
import { useProgress } from "@/lib/store";
import { ResourceLine } from "@/components/shared";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const ALL = "all";

const PART_STYLE: Record<GuidePartId, string> = {
  foundations: "bg-zinc-500/10 text-zinc-700 dark:text-zinc-300 border-zinc-500/30",
  "deep-learning": "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
  llms: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30",
  apps: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  production: "bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/30",
  beyond: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30",
};

const partName = (id: GuidePartId) => GUIDE_PARTS.find((p) => p.id === id)!.name;

/** Topic number within the whole guide, for "1. Maths for ML" style labels. */
const TOPIC_NUMBER = new Map(GUIDE.map((t, i) => [t.id, i + 1]));

function matches(topic: GuideTopic, needle: string) {
  if (!needle) return true;
  const hay = [
    topic.title,
    topic.summary,
    ...topic.concepts.flatMap((c) => [c.term, c.def]),
    ...topic.sources.flatMap((s) => [s.title, s.source, s.note ?? ""]),
  ]
    .join("\n")
    .toLowerCase();
  return hay.includes(needle);
}

function TopicCard({
  topic,
  hideDone,
  onOpenWeek,
}: {
  topic: GuideTopic;
  hideDone: boolean;
  onOpenWeek: (n: number) => void;
}) {
  const doneResources = useProgress((s) => s.doneResources);
  const done = topic.sources.filter((s) => doneResources[s.id]).length;
  const sources = hideDone ? topic.sources.filter((s) => !doneResources[s.id]) : topic.sources;

  return (
    <Card id={`guide-${topic.id}`} className="scroll-mt-32">
      <CardContent className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 text-xs font-semibold",
              PART_STYLE[topic.part],
            )}
          >
            {partName(topic.part)}
          </span>
          <span className="text-xs text-muted-foreground">
            {done}/{topic.sources.length} sources done
          </span>
        </div>
        <h3 className="mt-2 text-lg font-semibold tracking-tight">
          <span className="mr-1.5 font-mono text-sm text-muted-foreground">
            {TOPIC_NUMBER.get(topic.id)}.
          </span>
          {topic.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{topic.summary}</p>

        <h4 className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Key concepts
        </h4>
        <dl className="mt-2 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {topic.concepts.map((c) => (
            <div key={c.term}>
              <dt className="text-sm font-medium">{c.term}</dt>
              <dd className="text-xs leading-relaxed text-muted-foreground">{c.def}</dd>
            </div>
          ))}
        </dl>

        <h4 className="mt-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Sources
        </h4>
        <div className="mt-1 space-y-0.5">
          {sources.map((s) => (
            <ResourceLine key={s.id} resource={s} />
          ))}
          {sources.length === 0 ? (
            <p className="px-2 py-2 text-xs text-muted-foreground">All sources done.</p>
          ) : null}
        </div>

        {topic.weeks?.length ? (
          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t pt-4">
            <span className="mr-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden /> Practised in
            </span>
            {topic.weeks.map((n) => (
              <button
                key={n}
                onClick={() => onOpenWeek(n)}
                className="rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                Week {n}
              </button>
            ))}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function GuideView({ onOpenWeek }: { onOpenWeek: (n: number) => void }) {
  const [q, setQ] = useState("");
  const [part, setPart] = useState<string>(ALL);
  const [hideDone, setHideDone] = useState(false);
  const doneResources = useProgress((s) => s.doneResources);

  const needle = q.trim().toLowerCase();
  const topics = useMemo(
    () => GUIDE.filter((t) => (part === ALL || t.part === part) && matches(t, needle)),
    [part, needle],
  );

  const doneCount = GUIDE_RESOURCES.filter((s) => doneResources[s.id]).length;
  const conceptCount = GUIDE.reduce((n, t) => n + t.concepts.length, 0);

  const jumpTo = (id: string) =>
    document.getElementById(`guide-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="space-y-5">
      {/* Intro + controls */}
      <Card>
        <CardContent className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10">
              <BookMarked className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold tracking-tight">Learning guide</h2>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                Every core idea from maths to agents, in learning order: what it is, the key
                terms, and the best sources. {GUIDE.length} topics · {conceptCount} concepts ·{" "}
                {GUIDE_RESOURCES.length} sources ({doneCount} done). Ticks are shared with the
                Roadmap.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-[200px] flex-1">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search topics, concepts or sources — e.g. LoRA, OCR, KV cache…"
                className="pl-8"
                aria-label="Search the guide"
              />
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
              <Checkbox checked={hideDone} onCheckedChange={(v) => setHideDone(!!v)} />
              Hide done sources
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setPart(ALL)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                part === ALL
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-border text-muted-foreground hover:bg-muted",
              )}
            >
              All parts
            </button>
            {GUIDE_PARTS.map((p) => (
              <button
                key={p.id}
                onClick={() => setPart(part === p.id ? ALL : p.id)}
                title={p.blurb}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  part === p.id ? PART_STYLE[p.id] : "border-border text-muted-foreground hover:bg-muted",
                )}
              >
                {p.name}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
        {/* Table of contents */}
        <nav aria-label="Guide topics" className="hidden lg:block">
          <div className="sticky top-32 max-h-[calc(100vh-9rem)] space-y-4 overflow-y-auto pr-1">
            {GUIDE_PARTS.map((p) => {
              const inPart = topics.filter((t) => t.part === p.id);
              if (!inPart.length) return null;
              return (
                <div key={p.id}>
                  <p className="px-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {p.name}
                  </p>
                  <ul className="mt-1">
                    {inPart.map((t) => {
                      const done = t.sources.filter((s) => doneResources[s.id]).length;
                      return (
                        <li key={t.id}>
                          <button
                            onClick={() => jumpTo(t.id)}
                            className="flex w-full items-baseline justify-between gap-2 rounded-md px-2 py-1 text-left text-sm transition-colors hover:bg-muted"
                          >
                            <span className="min-w-0 leading-snug">{t.title}</span>
                            <span className="shrink-0 text-[10px] text-muted-foreground">
                              {done}/{t.sources.length}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </nav>

        {/* Topics */}
        <div className="min-w-0 space-y-5">
          {GUIDE_PARTS.map((p) => {
            const inPart = topics.filter((t) => t.part === p.id);
            if (!inPart.length) return null;
            return (
              <section key={p.id} aria-labelledby={`part-${p.id}`} className="space-y-4">
                <div>
                  <h2 id={`part-${p.id}`} className="text-base font-semibold tracking-tight">
                    {p.name}
                  </h2>
                  <p className="text-xs text-muted-foreground">{p.blurb}</p>
                </div>
                {inPart.map((t) => (
                  <TopicCard key={t.id} topic={t} hideDone={hideDone} onOpenWeek={onOpenWeek} />
                ))}
              </section>
            );
          })}
          {topics.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-sm text-muted-foreground">
                No topic matches “{q}”. Try a broader word.
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}
