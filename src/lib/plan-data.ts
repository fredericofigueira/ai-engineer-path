// ─── AI × Data Engineer Interactive Roadmap — content data ──────────────────
// All external URLs verified live on 2026-12-05 — re-check with `npm run check-links`.

export type Kind =
  | "video"
  | "course"
  | "book"
  | "post"
  | "docs"
  | "repo"
  | "tool"
  | "practice"
  | "podcast"
  | "paper";

export type Cost = "free" | "paid" | "freemium";

export interface Resource {
  id: string;
  kind: Kind;
  cost: Cost;
  title: string;
  source: string;
  url?: string;
  note?: string;
}

export type PhaseId = "P0" | "P1" | "P2" | "P3" | "P4" | "P5";

export interface Phase {
  id: PhaseId;
  name: string;
  short: string;
  weeks: [number, number];
  goal: string;
}

export interface Week {
  n: number;
  phase: PhaseId;
  title: string;
  theory: number;
  practice: number;
  topics: string[];
  resources: Resource[];
  project?: string;
  milestone?: string;
}

// `id` is the key saved progress is stored under. It is fixed on purpose:
// editing a title must never reset someone's ticks. Never change an existing id;
// new resources just need an id that is unique (checked at the bottom of this file).
export const r = (
  id: string,
  kind: Kind,
  cost: Cost,
  title: string,
  source: string,
  url?: string,
  note?: string,
): Resource => ({ id, kind, cost, title, source, url, note });

// ─── Dates ───────────────────────────────────────────────────────────────────
// The start date is chosen by the user (stored with their progress as
// "YYYY-MM-DD"); every date in the app is derived from it. Week 1 begins on
// the start day and each week is 7 days long.

export const PLAN_WEEKS = 32;
/** Used until the user picks their own start date. */
export const DEFAULT_START_DATE = "2026-12-07";

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** True for a real calendar date written as YYYY-MM-DD. */
export const isIsoDate = (s: string) => {
  const m = ISO_DATE.exec(s);
  if (!m) return false;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3];
};

/** "YYYY-MM-DD" → local midnight of that day (not UTC, so no off-by-one). */
export const parseStartDate = (iso: string): Date => {
  const m = isIsoDate(iso) ? ISO_DATE.exec(iso)! : ISO_DATE.exec(DEFAULT_START_DATE)!;
  return new Date(+m[1], +m[2] - 1, +m[3]);
};

export const toIsoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const addDays = (d: Date, days: number) => {
  const out = new Date(d);
  out.setDate(out.getDate() + days);
  return out;
};

/** First day of week `n` (1-based). */
export const weekStart = (start: Date, n: number) => addDays(start, (n - 1) * 7);

/** Last day of the plan. */
export const planEnd = (start: Date) => addDays(start, PLAN_WEEKS * 7 - 1);

const DAY_MS = 86_400_000;

/** Whole days from `now` until the plan starts (0 once it has started). */
export const daysUntilStart = (start: Date, now: Date) =>
  Math.max(0, Math.ceil((start.getTime() - now.getTime()) / DAY_MS));

/** "before" | "running" | "finished" for the given moment. */
export const planStatus = (start: Date, now: Date) =>
  now < start ? "before" : now < addDays(planEnd(start), 1) ? "running" : "finished";

/** Week number containing `now`, clamped to 1…PLAN_WEEKS. */
export const currentWeek = (start: Date, now: Date) => {
  const ms = now.getTime() - start.getTime();
  return Math.max(1, Math.min(PLAN_WEEKS, Math.floor(ms / (7 * DAY_MS)) + 1));
};

/** "7 Dec" */
export const fmtShort = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

/** "7 Dec 2026" */
export const fmtLong = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** "7 Dec – 13 Dec" for week `n`. */
export const weekDates = (start: Date, n: number) => {
  const a = weekStart(start, n);
  return `${fmtShort(a)} – ${fmtShort(addDays(a, 6))}`;
};

/** "7 Dec 2026 → 18 Jul 2027" */
export const planRange = (start: Date) => `${fmtLong(start)} → ${fmtLong(planEnd(start))}`;

export const PHASES: Phase[] = [
  {
    id: "P0",
    name: "Foundations & Environment",
    short: "Env & warm-up",
    weeks: [1, 2],
    goal: "Get the machine, tooling and GitHub ready; refresh Python and SQL so nothing blocks you later.",
  },
  {
    id: "P1",
    name: "Data Engineering Foundations",
    short: "Data engineering",
    weeks: [3, 8],
    goal: "Modeling, PostgreSQL, pandas/Polars, Airflow, dbt — and ship the ELT pipeline project.",
  },
  {
    id: "P2",
    name: "Classical Machine Learning",
    short: "Classical ML",
    weeks: [9, 14],
    goal: "The full sklearn loop: EDA → models → metrics → tracking → serving as an API.",
  },
  {
    id: "P3",
    name: "GenAI / LLM Engineering",
    short: "GenAI / LLM",
    weeks: [15, 22],
    goal: "Your differentiator: transformers → RAG → evals → agents, with two portfolio projects.",
  },
  {
    id: "P4",
    name: "Production Platform & MLOps",
    short: "MLOps & cloud",
    weeks: [23, 27],
    goal: "CI/CD, one cloud provider, monitoring, IaC — deploy a project for real and control its cost.",
  },
  {
    id: "P5",
    name: "Capstone & Job Hunt",
    short: "Capstone & jobs",
    weeks: [28, 32],
    goal: "One flagship capstone, a polished portfolio, and a running application pipeline.",
  },
];

export const phaseOf = (n: number): Phase =>
  PHASES.find((p) => n >= p.weeks[0] && n <= p.weeks[1]) ?? PHASES[0];

