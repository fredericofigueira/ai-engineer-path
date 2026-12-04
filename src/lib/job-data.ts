export interface JobItem {
  id: string;
  title: string;
  detail: string;
  when: string;
}

export const JOB_TIMELINE: JobItem[] = [
  {
    id: "j1",
    title: "Résumé v1 + LinkedIn refresh",
    detail:
      "Rewrite around projects, not history: 'Built an ELT pipeline processing X rows daily' beats 'responsible for backend'. One page, metrics everywhere.",
    when: "Week 26",
  },
  {
    id: "j2",
    title: "GitHub profile + pinned repos",
    detail:
      "Profile README, 6 pinned repos with demo GIFs in the first screen of each README. Hiring managers spend < 60 s per repo.",
    when: "Weeks 26–30",
  },
  {
    id: "j3",
    title: "Target list + referral outreach",
    detail:
      "List 30 companies hiring AI/Data engineers; find 20 warm contacts (ex-colleagues, community). Referrals convert ~5× better than cold applications.",
    when: "Weeks 26–28",
  },
  {
    id: "j4",
    title: "Applications at cadence",
    detail:
      "Start Week 28: 5/week → 8/week by Week 32. Track every application in the Excel tracker (status, contact, follow-up date).",
    when: "Weeks 28–32+",
  },
  {
    id: "j5",
    title: "Mock interviews",
    detail:
      "4 sessions: SQL live-coding, ML theory, LLM system design, behavioral STAR. Use peers or community channels — feedback loop matters more than volume.",
    when: "Week 31",
  },
  {
    id: "j6",
    title: "Launch & negotiate",
    detail:
      "Portfolio post, LinkedIn project announcements, salary calibration before the first call. Two offers in hand is the best negotiating position.",
    when: "Week 32+",
  },
];

export const JOB_CHECKLIST = [
  "Résumé v1 rewritten around projects",
  "LinkedIn headline + About + Featured updated",
  "GitHub profile README + 6 pinned repos",
  "Two case-study write-ups (P3 RAG + capstone)",
  "Demo GIF / video for every project",
  "Target list: 30 companies saved",
  "Referral contact list: 20 people",
  "Application tracker sheet in daily use",
  "SQL drill streak ≥ 2 problems/day",
  "4 mock interviews completed",
  "Salary band researched on Levels.fyi",
  "Elevator pitch (90 s) rehearsed",
];

export interface Book {
  title: string;
  author: string;
  cost: "paid" | "free";
  why: string;
  url?: string;
  freeCompanion?: string;
}

export const BOOKS: Book[] = [
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    cost: "paid",
    why: "The single most-cited book in data interviews — replication, partitioning, stream processing.",
    url: "https://dataintensive.net",
  },
  {
    title: "Hands-On Machine Learning (3rd ed.)",
    author: "Aurélien Géron",
    cost: "paid",
    why: "Best practical ML book; buy it if you prefer paper, or work through the free notebooks.",
    url: "https://github.com/ageron/handson-ml3",
    freeCompanion: "All notebooks free on GitHub",
  },
  {
    title: "AI Engineering (2025)",
    author: "Chip Huyen",
    cost: "paid",
    why: "THE book for your target role — building apps on foundation models, evals to deployment.",
    url: "https://huyenchip.com",
  },
  {
    title: "Designing Machine Learning Systems",
    author: "Chip Huyen",
    cost: "paid",
    why: "MLOps thinking in one volume; perfect between P2 and P4.",
    url: "https://huyenchip.com",
  },
  {
    title: "Build a Large Language Model (From Scratch)",
    author: "Sebastian Raschka",
    cost: "paid",
    why: "If Week 16 hooks you, this goes much deeper. Code is free either way.",
    url: "https://www.manning.com/books/build-a-large-language-model-from-scratch",
    freeCompanion: "Full code repo free: github.com/rasbt/LLMs-from-scratch",
  },
  {
    title: "Hands-On Large Language Models",
    author: "Jay Alammar & Maarten Grootendorst",
    cost: "paid",
    why: "Visual, practical LLM engineering; the illustrated style you already met in Week 15.",
    url: "https://github.com/HandsOnLLM/Hands-On-Large-Language-Models",
    freeCompanion: "Companion notebooks free on GitHub",
  },
  {
    title: "Data Pipelines with Apache Airflow",
    author: "Harenslak & de Ruiter",
    cost: "paid",
    why: "Deep Airflow reference for Weeks 6–8; Manning MEAP/second edition covers Airflow 3.",
    url: "https://www.manning.com/books/data-pipelines-with-apache-airflow",
  },
  {
    title: "The Data Warehouse Toolkit (3rd ed.)",
    author: "Ralph Kimball",
    cost: "paid",
    why: "Dimensional modeling canon — skim the modeling chapters in Week 3.",
    url: "https://www.kimballgroup.com",
    freeCompanion: "kimballgroup.com hosts free technique articles",
  },
  {
    title: "How to Build a Career in AI",
    author: "Andrew Ng",
    cost: "free",
    why: "41-page free ebook on project selection, portfolio and networking — read in Week 30.",
    url: "https://info.deeplearning.ai/how-to-build-a-career-in-ai-book",
  },
];

export const COMMUNITY: { name: string; desc: string; url: string; kind: string }[] = [
  {
    name: "Latent Space",
    desc: "Newsletter + podcast that defined the 'AI engineer' role. Weekly signal, no noise.",
    url: "https://latent.space/",
    kind: "Newsletter · Podcast",
  },
  {
    name: "The Batch",
    desc: "Andrew Ng's weekly AI newsletter — the minimum viable staying-current habit.",
    url: "https://www.deeplearning.ai/the-batch/",
    kind: "Newsletter",
  },
  {
    name: "Simon Willison's blog",
    desc: "Daily practical LLM engineering notes; his 'AI engineering' tag is a course in itself.",
    url: "https://simonwillison.net",
    kind: "Blog",
  },
  {
    name: "r/dataengineering",
    desc: "The most active DE community — project feedback, tool debates, interview threads.",
    url: "https://www.reddit.com/r/dataengineering/",
    kind: "Community",
  },
  {
    name: "The Data Engineering Podcast",
    desc: "Weekly deep interviews on real production stacks; listen during commutes.",
    url: "https://www.dataengineeringpodcast.com",
    kind: "Podcast",
  },
  {
    name: "DataTalks.Club",
    desc: "Slack community behind the Zoomcamps — cohorts, mock interviews, project galleries.",
    url: "https://www.youtube.com/@DataTalksClub",
    kind: "Community · Courses",
  },
];

export const SALARY_URL = "https://www.levels.fyi/";
