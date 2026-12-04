export interface Project {
  id: string;
  code: string;
  name: string;
  weeks: string;
  phase: string;
  blurb: string;
  stack: string[];
  spec: string[];
  criteria: string[];
  source?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "p1",
    code: "Project 1",
    name: "ELT Data Pipeline",
    weeks: "Weeks 6–8 · ~26 h",
    phase: "P1",
    blurb:
      "Ingest two real-world sources into a warehouse, model them with dbt, orchestrate with Airflow. This is the 'I can move data reliably' proof.",
    stack: ["Python", "PostgreSQL / DuckDB", "dbt", "Airflow"],
    spec: [
      "Pick two real sources (public API + CSV/Parquet dump — e.g. city open data, exchange rates)",
      "Raw layer landing in Postgres or DuckDB, incremental loads",
      "dbt staging + marts models with tests",
      "Airflow DAG: schedule, retries, backfill documented",
    ],
    criteria: [
      "2+ real data sources ingested incrementally",
      "dbt models with 10+ passing tests",
      "Airflow DAG with retries & documented backfill",
      "Architecture diagram in the README",
      "Freshness + row-count quality report",
      "1-minute demo GIF or screenshots",
    ],
    source: "https://github.com/DataTalksClub/data-engineering-zoomcamp",
  },
  {
    id: "p2",
    code: "Project 2",
    name: "ML Model as an API",
    weeks: "Weeks 9–14 · ~72 h prep, project ≈ 12 h",
    phase: "P2",
    blurb:
      "Train, track and serve a classical ML model behind a validated FastAPI endpoint — the full loop from notebook to container.",
    stack: ["scikit-learn / XGBoost", "MLflow", "FastAPI", "Docker"],
    spec: [
      "One real dataset (e.g. Kaggle tabular) with a defensible metric",
      "Training pipeline: params/metrics logged to MLflow, registry promotion",
      "FastAPI service with pydantic request/response schemas",
      "Dockerized; tests cover the API contract",
    ],
    criteria: [
      "One-command reproducible training",
      "5+ tracked experiment runs compared",
      "API rejects malformed input with 422",
      "p95 latency < 200 ms on sample payload",
      "Model card: metrics, limitations, data window",
      "CI runs lint + tests on push",
    ],
    source: "https://madewithml.com",
  },
  {
    id: "p3",
    code: "Project 3",
    name: "RAG Assistant with Eval Suite",
    weeks: "Weeks 18–22 · ~54 h prep, project ≈ 11 h",
    phase: "P3",
    blurb:
      "A retrieval-augmented assistant over 100+ of your own documents — with a scored golden set. The eval suite is what makes it stand out.",
    stack: ["OpenAI-compatible API", "pgvector / Chroma", "LangChain or LlamaIndex", "Ragas / promptfoo"],
    spec: [
      "Corpus of 100+ real docs (docs, posts, transcripts)",
      "Chunking + hybrid retrieval + reranking, ablated",
      "Grounded answers with citations and refusal on out-of-scope",
      "Golden set of 50+ questions with scores in CI",
    ],
    criteria: [
      "100+ docs indexed, freshness documented",
      "50+ question golden set, scores published",
      "Retrieval ablation: with/without rerank reported",
      "Cost & latency per query logged",
      "Citations shown for every claim",
      "promptfoo evals wired into CI",
    ],
    source: "https://github.com/langchain-ai/rag-from-scratch",
  },
  {
    id: "p4",
    code: "Project 4",
    name: "Agentic Data Analyst",
    weeks: "Weeks 21–22 · built alongside P3",
    phase: "P3",
    blurb:
      "An agent that answers natural-language questions by querying your Project 1 warehouse — schema-grounded SQL, guardrails, visible traces.",
    stack: ["LangGraph / MCP", "SQL tool", "DuckDB sandbox", "Tracing"],
    spec: [
      "Text → SQL against your P1 warehouse, schema in context",
      "Plan → execute → verify loop with a read-only DB user",
      "Out-of-scope refusal + tool-failure fallback",
      "Step-by-step trace stored per request",
    ],
    criteria: [
      "80%+ accuracy on 30 held-out questions",
      "Refuses out-of-scope politely (test list included)",
      "Read-only sandboxed DB user",
      "Retry + fallback on tool failure",
      "Full trace viewable (steps, SQL, rows returned)",
      "Cost per question tracked",
    ],
    source: "https://www.anthropic.com/engineering/building-effective-agents",
  },
  {
    id: "p5",
    code: "Project 5",
    name: "Cloud Deployment & Monitoring",
    weeks: "Weeks 23–27 · ~60 h prep, project ≈ 10 h",
    phase: "P4",
    blurb:
      "Deploy one earlier project end-to-end on a real cloud: CI/CD, monitoring, alerts and a cost sheet. This is your 'it runs in prod' story.",
    stack: ["Docker", "GitHub Actions", "GCP or AWS free tier", "Evidently / uptime monitor"],
    spec: [
      "Pick one cloud; free tier only at first",
      "Deploy a service (Cloud Run / ECS / small VM)",
      "CI/CD from git push to prod",
      "Monitoring dashboard + at least one alert",
    ],
    criteria: [
      "Public HTTPS endpoint (custom domain a plus)",
      "Push-to-deploy pipeline in GitHub Actions",
      "Monitoring dashboard + alert actually firing on test",
      "IaC or one-command deploy script",
      "Runbook: restart, rollback, secrets rotation",
      "Monthly cost documented, target ≤ $10",
    ],
    source: "https://docs.github.com/en/actions",
  },
  {
    id: "p6",
    code: "Project 6",
    name: "Capstone — end-to-end AI/data product",
    weeks: "Weeks 28–32 · ~38 h",
    phase: "P5",
    blurb:
      "Your flagship: combine pipeline + model/LLM + deployment into one product aimed at a domain you care about. Interviewers remember one great demo, not five small ones.",
    stack: ["Everything from P1–P5", "Your domain data"],
    spec: [
      "One sentence problem statement + metric of success",
      "Pipeline: ingest → store → model/LLM → serve",
      "Evals with baselines published",
      "Deployed demo + 3-minute video",
    ],
    criteria: [
      "Problem statement + success metric in README",
      "Architecture diagram of the final system",
      "Eval table: baseline vs final",
      "Public live demo (or reproducible demo script)",
      "Demo video ≤ 3 minutes",
      "Write-up: decisions, trade-offs, what you'd do next",
    ],
    source: "https://info.deeplearning.ai/how-to-build-a-career-in-ai-book",
  },
];

export const CRITERIA_KEY = (projectId: string, c: string) => `${projectId}:${c}`;
