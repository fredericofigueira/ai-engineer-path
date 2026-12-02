"use client";

import { CheckCircle2, Circle, ExternalLink, FolderGit2 } from "lucide-react";
import { PROJECTS, CRITERIA_KEY, type Project } from "@/lib/projects-data";
import { useProgress, type ProjectStatus } from "@/lib/store";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { PHASE_STYLE } from "@/components/shared";

const STATUS_META: Record<ProjectStatus, string> = {
  planned: "Planned",
  building: "Building",
  shipped: "Shipped",
};

function ProjectCard({ project }: { project: Project }) {
  const doneCriteria = useProgress((s) => s.doneCriteria);
  const toggleCriterion = useProgress((s) => s.toggleCriterion);
  const status = useProgress((s) => s.projectStatus[project.id] ?? "planned");
  const setStatus = useProgress((s) => s.setProjectStatus);

  const doneCount = project.criteria.filter(
    (c) => doneCriteria[CRITERIA_KEY(project.id, c)],
  ).length;
  const pct = Math.round((doneCount / project.criteria.length) * 100);
  const style = PHASE_STYLE[project.phase as keyof typeof PHASE_STYLE];

  return (
    <Card
      id={`project-${project.id}`}
      className={cn(
        "scroll-mt-24",
        status === "shipped" && "border-emerald-500/40 bg-emerald-500/[0.03]",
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
            {project.code} · Phase {project.phase}
          </span>
          <span className="text-xs text-muted-foreground">{project.weeks}</span>
          <div className="ml-auto">
            <Select
              value={status}
              onValueChange={(v) => setStatus(project.id, v as ProjectStatus)}
            >
              <SelectTrigger
                size="sm"
                className={cn(
                  "h-8 w-[120px] text-xs",
                  status === "shipped" &&
                    "border-emerald-500/50 text-emerald-700 dark:text-emerald-300",
                )}
                aria-label={`Status of ${project.name}`}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(STATUS_META) as ProjectStatus[]).map((s) => (
                  <SelectItem key={s} value={s} className="text-xs">
                    {STATUS_META[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <h3 className="mt-3 text-lg font-semibold leading-snug">{project.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{project.blurb}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-md border border-muted bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Build spec
            </p>
            <ul className="mt-2 space-y-1.5">
              {project.spec.map((s) => (
                <li key={s} className="flex gap-2 text-xs leading-relaxed text-muted-foreground">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Acceptance criteria — {doneCount}/{project.criteria.length}
            </p>
            <ul className="mt-2 space-y-1.5">
              {project.criteria.map((c) => {
                const key = CRITERIA_KEY(project.id, c);
                const done = doneCriteria[key];
                return (
                  <li key={c}>
                    <button
                      className="flex w-full items-start gap-2 text-left"
                      onClick={() => toggleCriterion(key)}
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      ) : (
                        <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/50" />
                      )}
                      <span
                        className={cn(
                          "text-xs leading-relaxed",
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
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="w-9 shrink-0 text-right text-xs font-semibold">{pct}%</span>
        </div>

        {project.source ? (
          <a
            href={project.source}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <FolderGit2 className="h-3.5 w-3.5" /> Reference / starting material
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function ProjectsView() {
  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="p-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">How these are graded:</span>{" "}
            every project has hard acceptance criteria, not vibes. Ship smaller if you must
            — but ship all criteria. A repo with a README diagram, tests and a demo GIF
            beats a bigger repo without them. Public repo, honest commit history.
          </p>
        </CardContent>
      </Card>
      <div className="grid gap-5 xl:grid-cols-2">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}