export const WEEKS: Week[] = [
  // ── P0 ────────────────────────────────────────────────────────────────────
  {
    n: 1,
    phase: "P0",
    title: "Kickoff — Python for data & dev setup",
    theory: 4,
    practice: 8,
    topics: [
      "uv / venv / packaging refresh",
      "typing & OOP refresher",
      "Jupyter + IPython workflow",
      "Git branching & PR habits",
      "GitHub profile + project repo scaffold",
    ],
    resources: [
      r("python-for-data-analysis-3rd-ed", "book", "free", "Python for Data Analysis (3rd ed.)", "Wes McKinney — free to read online", "https://wesmckinney.com/book/", "Chapters 1–5 this week; the pandas bible, legally free."),
      r("uv-the-fast-python-package-manager", "tool", "free", "uv — the fast Python package manager", "Astral docs", "https://docs.astral.sh/uv/", "Replaces pip/venv/pyenv in one tool. 10 min to learn, hours saved."),
      r("real-python-tutorials", "post", "free", "Real Python tutorials", "realpython.com", "https://realpython.com/", "Search any Python topic — best free written guides for working devs."),
      r("github-skills", "tool", "free", "GitHub Skills", "github.com", "https://skills.github.com/", "Interactive Git/GitHub courses if your branching habits are rusty."),
      r("kaggle-learn", "tool", "free", "Kaggle Learn", "Kaggle", "https://www.kaggle.com/learn", "Free micro-courses; skim Python / Advanced Python if needed."),
    ],
    milestone: "Machine set up · GitHub profile & project repo live",
  },
  {
    n: 2,
    phase: "P0",
    title: "Linux, Docker & SQL warm-up",
    theory: 4,
    practice: 8,
    topics: [
      "Shell essentials & Linux filesystem",
      "Images, containers, volumes, compose",
      "SQL joins, aggregates, subqueries",
      "50+ SQL exercises logged",
    ],
    resources: [
      r("docker-in-100-seconds", "video", "free", "Docker in 100 Seconds", "Fireship · YouTube", "https://www.youtube.com/watch?v=Gjnup-PuquQ", "Zero-fluff mental model of images vs containers."),
      r("docker-get-started-parts-1-3", "docs", "free", "Docker Get Started (Parts 1–3)", "docker.com", "https://docs.docker.com/get-started/", "Do the workshop parts hands-on, not just reading."),
      r("sqlbolt", "practice", "free", "SQLBolt", "sqlbolt.com", "https://sqlbolt.com", "Lessons 1–12 — interactive, 2–3 h total."),
      r("pg-exercises", "practice", "free", "PG Exercises", "pgexercises.com", "https://pgexercises.com", "The best free drill for window functions & CTEs. Keep the repo of answers."),
      r("sql-tutorial-basic-intermediate", "course", "free", "SQL Tutorial (Basic → Intermediate)", "Mode Analytics", "https://mode.com/sql-tutorial/", "Bookmark the window-function chapter for Week 3."),
    ],
    milestone: "Script containerized · 50 SQL exercises done",
  },

  // ── P1 ────────────────────────────────────────────────────────────────────
  {
    n: 3,
    phase: "P1",
    title: "Data modeling & advanced SQL",
    theory: 5,
    practice: 8,
    topics: [
      "Normalization vs denormalization",
      "Star schema: facts & dimensions",
      "Slowly changing dimensions (SCD)",
      "Window functions in anger",
      "Indexing & EXPLAIN basics",
    ],
    resources: [
      r("the-data-warehouse-toolkit-3rd-ed", "book", "paid", "The Data Warehouse Toolkit (3rd ed.)", "Ralph Kimball", "https://www.kimballgroup.com", "Reference book (paid) — read the dimensional-modeling chapters only; kimballgroup.com hosts free technique articles."),
      r("sql-tutorial-window-functions-chapter", "course", "free", "SQL Tutorial: window functions chapter", "Mode Analytics", "https://mode.com/sql-tutorial/", "Ranking, lag/lead, running totals — the DE interview staples."),
      r("postgresql-tutorial", "docs", "free", "PostgreSQL Tutorial", "postgresql.org", "https://www.postgresql.org/docs/current/tutorial.html", "Official tutorial — do it against your local instance."),
      r("pg-exercises-finish", "practice", "free", "PG Exercises (finish)", "pgexercises.com", "https://pgexercises.com", "Target: complete every exercise this week."),
      r("the-data-engineering-cookbook", "repo", "free", "The Data Engineering Cookbook", "Andreas Kretz · GitHub", "https://github.com/andkret/Cookbook", "Skim the tech-map chapters — gives you the whole DE landscape in 2 h."),
    ],
  },
  {
    n: 4,
    phase: "P1",
    title: "PostgreSQL & the Python data stack",
    theory: 5,
    practice: 9,
    topics: [
      "psycopg / SQLAlchemy connections",
      "pandas vs Polars (lazy frames)",
      "File formats: CSV, Parquet, Avro",
      "DuckDB for local analytics",
    ],
    resources: [
      r("polars-user-guide", "docs", "free", "Polars User Guide", "polars docs", "https://docs.pola.rs", "The modern DataFrame — faster and easier to reason about than pandas."),
      r("python-for-data-analysis-ch-5-8", "book", "free", "Python for Data Analysis — ch. 5–8", "Wes McKinney", "https://wesmckinney.com/book/", "pandas internals + wrangling patterns."),
      r("duckdb-getting-started", "docs", "free", "DuckDB — Getting Started", "duckdb.org", "https://duckdb.org", "SQL analytics over Parquet/CSV straight from disk — a small-pipeline superpower."),
      r("sqlalchemy-2-0-docs", "tool", "free", "SQLAlchemy 2.0 docs", "sqlalchemy.org", "https://docs.sqlalchemy.org", "Skim the ORM-free core: Engine, connections, transactions."),
      r("modern-polars-pandas-polars", "post", "free", "Modern Polars (pandas → Polars)", "duckdb.dev blog / polars guide", "https://docs.pola.rs/user-guide/migration/pandas/", "Migration guide: pandas patterns translated to Polars."),
    ],
  },
  {
    n: 5,
    phase: "P1",
    title: "Production-grade Python for pipelines",
    theory: 5,
    practice: 8,
    topics: [
      "Type hints & static checking",
      "Pydantic settings & models",
      "Logging that survives production",
      "pytest: fixtures, parametrize, mocks",
      "src layout, pre-commit, ruff",
    ],
    resources: [
      r("pydantic-docs-settings-validation", "docs", "free", "Pydantic docs — Settings & validation", "pydantic.dev", "https://docs.pydantic.dev", "Settings management + schema validation you'll reuse in every project."),
      r("pytest-effective-testing", "docs", "free", "pytest — Effective testing", "pytest docs", "https://docs.pytest.org", "Focus: fixtures, parametrize, monkeypatch."),
      r("ruff-linter-formatter", "tool", "free", "Ruff — linter & formatter", "Astral docs", "https://docs.astral.sh/ruff/", "One tool replacing flake8/black/isort — wire it into pre-commit."),
      r("pre-commit-framework", "tool", "free", "pre-commit framework", "pre-commit.com", "https://pre-commit.com", "Enforce style before commits — recruiters do read the repo."),
      r("real-python-testing-guides", "post", "free", "Real Python — testing guides", "realpython.com", "https://realpython.com/", "Search 'pytest' and 'mocking' for worked examples."),
    ],
    milestone: "Reusable pipeline template repo with tests + CI lint",
  },
  {
    n: 6,
    phase: "P1",
    title: "Orchestration — Apache Airflow",
    theory: 6,
    practice: 8,
    topics: [
      "DAGs, operators, sensors",
      "Scheduling, backfill, catchup",
      "Retries, SLAs, idempotency",
      "XCom & passing state",
    ],
    resources: [
      r("apache-airflow-hands-on-playlists", "video", "free", "Apache Airflow — hands-on playlists", "Marc Lamberti · YouTube", "https://www.youtube.com/@MarcLamberti", "The most-recommended free Airflow content; watch the fundamentals series."),
      r("airflow-core-concepts-get-started", "docs", "free", "Airflow Core Concepts + Get Started", "airflow.apache.org", "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/index.html", "Run the official tutorial DAG locally (docker-compose)."),
      r("data-pipelines-with-apache-airflow", "book", "paid", "Data Pipelines with Apache Airflow", "Bas Harenslak & Julian de Ruiter — Manning", "https://www.manning.com/books/data-pipelines-with-apache-airflow", "Reference (paid) — ch. 1–8 cover everything Week 6–8 needs."),
      r("data-engineering-zoomcamp-orchestration-week", "course", "free", "Data Engineering Zoomcamp — orchestration week", "DataTalks.Club · GitHub", "https://github.com/DataTalksClub/data-engineering-zoomcamp", "Full free DE course w/ videos; use the Airflow module as guided lab."),
    ],
  },
  {
    n: 7,
    phase: "P1",
    title: "Modern data stack — dbt, DuckDB & data quality",
    theory: 5,
    practice: 8,
    topics: [
      "Analytics engineering mindset",
      "dbt models, sources, tests, docs",
      "Great Expectations vs dbt tests",
      "Freshness & row-count monitors",
    ],
    resources: [
      r("dbt-fundamentals", "course", "free", "dbt Fundamentals", "dbt Learn", "https://learn.getdbt.com", "Official free course — finish it and take the badge."),
      r("dbt-docs-models-tests", "docs", "free", "dbt docs — models & tests", "getdbt.com", "https://docs.getdbt.com", "The jaffle-shop example is your Week 8 starting point."),
      r("great-expectations-quickstart", "docs", "free", "Great Expectations — quickstart", "greatexpectations.io", "https://docs.greatexpectations.io", "Understand expectations vs dbt tests; know when to use each."),
      r("dbt-duckdb-local-project-walkthroughs", "video", "free", "dbt + DuckDB local project walkthroughs", "DataTalks.Club · YouTube", "https://www.youtube.com/@DataTalksClub", "Zoomcamp sessions on dbt — watch at 1.5× while your environment is open."),
    ],
  },
  {
    n: 8,
    phase: "P1",
    title: "PROJECT 1 — Ship the ELT pipeline",
    theory: 2,
    practice: 11,
    topics: [
      "Two real sources → raw layer",
      "dbt staging + marts, tests green",
      "Airflow DAG: schedule, retries, backfill",
      "README with architecture diagram",
      "Preview: what Kafka adds later",
    ],
    project: "p1",
    resources: [
      r("de-zoomcamp-student-project-gallery", "repo", "free", "DE Zoomcamp — student project gallery", "DataTalks.Club · GitHub", "https://github.com/DataTalksClub/data-engineering-zoomcamp", "Browse past cohort projects to calibrate scope (yours can be smaller)."),
      r("kafka-101-streaming-preview", "course", "free", "Kafka 101 (streaming preview)", "Confluent Developer", "https://developer.confluent.io", "Free courses — do lesson 1 only, to know what batch vs streaming means."),
      r("airflow-best-practices", "docs", "free", "Airflow Best Practices", "airflow.apache.org", "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html", "Apply the idempotency & retry patterns from the docs."),
    ],
    milestone: "PROJECT 1 shipped — ELT pipeline",
  },

  // ── P2 ────────────────────────────────────────────────────────────────────
  {
    n: 9,
    phase: "P2",
    title: "ML fundamentals & the learning loop",
    theory: 6,
    practice: 6,
    topics: [
      "Supervised framing, train/val/test",
      "Overfitting, leakage, baselines",
      "Metrics: ROC, PR, RMSE, calibration",
      "Choosing the smallest sufficient model",
    ],
    resources: [
      r("machine-learning-specialization", "course", "freemium", "Machine Learning Specialization", "Andrew Ng · Coursera", "https://www.coursera.org/specializations/machine-learning-introduction", "Free to audit (paid certificate optional). Course 1 suffices for theory."),
      r("ml-crash-course", "course", "free", "ML Crash Course", "Google Developers", "https://developers.google.com/machine-learning/crash-course", "Self-paced, refreshers + interactive exercises — great for a JS dev new to ML."),
      r("mlu-explain-visual-explainers", "post", "free", "MLU-Explain — visual explainers", "Google · mlu-explain.github.io", "https://mlu-explain.github.io", "Beautiful interactive posts: ROC, bias-variance, cross-validation."),
      r("scikit-learn-user-guide-model-selection", "docs", "free", "scikit-learn User Guide — model selection", "scikit-learn.org", "https://scikit-learn.org/stable/model_selection.html", "Read model_selection + metrics sections with a notebook open."),
      r("introduction-to-statistical-learning-python", "book", "free", "An Introduction to Statistical Learning (with Python)", "James, Witten, Hastie, Tibshirani & Taylor — free PDF", "https://www.statlearning.com/", "The classic, readable textbook; the Python edition has labs."),
    ],
  },
  {
    n: 10,
    phase: "P2",
    title: "scikit-learn end-to-end",
    theory: 5,
    practice: 8,
    topics: [
      "Pipeline + ColumnTransformer",
      "Cross-validation strategy",
      "Hyperparameter search (Grid/Random/Optuna)",
      "Feature preprocessing done right",
    ],
    resources: [
      r("kaggle-learn-intro-intermediate-ml", "course", "free", "Kaggle Learn — Intro & Intermediate ML", "Kaggle", "https://www.kaggle.com/learn/intro-to-machine-learning", "Two short micro-courses (Intro, then Intermediate); do them on real datasets."),
      r("statquest-ml-fundamentals-playlist", "video", "free", "StatQuest — ML fundamentals (video index)", "Josh Starmer", "https://statquest.org/video-index/", "The clearest free explanations of every model you'll meet."),
      r("hands-on-ml-3rd-ed-free-notebooks", "book", "paid", "Hands-On ML (3rd ed.) + free notebooks", "Aurélien Géron — O'Reilly", "https://github.com/ageron/handson-ml3", "Book is paid; all notebooks are free — ch. 1–2 are this week."),
      r("handson-ml3-notebooks", "repo", "free", "handson-ml3 notebooks", "ageron · GitHub", "https://github.com/ageron/handson-ml3", "Run the end-to-end housing notebook instead of reading the chapter passively."),
    ],
  },
  {
    n: 11,
    phase: "P2",
    title: "Trees, ensembles & explainability",
    theory: 5,
    practice: 7,
    topics: [
      "Decision trees → random forests",
      "Gradient boosting: XGBoost / LightGBM",
      "Class imbalance strategies",
      "SHAP values for explanations",
    ],
    resources: [
      r("statquest-xgboost-series", "video", "free", "StatQuest — XGBoost series", "Josh Starmer · YouTube", "https://www.youtube.com/watch?v=OtD8wVaFm6E", "Part 1 + Part 2 give real intuition for boosting."),
      r("xgboost-parameter-tuning-notes", "docs", "free", "XGBoost — parameter tuning notes", "xgboost docs", "https://xgboost.readthedocs.io/en/stable/tutorials/param_tuning.html", "Apply early stopping + the recommended tuning order."),
      r("shap-explainers", "docs", "free", "SHAP — explainers", "shap docs", "https://shap.readthedocs.io", "TreeExplainer + summary plots; hiring managers love explainability."),
      r("kaggle-learn-feature-engineering", "course", "free", "Kaggle Learn — Feature Engineering", "Kaggle", "https://www.kaggle.com/learn/feature-engineering", "Mutual information, target encoding, clipping — practical wins."),
    ],
  },
  {
    n: 12,
    phase: "P2",
    title: "Unsupervised, EDA craft & storytelling",
    theory: 5,
    practice: 7,
    topics: [
      "k-means, hierarchical, DBSCAN",
      "PCA / UMAP projections",
      "EDA notebooks that tell a story",
      "Chart choices that survive review",
    ],
    resources: [
      r("statquest-pca-step-by-step", "video", "free", "StatQuest — PCA step-by-step", "Josh Starmer · YouTube", "https://www.youtube.com/watch?v=FgakZw6K1QQ", "Step-by-step PCA; the same channel has short videos on k-means and clustering."),
      r("scikit-learn-clustering-guide", "docs", "free", "scikit-learn — clustering guide", "scikit-learn.org", "https://scikit-learn.org/stable/modules/clustering.html", "The clustering user-guide page compares algorithms with plots."),
      r("kaggle-learn-data-visualization", "course", "free", "Kaggle Learn — Data Visualization", "Kaggle", "https://www.kaggle.com/learn/data-visualization", "Free micro-course on distributions & relationships."),
      r("python-for-data-analysis-eda-chapters", "book", "free", "Python for Data Analysis — EDA chapters", "Wes McKinney", "https://wesmckinney.com/book/", "Ch. 9 plotting & aggregation patterns."),
    ],
  },
  {
    n: 13,
    phase: "P2",
    title: "Experiment tracking & model serving",
    theory: 5,
    practice: 8,
    topics: [
      "MLflow tracking, artifacts, registry",
      "FastAPI: request validation, pydantic",
      "Serving patterns: batch vs online",
      "Logging & healthchecks",
    ],
    resources: [
      r("mlflow-quickstart-tracking", "docs", "free", "MLflow — Quickstart + Tracking", "mlflow.org", "https://mlflow.org", "Run the UI locally; log params/metrics for every Week-11 model."),
      r("fastapi-tutorial-user-guide", "docs", "free", "FastAPI — Tutorial (User Guide)", "fastapi.tiangolo.com", "https://fastapi.tiangolo.com", "The best-written framework docs anywhere; do it hands-on."),
      r("made-with-ml-design-serve-lessons", "course", "free", "Made With ML — design & serve lessons", "Goku Mohandas", "https://madewithml.com", "Free, production-minded ML course — skim design/serve lessons now, revisit in P4."),
      r("chip-huyen-ml-systems-design-posts", "post", "free", "Chip Huyen — ML systems design posts", "huyenchip.com", "https://huyenchip.com", "Read one post on model serving/training loops; her thinking frames interviews."),
    ],
  },
  {
    n: 14,
    phase: "P2",
    title: "PROJECT 2 — Ship the ML model API",
    theory: 2,
    practice: 10,
    topics: [
      "One-command reproducible training",
      "Dockerized FastAPI service",
      "Model card + metrics report",
      "CI: lint, tests, image build",
    ],
    project: "p2",
    resources: [
      r("handson-ml3-end-to-end-project-reference", "repo", "free", "handson-ml3 — end-to-end project reference", "ageron · GitHub", "https://github.com/ageron/handson-ml3", "Compare your pipeline structure against his notebooks."),
      r("made-with-ml-mlops-lessons-preview", "course", "free", "Made With ML — MLOps lessons preview", "Goku Mohandas", "https://madewithml.com", "Testing & serving lessons map 1:1 to this project's checklist."),
      r("mlflow-models-serving", "docs", "free", "MLflow — Models & serving", "mlflow.org", "https://mlflow.org", "Log the registry transition: staging → production."),
    ],
    milestone: "PROJECT 2 shipped — ML model API",
  },

  // ── P3 ────────────────────────────────────────────────────────────────────
  {
    n: 15,
    phase: "P3",
    title: "How transformers & LLMs actually work",
    theory: 7,
    practice: 7,
    topics: [
      "Tokens & embeddings",
      "Attention, conceptually and math-light",
      "Pretraining vs fine-tuning vs inference",
      "Context windows & limits",
    ],
    resources: [
      r("intro-to-large-language-models", "video", "free", "Intro to Large Language Models", "Andrej Karpathy · YouTube", "https://www.youtube.com/watch?v=zjkBMFhNj_g", "1-hour talk — the single best orientation to LLMs."),
      r("transformers-the-tech-behind-llms-ch-5", "video", "free", "Transformers, the tech behind LLMs (Ch. 5)", "3Blue1Brown · YouTube", "https://www.youtube.com/watch?v=wjZofJX0v4M", "Visual attention intuition; follow with the Chapter 6 lesson below."),
      r("attention-in-transformers-step-by-step-ch-6", "post", "free", "Attention in transformers, step-by-step (Ch. 6)", "3Blue1Brown lesson page", "https://www.3blue1brown.com/lessons/attention", "Interactive written version of the attention video."),
      r("the-illustrated-transformer", "post", "free", "The Illustrated Transformer", "Jay Alammar", "https://jalammar.github.io/illustrated-transformer/", "The classic annotated-diagrams post; read after the videos."),
      r("llm-course-chapters-1-3", "course", "free", "LLM Course — chapters 1–3", "Hugging Face", "https://huggingface.co/learn/llm-course/chapter1/1", "Tokenizers & models hands-on with the HF stack."),
      r("karpathy-gpt-tokenizer", "video", "free", "Let's build the GPT Tokenizer", "Andrej Karpathy", "https://www.youtube.com/watch?v=zduSFxRajkE", "Builds BPE from scratch and shows why tokenization causes so many LLM quirks."),
    ],
  },
  {
    n: 16,
    phase: "P3",
    title: "Build a GPT from scratch",
    theory: 6,
    practice: 8,
    topics: [
      "Bigram → self-attention → transformer block",
      "Training loop & sampling",
      "Word2Vec vs contextual embeddings",
      "What 'pretraining data' really is",
    ],
    resources: [
      r("let-s-build-gpt-from-scratch-in-code-spelled-out", "video", "free", "Let's build GPT: from scratch, in code, spelled out", "Andrej Karpathy · YouTube", "https://www.youtube.com/watch?v=kCc8FmEb1nY", "Type along — you will actually train a small GPT."),
      r("nn-zero-to-hero-code-exercises", "repo", "free", "nn-zero-to-hero (code + exercises)", "karpathy · GitHub", "https://github.com/karpathy/nn-zero-to-hero", "Repo for the video series with exercise notebooks."),
      r("deep-dive-into-llms-like-chatgpt", "video", "free", "Deep Dive into LLMs like ChatGPT", "Andrej Karpathy · YouTube", "https://www.youtube.com/watch?v=7xTGNNLPyMI", "2025 follow-up: data, pretraining, RLHF, hallucinations — 3.5 h well spent."),
      r("build-a-large-language-model-from-scratch", "book", "paid", "Build a Large Language Model (From Scratch)", "Sebastian Raschka — Manning", "https://www.manning.com/books/build-a-large-language-model-from-scratch", "Book is paid; the full code is free — go as deep as time allows."),
      r("llms-from-scratch-free-code-repo", "repo", "free", "LLMs-from-scratch (free code repo)", "rasbt · GitHub", "https://github.com/rasbt/LLMs-from-scratch", "Chapter notebooks, quizzes, solutions — a free course in itself."),
      r("the-illustrated-word2vec", "post", "free", "The Illustrated Word2Vec", "Jay Alammar", "https://jalammar.github.io/illustrated-word2vec/", "Classical embeddings before contextual ones — closes the loop."),
      r("3b1b-neural-networks", "video", "free", "Neural networks (chapters 1–4)", "3Blue1Brown", "https://www.3blue1brown.com/topics/neural-networks", "What a network is, gradient descent and backprop — the best visual start."),
      r("micrograd-spelled-out-intro", "video", "free", "The spelled-out intro to neural networks and backpropagation: building micrograd", "Andrej Karpathy", "https://www.youtube.com/watch?v=VMj-3S1tku0", "Build autograd from scratch in 2.5 hours. Nothing will feel like magic afterwards."),
    ],
  },
  {
    n: 17,
    phase: "P3",
    title: "Prompt engineering & LLM APIs",
    theory: 6,
    practice: 8,
    topics: [
      "System prompts & role design",
      "Structured outputs / JSON mode",
      "Function calling & tool schemas",
      "Streaming, cost & latency knobs",
      "Prompt injection & the OWASP LLM Top 10",
    ],
    resources: [
      r("openai-cookbook", "repo", "free", "OpenAI Cookbook", "openai · GitHub", "https://github.com/openai/openai-cookbook", "Recipes for structured outputs, embeddings, streaming — copy-adapt freely."),
      r("prompt-engineering-interactive-tutorial", "repo", "free", "Prompt Engineering Interactive Tutorial", "Anthropic · GitHub", "https://github.com/anthropics/prompt-eng-interactive-tutorial", "9-part hands-on tutorial; the best free prompt course for engineers."),
      r("prompt-engineering-guide", "docs", "free", "Prompt Engineering Guide", "promptingguide.ai", "https://www.promptingguide.ai", "Comprehensive catalog: CoT, ReAct, RAG prompts — skim, keep as reference."),
      r("anthropic-docs-prompts-tool-use", "docs", "free", "Anthropic docs — prompts & tool use", "docs.anthropic.com", "https://docs.anthropic.com", "Model-agnostic patterns; the tool-use guide is excellent."),
      r("dlai-short-courses", "course", "free", "DLAI Short Courses", "DeepLearning.AI", "https://www.deeplearning.ai/short-courses/", "Free 1-hour courses: 'ChatGPT Prompt Engineering for Developers' + 'Building Systems'."),
      r("owasp-llm-top-10", "docs", "free", "OWASP Top 10 for LLM Applications", "OWASP GenAI Security Project", "https://genai.owasp.org/llm-top-10/", "The standard checklist of LLM application risks and mitigations."),
    ],
  },
  {
    n: 18,
    phase: "P3",
    title: "RAG fundamentals",
    theory: 6,
    practice: 8,
    topics: [
      "Chunking strategies & trade-offs",
      "Embeddings & similarity search",
      "pgvector / Chroma in practice",
      "Grounding answers with citations",
    ],
    resources: [
      r("rag-from-scratch-full-series", "video", "free", "Learn RAG From Scratch (full course)", "Lance Martin (LangChain) on freeCodeCamp", "https://www.youtube.com/watch?v=sVcwVQRHIc8", "The full course in one video: indexing, query rewriting, routing and re-ranking, step by step."),
      r("rag-from-scratch-code", "repo", "free", "rag-from-scratch (code)", "langchain-ai · GitHub", "https://github.com/langchain-ai/rag-from-scratch", "Notebooks matching the playlist — this becomes Project 3's skeleton."),
      r("pgvector-embeddings-in-postgres", "repo", "free", "pgvector — embeddings in Postgres", "pgvector · GitHub", "https://github.com/pgvector/pgvector", "Your DE skills pay off: vector search inside the Postgres you already run."),
      r("chroma-getting-started", "docs", "free", "Chroma — getting started", "trychroma.com", "https://www.trychroma.com", "The batteries-included local vector DB for fast prototyping."),
      r("hands-on-large-language-models-notebooks", "repo", "free", "Hands-On Large Language Models — notebooks", "Alammar & Grootendorst · GitHub", "https://github.com/HandsOnLLM/Hands-On-Large-Language-Models", "Free companion notebooks of the (paid) book — semantic search chapters."),
    ],
  },
  {
    n: 19,
    phase: "P3",
    title: "RAG advanced — hybrid search & reranking",
    theory: 5,
    practice: 8,
    topics: [
      "Hybrid: BM25 + dense retrieval",
      "Cross-encoder reranking",
      "Query rewriting & metadata filters",
      "Evaluating retrieval separately from generation",
      "Parsing PDFs & scans: OCR, layout and tables (Docling)",
    ],
    resources: [
      r("llm-zoomcamp", "course", "free", "LLM Zoomcamp", "DataTalks.Club · GitHub", "https://github.com/DataTalksClub/llm-zoomcamp", "Free 10-week course — the RAG + eval modules match this fortnight exactly."),
      r("patterns-for-building-llm-systems-for-product", "post", "free", "Patterns for Building LLM Systems for Product", "Eugene Yan", "https://eugeneyan.com/writing/llm-patterns/", "Amazon LLM applied scientist's field guide — patterns + trade-offs."),
      r("qdrant-articles-hybrid-search-filtering", "post", "free", "Qdrant articles — hybrid search & filtering", "qdrant.tech", "https://qdrant.tech/articles/", "Practical deep-dives on hybrid retrieval you can port to pgvector."),
      r("llamaindex-retrieval-modules", "docs", "free", "LlamaIndex — retrieval modules", "llamaindex.ai", "https://docs.llamaindex.ai", "Skim retrievers/rerankers; LlamaIndex names concepts cleanly."),
      r("docling", "repo", "free", "Docling", "docling-project (IBM Research)", "https://github.com/docling-project/docling", "Parse PDF, DOCX and more into Markdown/JSON with layout and tables — built for RAG."),
    ],
  },
  {
    n: 20,
    phase: "P3",
    title: "LLM evals & observability",
    theory: 6,
    practice: 7,
    topics: [
      "Golden sets & error analysis",
      "LLM-as-judge, rubrics, pairwise",
      "Tracing every call (cost/latency)",
      "Guardrails & refusal paths",
    ],
    resources: [
      r("your-ai-product-needs-evals", "post", "free", "Your AI Product Needs Evals", "Hamel Husain", "https://hamel.dev/blog/posts/evals/", "THE evals post — golden sets + error analysis workflow."),
      r("ai-evals-everything-you-need-to-know", "post", "free", "AI Evals: Everything You Need to Know", "Hamel Husain & Shreya Shankar", "https://hamel.dev/blog/posts/evals-faq/", "2026 mega-FAQ: retrieval, agents, judges — free distillation of their course."),
      r("ragas-rag-evaluation", "docs", "free", "Ragas — RAG evaluation", "ragas docs", "https://docs.ragas.io", "Faithfulness, answer-relevancy, context-precision metrics out of the box."),
      r("promptfoo-prompt-rag-test-runner", "tool", "free", "promptfoo — prompt & RAG test runner", "promptfoo.dev", "https://www.promptfoo.dev", "CLI evals in CI — wire your golden set into GitHub Actions."),
      r("ai-evals-for-engineers-pms", "course", "paid", "AI Evals for Engineers & PMs", "Hamel Husain & Shreya Shankar — Maven", "https://maven.com/parlance-labs/evals", "Paid cohort course; the free posts above cover ~80% of it."),
    ],
  },
  {
    n: 21,
    phase: "P3",
    title: "Agents, tools & MCP",
    theory: 6,
    practice: 7,
    topics: [
      "Workflows vs agents — when each wins",
      "ReAct loops, tool schemas, retries",
      "Model Context Protocol (MCP)",
      "Guardrails, budgets, human checkpoints",
    ],
    resources: [
      r("building-effective-agents", "post", "free", "Building Effective Agents", "Anthropic Engineering", "https://www.anthropic.com/engineering/building-effective-agents", "The canonical 'start simple' post — workflows before agents."),
      r("llm-powered-autonomous-agents", "post", "free", "LLM Powered Autonomous Agents", "Lilian Weng", "https://lilianweng.github.io/posts/2023-06-23-agent/", "The agent-system taxonomy post everyone cites."),
      r("12-factor-agents", "repo", "free", "12-Factor Agents", "humanlayer · GitHub", "https://github.com/humanlayer/12-factor-agents", "Production agent engineering distilled into 12 principles."),
      r("model-context-protocol", "docs", "free", "Model Context Protocol", "modelcontextprotocol.io", "https://modelcontextprotocol.io", "The open standard for tool/data connections — build one small MCP server."),
      r("agents-course", "course", "free", "Agents Course", "Hugging Face", "https://huggingface.co/learn/agents-course/unit0/introduction", "Free, hands-on: build agents with smolagents/LangGraph."),
      r("langgraph-orchestration-docs", "docs", "free", "LangGraph — orchestration docs", "LangChain", "https://langchain-ai.github.io/langgraph/", "Graph-based agent runtime; the human-in-the-loop guide matters."),
    ],
  },
  {
    n: 22,
    phase: "P3",
    title: "PROJECTS 3 & 4 — RAG assistant + agentic analyst",
    theory: 2,
    practice: 10,
    topics: [
      "RAG over your own 100+ docs",
      "Golden set ≥ 50 questions, scored",
      "Agent: text→SQL with guardrails",
      "Trace + cost dashboard",
    ],
    project: "p3",
    resources: [
      r("promptfoo-wire-evals-into-ci", "tool", "free", "promptfoo — wire evals into CI", "promptfoo.dev", "https://www.promptfoo.dev", "Run the golden set on every commit — the eval gate is the differentiator."),
      r("ragas-score-the-rag-pipeline", "docs", "free", "Ragas — score the RAG pipeline", "ragas docs", "https://docs.ragas.io", "Publish the metrics table in your README."),
      r("langgraph-tool-calling-hitl", "docs", "free", "LangGraph — tool calling & HITL", "LangChain", "https://langchain-ai.github.io/langgraph/", "Use for the analyst agent's plan → SQL → check loop."),
    ],
    milestone: "PROJECTS 3 + 4 shipped — RAG w/ evals · agentic analyst",
  },

  // ── P4 ────────────────────────────────────────────────────────────────────
  {
    n: 23,
    phase: "P4",
    title: "Multi-service containers & CI/CD",
    theory: 5,
    practice: 7,
    topics: [
      "Compose: app + DB + orchestrator",
      "GitHub Actions: test → build → push",
      "Multi-stage images, image size",
      "Secrets & environment promotion",
    ],
    resources: [
      r("docker-multi-stage-compose", "docs", "free", "Docker — multi-stage & compose", "docker.com", "https://docs.docker.com/build/building/multi-stage/", "Multi-stage builds for small images; the Compose docs cover multi-service networking."),
      r("github-actions-understanding-workflows", "docs", "free", "GitHub Actions — understanding workflows", "GitHub docs", "https://docs.github.com/en/actions", "Add a real pipeline to Projects 1–3 this week."),
      r("the-12-factor-app", "post", "free", "The 12-Factor App", "12factor.net", "https://12factor.net", "The config/build/release litmus test — 2 h, timeless."),
    ],
  },
  {
    n: 24,
    phase: "P4",
    title: "Cloud fundamentals — pick one provider",
    theory: 6,
    practice: 7,
    topics: [
      "IAM, least privilege, service accounts",
      "Object storage + lifecycle",
      "Managed Postgres, VMs vs Cloud Run",
      "Budgets & billing alarms on day 1",
    ],
    resources: [
      r("google-cloud-skills-boost-intro-paths", "course", "free", "Google Cloud Skills Boost — intro paths", "Google Cloud", "https://cloudskillsboost.google", "Free 'Cloud Digital Leader'-level paths + labs credits on signup."),
      r("aws-skill-builder-free-courses", "course", "free", "AWS Skill Builder — free courses", "AWS", "https://skillbuilder.aws", "Free tier courses: IAM, S3, cost basics."),
      r("terraform-tutorials-preview", "docs", "free", "Terraform tutorials (preview)", "HashiCorp Developer", "https://developer.hashicorp.com/terraform/tutorials", "Do 'Get Started' only — IaC deep-dive is Week 26."),
    ],
  },
  {
    n: 25,
    phase: "P4",
    title: "MLOps — registry, monitoring & drift",
    theory: 5,
    practice: 7,
    topics: [
      "Model registry & promotion flow",
      "Data drift vs concept drift",
      "Prediction monitoring & alerts",
      "Retraining triggers",
    ],
    resources: [
      r("mlops-zoomcamp", "course", "free", "MLOps Zoomcamp", "DataTalks.Club · GitHub", "https://github.com/DataTalksClub/mlops-zoomcamp", "Free 9-week course — do modules 1–4 (tracking, registry, orchestration, monitoring)."),
      r("mlflow-model-registry", "docs", "free", "MLflow — Model Registry", "mlflow.org", "https://mlflow.org", "Formalize the staging→production transition you improvised in P2."),
      r("evidently-drift-quality-reports", "tool", "freemium", "Evidently — drift & quality reports", "evidentlyai.com", "https://www.evidentlyai.com", "Open-source reports: data drift, target drift, output quality."),
      r("weights-biases-free-tier", "tool", "freemium", "Weights & Biases — free tier", "W&B", "https://wandb.ai/site", "Alternative tracker; sweeps are a nice MLflow contrast."),
    ],
  },
  {
    n: 26,
    phase: "P4",
    title: "Self-hosting LLMs, IaC & cost control",
    theory: 5,
    practice: 7,
    topics: [
      "Quantization & local inference (Ollama)",
      "vLLM: serving with throughput",
      "Terraform basics: one real stack",
      "Cost model: $/query, $/GB, $/month",
      "Fine-tuning basics: when to, and LoRA/QLoRA",
    ],
    resources: [
      r("ollama-local-llms", "tool", "free", "Ollama — local LLMs", "ollama.com", "https://ollama.com", "Run Llama/Qwen locally in one command; embed + chat via API."),
      r("vllm-production-llm-serving", "docs", "free", "vLLM — production LLM serving", "vLLM docs", "https://docs.vllm.ai", "PagedAttention, batching — the 'how do we serve 1M users' story."),
      r("terraform-get-started-tutorials", "docs", "free", "Terraform — Get Started tutorials", "HashiCorp Developer", "https://developer.hashicorp.com/terraform/tutorials", "Provision your Week-24 resources as code this time."),
      r("simon-willison-s-blog", "post", "free", "Simon Willison's blog", "simonwillison.net", "https://simonwillison.net", "Daily LLM-engineering commentary — subscribe; interview gold."),
      r("ai-engineering-2025", "book", "paid", "AI Engineering (2025)", "Chip Huyen — O'Reilly", "https://huyenchip.com", "The current standard AI-engineering book (paid); her site hosts free essays."),
      r("visual-guide-to-quantization", "post", "free", "A Visual Guide to Quantization", "Maarten Grootendorst", "https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-quantization", "From number formats to GPTQ and GGUF, with diagrams."),
      r("unsloth-docs", "docs", "free", "Unsloth — fine-tuning guide", "Unsloth", "https://docs.unsloth.ai/", "Fast, memory-efficient LoRA/QLoRA with free Colab notebooks."),
    ],
    milestone: "Résumé v1 + LinkedIn refreshed (job-hunt runway starts)",
  },
  {
    n: 27,
    phase: "P4",
    title: "PROJECT 5 — Ship one project to the cloud",
    theory: 2,
    practice: 10,
    topics: [
      "Public HTTPS endpoint + domain",
      "CI/CD: push → deploy",
      "Monitoring dashboard + alert",
      "Runbook + monthly cost sheet",
    ],
    project: "p5",
    resources: [
      r("github-actions-deployment-recipes", "docs", "free", "GitHub Actions — deployment recipes", "GitHub docs", "https://docs.github.com/en/actions", "Reuse the Week-23 pipeline, extend with deploy job."),
      r("evidently-monitor-the-live-service", "tool", "free", "Evidently — monitor the live service", "evidentlyai.com", "https://www.evidentlyai.com", "Schedule drift reports against production traffic."),
    ],
    milestone: "PROJECT 5 shipped — deployed & monitored on cloud",
  },

  // ── P5 ────────────────────────────────────────────────────────────────────
  {
    n: 28,
    phase: "P5",
    title: "Capstone kickoff & interview warm-up",
    theory: 3,
    practice: 5,
    topics: [
      "Capstone scope + success metrics",
      "Architecture doc on one page",
      "SQL & DE interview drills",
      "Applications: first 5 sent",
    ],
    resources: [
      r("system-design-primer", "repo", "free", "System Design Primer", "donnemartin · GitHub", "https://github.com/donnemartin/system-design-primer", "Free system-design prep — skim data-layer chapters."),
      r("leetcode-database-problems", "practice", "freemium", "LeetCode — database problems", "LeetCode", "https://leetcode.com/problemset/database/", "Free SQL interview set; 2/day from now on."),
      r("de-cookbook-interviewing-section", "repo", "free", "DE Cookbook — interviewing section", "Andreas Kretz · GitHub", "https://github.com/andkret/Cookbook", "Real DE interview questions collected from the field."),
      r("neetcode-coding-roadmap", "tool", "freemium", "NeetCode — coding roadmap", "neetcode.io", "https://neetcode.io", "Free roadmap; for AI/data roles do arrays, hashmaps, two-pointers only."),
    ],
    milestone: "Capstone scoped · first applications out",
  },
  {
    n: 29,
    phase: "P5",
    title: "Capstone build — sprint 1 (core)",
    theory: 2,
    practice: 6,
    topics: [
      "Data → model → API skeleton",
      "Baselines before fancy parts",
      "Weekly demo commit habit",
    ],
    resources: [
      r("made-with-ml-repository-layout-reference", "course", "free", "Made With ML — repository layout reference", "Goku Mohandas", "https://madewithml.com", "Keep your capstone repo organized like a production project."),
      r("ai-evals-faq-eval-plan-for-the-capstone", "post", "free", "AI Evals FAQ — eval plan for the capstone", "Hamel & Shreya", "https://hamel.dev/blog/posts/evals-faq/", "Design the eval harness NOW, not after the demo."),
    ],
  },
  {
    n: 30,
    phase: "P5",
    title: "Capstone build — sprint 2 (evals + deploy) & portfolio polish",
    theory: 2,
    practice: 6,
    topics: [
      "Wire evals + deploy",
      "README that sells: problem → demo → metrics",
      "Pin repos, profile README, demo GIFs",
    ],
    resources: [
      r("latent-space-the-ai-engineer-publication", "post", "free", "Latent Space — the AI Engineer publication", "swyx & friends", "https://latent.space/", "Read 'The Rise of the AI Engineer' + recent issues — vocabulary for interviews."),
      r("how-to-build-a-career-in-ai-free-ebook", "post", "free", "How to Build a Career in AI (free ebook)", "Andrew Ng — DeepLearning.AI", "https://info.deeplearning.ai/how-to-build-a-career-in-ai-book", "41-page free book: portfolio & project strategy — read before writing your pitch."),
      r("the-data-engineering-podcast", "podcast", "free", "The Data Engineering Podcast", "Tobias Macey", "https://www.dataengineeringpodcast.com", "Interviews on real stacks — great for architecture vocabulary."),
      r("the-batch", "post", "free", "The Batch", "DeepLearning.AI", "https://www.deeplearning.ai/the-batch/", "Weekly AI newsletter to stay current through interviews."),
    ],
  },
  {
    n: 31,
    phase: "P5",
    title: "Capstone ship & mock interviews",
    theory: 2,
    practice: 5,
    topics: [
      "Demo video ≤ 3 minutes",
      "Mocks: SQL, ML, LLM system design, STAR",
      "Referral outreach (10+ people)",
    ],
    resources: [
      r("leetcode-db-keep-the-streak", "practice", "freemium", "LeetCode DB — keep the streak", "LeetCode", "https://leetcode.com/problemset/database/", "Maintain 2 problems/day until offers."),
      r("system-design-primer-drill-the-data-layer", "repo", "free", "System Design Primer — drill the data layer", "GitHub", "https://github.com/donnemartin/system-design-primer", "Practice out loud: design 'analytics for a RAG product'."),
      r("ai-evals-faq-mock-question-source", "post", "free", "AI Evals FAQ — mock-question source", "Hamel & Shreya", "https://hamel.dev/blog/posts/evals-faq/", "Turn its checklists into your own LLM system-design answers."),
    ],
    milestone: "Capstone demo out · mock interviews done",
  },
  {
    n: 32,
    phase: "P5",
    title: "Retro, launch & the next 90 days",
    theory: 2,
    practice: 5,
    topics: [
      "Portfolio site / one-page case studies",
      "LinkedIn posts announcing projects",
      "Retro + next-90-days plan",
      "Applications at full cadence (8+/week)",
    ],
    resources: [
      r("levels-fyi-calibrate-your-ask", "tool", "free", "Levels.fyi — calibrate your ask", "levels.fyi", "https://www.levels.fyi/", "Salary data for AI/data roles in your market before negotiating."),
      r("how-to-build-a-career-in-ai-re-read-ch-on-jobs", "post", "free", "How to Build a Career in AI — re-read ch. on jobs", "Andrew Ng", "https://info.deeplearning.ai/how-to-build-a-career-in-ai-book", "Networking & interview chapters, applied."),
      r("the-batch-interview-season-signals", "post", "free", "The Batch — interview-season signals", "DeepLearning.AI", "https://www.deeplearning.ai/the-batch/", "Track model releases you may be quizzed on."),
    ],
    milestone: "PORTFOLIO LAUNCHED — 6 projects live · applications running",
  },
];

export const TOTAL_HOURS = WEEKS.reduce((s, w) => s + w.theory + w.practice, 0);
export const TOTAL_RESOURCES = WEEKS.reduce((s, w) => s + w.resources.length, 0);

// Two resources sharing an id would share one checkbox — fail fast instead.
{
  const seen = new Set<string>();
  for (const res of WEEKS.flatMap((w) => w.resources)) {
    if (seen.has(res.id)) throw new Error(`Duplicate resource id in plan-data: "${res.id}"`);
    seen.add(res.id);
  }
}
