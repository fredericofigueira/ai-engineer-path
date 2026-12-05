"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PHASES, WEEKS, phaseOf, type Kind } from "@/lib/plan-data";
import { usePlanStart, useProgress } from "@/lib/store";
import { KIND_META, ResourceLine } from "@/components/shared";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { weekDates } from "@/lib/plan-data";

const ALL = "all";

export function ResourcesView() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<string>(ALL);
  const [cost, setCost] = useState<string>(ALL);
  const [phase, setPhase] = useState<string>(ALL);
  const [hideDone, setHideDone] = useState(false);
  const doneResources = useProgress((s) => s.doneResources);
  const start = usePlanStart();

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return WEEKS.flatMap((w) =>
      w.resources.map((r) => ({ week: w, resource: r })),
    ).filter(({ week, resource }) => {
      if (kind !== ALL && resource.kind !== kind) return false;
      if (cost !== ALL && resource.cost !== cost) return false;
      if (phase !== ALL && week.phase !== phase) return false;
      if (hideDone && doneResources[resource.id]) return false;
      if (
        needle &&
        !(
          resource.title.toLowerCase().includes(needle) ||
          resource.source.toLowerCase().includes(needle) ||
          (resource.note ?? "").toLowerCase().includes(needle)
        )
      )
        return false;
      return true;
    });
  }, [q, kind, cost, phase, hideDone, doneResources]);

  const freeCount = rows.filter((x) => x.resource.cost === "free").length;

  // Group by week for display
  const grouped = useMemo(() => {
    const map = new Map<number, { week: (typeof WEEKS)[number]; items: typeof rows }>();
    for (const row of rows) {
      const g = map.get(row.week.n) ?? { week: row.week, items: [] };
      g.items.push(row);
      map.set(row.week.n, g);
    }
    return [...map.values()].sort((a, b) => a.week.n - b.week.n);
  }, [rows]);

  return (
    <div className="space-y-5">
      {/* Controls */}
      <Card>
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search title, author, or note…"
              className="pl-8"
              aria-label="Search resources"
            />
          </div>
          <Select value={kind} onValueChange={setKind}>
            <SelectTrigger className="w-full sm:w-[140px]" aria-label="Filter by type">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All types</SelectItem>
              {(Object.keys(KIND_META) as Kind[]).map((k) => (
                <SelectItem key={k} value={k}>
                  {KIND_META[k].label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={cost} onValueChange={setCost}>
            <SelectTrigger className="w-full sm:w-[130px]" aria-label="Filter by cost">
              <SelectValue placeholder="Cost" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All costs</SelectItem>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="freemium">Freemium</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
            </SelectContent>
          </Select>
          <Select value={phase} onValueChange={setPhase}>
            <SelectTrigger className="w-full sm:w-[160px]" aria-label="Filter by phase">
              <SelectValue placeholder="Phase" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All phases</SelectItem>
              {PHASES.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.id} · {p.short}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <label className="flex shrink-0 cursor-pointer items-center gap-2 text-xs text-muted-foreground">
            <Checkbox
              checked={hideDone}
              onCheckedChange={(v) => setHideDone(!!v)}
            />
            Hide done
          </label>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground">
        Showing <span className="font-semibold text-foreground">{rows.length}</span> of{" "}
        {WEEKS.reduce((s, w) => s + w.resources.length, 0)} resources ·{" "}
        {freeCount} free in this view · every link verified live in Nov 2026
      </p>

      {/* Grouped list */}
      <div className="space-y-4">
        {grouped.map(({ week, items }) => (
          <div key={week.n}>
            <div className="flex flex-wrap items-baseline gap-2 border-b pb-1.5">
              <span className="font-mono text-xs font-semibold text-muted-foreground">
                W{String(week.n).padStart(2, "0")}
              </span>
              <span className="text-sm font-medium">{week.title}</span>
              <span className="text-xs text-muted-foreground">
                {phaseOf(week.n).id} · {weekDates(start, week.n)}
              </span>
            </div>
            <div className="mt-1">
              {items.map(({ resource }) => (
                <ResourceLine key={resource.id} resource={resource} />
              ))}
            </div>
          </div>
        ))}
        {grouped.length === 0 ? (
          <Card>
            <CardContent className="p-10 text-center text-sm text-muted-foreground">
              No resources match those filters.
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
