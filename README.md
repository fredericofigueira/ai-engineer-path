# ai-engineer-path

**An interactive, tick-it-off 32-week roadmap for developers moving into AI & Data Engineering.**

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)
![Zustand](https://img.shields.io/badge/Zustand-5-orange)
![License](https://img.shields.io/badge/license-MIT-green)

I spent 12 years as a developer (mostly JavaScript, with some Java, C, Python, PHP and SQL) and decided to retool into **AI engineering + data engineering**, aiming for a job switch in **2027**. Off-the-shelf course lists didn't fit a working engineer's schedule, so I built the plan I wanted to follow — and then made it interactive.

- **32 weeks** starting on the date you pick (default 7 Dec 2026) · 10–15 h/week · **384 planned hours**
- **6 phases** from environment setup to capstone + job hunt
- **6 portfolio projects**, each with hard acceptance criteria (not vibes)
- **A learning guide of 29 topics** — from maths and ML basics through neural networks, transformers, inference, fine-tuning, RAG, OCR, evals, agents and safety — each with key concepts and curated sources
- **306 curated resources** (plan + guide) — 293 free (96%), including 41 key papers; every link verified live in Dec 2026

No account, no backend, no tracking: your progress lives in your browser and can be exported as a JSON backup.

## What's inside

Six tabs, all client-side:

| Tab | What you get |
| --- | --- |
| **Dashboard** | **Start-date picker** (every week date follows it), progress ring, per-phase bars, milestone checklist, countdown to kickoff, and **Export / Import / Reset** for your progress backup |
| **Roadmap** | All 32 weeks grouped into 6 phases — topics, per-resource done-checkboxes, week-complete toggles, phase filters, hide-completed mode |
| **Guide** | 29 topics in 6 parts (Foundations → Deep learning → LLMs → Building AI apps → Production & responsibility → Beyond the core). Each has a plain-language summary, key concepts with definitions, tickable sources, and links to the plan weeks where you practise it. Searchable (try *LoRA*, *OCR*, *KV cache*) |
| **Projects** | 6 portfolio projects with build spec, tech-stack chips, checkable acceptance criteria, status (planned / building / shipped) and progress bars |
| **Resources** | Searchable library of the plan's 139 week-by-week resources with type / cost / phase filters and a hide-done toggle |
| **Job Hunt** | Application timeline (resume → referrals → cadence → negotiation), launch checklist, interview-prep resources |

## The plan at a glance

| Phase | Weeks | Focus | Hours |
| --- | --- | --- | --- |
| P0 · Foundations & Environment | W1–2 | Python workflow, uv, Git hygiene, Docker, SQL warm-up | 24 |
| P1 · Data Engineering Foundations | W3–8 | SQL → Postgres, data modeling, dbt, Airflow, Spark, **ELT pipeline project** | 80 |
| P2 · Classical Machine Learning | W9–14 | scikit-learn, XGBoost, evaluation, MLflow, **ML model API project** | 74 |
| P3 · GenAI / LLM Engineering | W15–22 | Prompting, embeddings, RAG + evals, agents, **RAG assistant & agentic analyst projects** | 107 |
| P4 · Production Platform & MLOps | W23–27 | Docker → cloud, CI/CD, monitoring, **cloud deployment project** | 61 |
| P5 · Capstone & Job Hunt | W28–32 | **Capstone project**, resume, referrals, applications, mock interviews | 38 |

## Portfolio projects

1. **ELT Data Pipeline** — two real sources → Postgres/DuckDB → dbt marts, orchestrated by Airflow
2. **ML Model as an API** — train → track → serve loop: scikit-learn/XGBoost, MLflow, FastAPI, Docker
3. **RAG Assistant with an Eval Suite** — retrieval + generation + a real evaluation harness
4. **Agentic Data Analyst** — an LLM agent that answers questions against your warehouse
5. **Cloud Deployment** — one of the above running on a cloud PaaS with CI/CD
6. **Capstone** — a project you choose, sized like a production system

Every project ships with acceptance criteria you can literally tick off — e.g. *"dbt models with 10+ passing tests", "API rejects malformed input with 422", "p95 latency < 200 ms on sample payload"*.

## Resource library principles

- **Free-first**: 293 of 306 resources are free; 6 more are freemium (free tier is enough). The 7 paid items (6 books and 1 course) are references, never required.
- **Learn the idea, then read the source**: visual explainers first (3Blue1Brown, Jay Alammar, MLU-Explain), then the paper that introduced it (Attention Is All You Need, LoRA, RAG, InstructGPT…).
- **Real-world over course-catalog**: YouTube deep-dives (Karpathy, StatQuest, TechWorld with Nana…), official docs, engineering blogs (Chip Huyen, Lilian Weng, Simon Willison…), free university courses, hands-on practice platforms (SQLBolt, DataLemur…).
- **Verified**: every link was checked live in December 2026 with `npm run check-links` (YouTube videos are checked to really exist, not just return a page). Found a dead link? Please open an issue.

## Getting started

**Prerequisites:** Node.js 20.9+. No database, no API keys — the app is 100% client-side. Works the same on Windows, macOS and Linux.

```bash
git clone https://github.com/fredericofigueira/ai-engineer-path.git
cd ai-engineer-path
npm ci
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server on port 3000 |
| `npm run build` / `npm start` | Production build, then serve it on port 3000 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check (the build also fails on type errors) |
| `npm run check-links` | Re-checks every resource URL; exits non-zero if any are dead |

CI runs lint, typecheck and build on every push and pull request.

## How progress tracking works

- Every checkbox (resources, weeks, acceptance criteria, job-hunt actions) and your chosen start date are stored in your browser via **Zustand + localStorage** under the key `ai-data-roadmap-v1`.
- **Dashboard → Export progress** downloads a JSON backup (start date included); **Import** restores it on any machine; **Reset** clears your ticks but keeps the start date.
- Imports are validated: a malformed or unrelated file is rejected with a message and your current progress is left untouched. Backups made before versioning was added still import.
- Each resource has a fixed `id` in `plan-data.ts`, so fixing a title never resets its tick.
- Clearing site data / using incognito wipes progress — export a backup first.

## Project structure

```
src/
├── app/                    # Next.js App Router — single route
├── components/
│   ├── roadmap-app.tsx     # shell: header, tabs, footer
│   ├── dashboard.tsx       # ring, phase bars, milestones, backup
│   ├── roadmap.tsx         # 32 week cards + filters
│   ├── projects-view.tsx   # 6 project cards + criteria
│   ├── guide-view.tsx      # learning guide: topics, concepts, sources
│   ├── resources-view.tsx  # week-by-week resource library
│   ├── job-view.tsx        # application timeline + checklists
│   ├── shared.tsx          # resource lines, badges, progress ring
│   ├── providers.tsx       # next-themes (dark/light)
│   └── ui/                 # shadcn/ui primitives
├── hooks/
└── lib/
    ├── plan-data.ts        # 32-week curriculum + its resources
    ├── guide-data.ts       # learning guide: 29 topics, concepts & sources
    ├── projects-data.ts    # project specs & acceptance criteria
    ├── job-data.ts         # job-hunt timeline & prep
    └── store.ts            # zustand persist (localStorage) + backup validation
scripts/
└── check-links.mjs         # dead-link checker for all resource URLs
```

## Companion materials

This app is the interactive companion to my offline **PDF roadmap** (full syllabus, project specs, job strategy) and an **Excel tracker** (weekly log + application CRM). They live outside this repo.

## Contributing

Dead links, better free resources, sharper acceptance criteria — all welcome. Open an issue or PR.

## License

[MIT](LICENSE)
