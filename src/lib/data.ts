// Single source of truth. Every claim below is either verifiable from a
// linked repo / live site, or written as method (how it was evaluated),
// never as an unmeasured metric.

export const CONTACT = {
  name: "Ziyan Patel",
  role: "Applied AI / Machine Learning Engineer",
  email: "ziyanpatel10t@gmail.com",
  phone: "+91 7841942343",
  github: "https://github.com/iannzee",
  // TODO(Boss): paste your exact LinkedIn profile URL here and the
  // LinkedIn buttons appear automatically in hero + footer.
  linkedin: "",
  portfolio: "https://ziyanportfolio.vercel.app/",
  resumePath: "/resume.pdf",
  location: "Hyderabad, India",
  availability: "Open to ML/AI internships · Hyderabad or remote",
  cgpa: "8.5",
} as const;

export type ProjectStatus = "LIVE" | "ONGOING" | "COMPLETE";

export interface Project {
  id: string;
  index: string;
  title: string;
  status: ProjectStatus;
  statusLabel: string;
  problem: string;
  architecture: string[];
  pipeline: string[];
  stack: string[];
  /** Verifiable proof points only: live counts, method, or repo facts. */
  proof: string[];
  learned: string;
  hardest: string;
  image: string;
  imageAlt: string;
  live?: string;
  liveLabel?: string;
  github?: string;
  githubLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "knightlearn",
    index: "M.01",
    title: "KnightLearn AI — Founder & Developer (Flagship)",
    status: "LIVE",
    statusLabel: "LIVE · FREE",
    problem:
      "Founder and developer of a free visual-learning app that teaches ML/AI from zero to interview-ready, built for my own preparation and for friends starting from zero like me. Founder credit is shown on the landing and login pages and links back to this portfolio.",
    architecture: [
      "216 lessons in 14 phases in a fixed sequence: Foundations, Python, Maths for ML, SQL, Data Science, DSA, ML, Deep Learning, NLP, GenAI, LLM Evaluation, Production Software Engineering, Forward Deployed Engineering, Interview — each lesson has a quiz, an exercise, and resources.",
      "Accounts with saved progress (Google/GitHub/email/guest), XP, streaks, daily quests, friends leaderboard, certificates, revision flashcards, an in-browser Python/SQL code runner, an Ask Nexus AI tutor, and a guided Nexus-character tutorial for new users.",
      "Owner-only Personal Space (server-verified) with interview-preparation material, a private GitHub Streak tab, and an Active Users view; private content is never in the public bundle.",
    ],
    pipeline: ["PYTHON", "MATHS", "SQL", "DATA SCI", "DSA", "ML", "DL", "NLP", "GENAI", "EVAL", "PRODUCTION", "FDE", "INTERVIEW"],
    stack: ["JavaScript", "Supabase", "Vercel", "Gemini API", "PWA"],
    proof: [
      "Live and free to try — no card, guest entry works",
      "216 lessons · 14 phases · 134 curated resources (count them in the app)",
      "Guided tutorial, founder credit on landing/login, and owner-only Personal Space with Active Users",
      "Pre-launch audit done: private material blocked publicly, AI chat rate-limited, password reset, deep-links",
    ],
    learned:
      "Shipping is a skill: sequence, saved progress, and honest empty/error states matter as much as content. I also learned to audit my own app like a tester before calling it done.",
    hardest:
      "The AI tutor silently failed because the Gemini model it called had been shut down. Fixing it meant reading the real error, switching models with a fallback, and verifying live — not trusting that a pasted key means it works.",
    image: "/projects/knightlearn.svg",
    imageAlt: "KnightLearn AI learning path with 14 phases from Foundations to Interview",
    live: "https://ml-ai-visualized.vercel.app/",
    liveLabel: "Live demo — ml-ai-visualized.vercel.app",
  },
  {
    id: "bis-sahayta",
    index: "M.02",
    title: "BIS Sahayta — AI Assistant for Indian Standards",
    status: "COMPLETE",
    statusLabel: "COMPLETE · REPO PUBLIC",
    problem:
      "A RAG assistant that answers questions on Indian Standards (BIS) and BIS services, and shows where each answer came from instead of just trusting the model.",
    architecture: [
      "Runs on Llama 3 locally through Ollama, with a FAISS index for retrieval. Works offline — no paid APIs, no data leaving the machine.",
      "Handles multiple languages, walks non-technical users through their query step by step, and remembers the conversation between turns.",
    ],
    pipeline: ["QUERY", "EMBED", "FAISS RETRIEVE", "LLAMA 3", "CITED ANSWER"],
    stack: ["Python", "FastAPI", "Llama 3", "Ollama", "FAISS", "RAG"],
    proof: [
      "Public repo — read the code and README yourself",
      "Answers carry source citations, so a wrong answer is checkable",
      "No latency/uptime numbers claimed: I have not benchmarked it formally yet",
    ],
    learned:
      "In RAG, retrieval quality decides answer quality. Citations are not decoration — they are how the user (and I) can verify the model.",
    hardest:
      "Making an offline local model useful for non-technical users: guided query flow and multilingual replies, without any paid API to fall back on.",
    image: "/projects/bis-sahayta.svg",
    imageAlt: "BIS Sahayta RAG pipeline: query, embed, FAISS retrieve, Llama 3, cited answer",
    github: "https://github.com/iannzee/BIS-Sahayta",
    githubLabel: "Repo — iannzee/BIS-Sahayta",
  },
  {
    id: "forecasting",
    index: "M.03",
    title: "Sales & Demand Forecasting for Businesses",
    status: "COMPLETE",
    statusLabel: "COMPLETE · REPO PUBLIC",
    problem:
      "Predicts sales from historical data using calendar features, lags, and moving averages, so the numbers can feed into inventory and planning decisions.",
    architecture: [
      "Train/test split follows the timeline (no peeking at future data), with XGBoost doing the regression.",
      "Evaluated on MAE, RMSE, and MAPE — so you see both the absolute error and the error as a share of demand.",
    ],
    pipeline: ["HIST DATA", "FEATURE LAG", "CAL/MA", "XGBOOST", "MAE·RMSE·MAPE"],
    stack: ["Python", "XGBoost", "Time-Series Analysis"],
    proof: [
      "Public repo with the full pipeline",
      "Chronological split — the honest way to test a forecast",
      "Three error metrics reported together, not one cherry-picked score",
    ],
    learned:
      "Leakage is the silent killer in forecasting: lag features must only use the past, and the split must respect time or the score is a lie.",
    hardest:
      "Feature engineering without leakage — building lag and moving-average features that a real business could actually compute on prediction day.",
    image: "/projects/forecasting.svg",
    imageAlt: "Forecasting pipeline: historical data, lag features, XGBoost, error metrics",
    github: "https://github.com/iannzee/Sales-Demand-Forecasting-for-Businesses-",
    githubLabel: "Repo — Sales-Demand-Forecasting",
  },
  {
    id: "resume-screening",
    index: "M.04",
    title: "Resume & Candidate Screening System",
    status: "COMPLETE",
    statusLabel: "COMPLETE · REPO PUBLIC",
    problem:
      "Reads resumes, pulls out the skills, and matches candidates against a job's requirements — automating the first pass through a big pile of applications.",
    architecture: [
      "Scores role fit using TF-IDF cosine similarity on the text, plus a straight count of overlapping skills against the job description.",
      "Also flags skill gaps and ranks the candidates, so it is easy to see why someone scored the way they did.",
    ],
    pipeline: ["RESUME SET", "NLTK/SPACY", "TF-IDF", "COSINE+OVERLAP", "RANK/QA"],
    stack: ["Python", "NLP", "NLTK", "spaCy", "TF-IDF"],
    proof: [
      "Public repo — scoring code is readable end to end",
      "Explainable score: similarity + skill overlap + named gaps",
      "Known limit, stated plainly: keyword matching can be gamed and can carry bias — it assists a human, it does not decide",
    ],
    learned:
      "TF-IDF rewards rare, specific words and discounts common ones — that is why it works for skill matching, and also why synonyms can fool it.",
    hardest:
      "Skill extraction from messy resume text: the same skill is written ten different ways, so normalisation matters more than the model.",
    image: "/projects/screening.svg",
    imageAlt: "Resume screening pipeline: resumes, NLP, TF-IDF, cosine similarity, ranking",
    github: "https://github.com/iannzee/Resume-Candidate-Screening-System-ML-NLP-",
    githubLabel: "Repo — Resume-Candidate-Screening",
  },
  {
    id: "nexus",
    index: "M.05",
    title: "NEXUS — AI Personal Assistant",
    status: "ONGOING",
    statusLabel: "ONGOING · IN PROGRESS",
    problem:
      "A personal assistant built as small, separate pieces — intent detection, tool routing, and LLM replies — instead of one giant prompt trying to do everything.",
    architecture: [
      "Keeps a short-term memory of the conversation so multi-turn tasks stay coherent.",
      "Tools are picked based on detected intent: web search, file handling, and task execution are each their own module, so they can be tested in isolation.",
    ],
    pipeline: ["INPUT", "INTENT", "TOOL ROUTE", "TOOL EXEC", "LLM REPLY"],
    stack: ["Python", "Generative AI", "NLP"],
    proof: [
      "Status stated honestly: ongoing, no public repo or demo yet",
      "Design choice you can ask me about: modular tools over one mega-prompt",
    ],
    learned:
      "Splitting intent, routing, and reply into modules makes failures debuggable — I can see which piece went wrong instead of blaming the model.",
    hardest:
      "Intent detection edge cases: one sentence can carry two intents, and the router must pick safely instead of guessing.",
    image: "/projects/nexus.svg",
    imageAlt: "NEXUS assistant pipeline: input, intent, tool routing, execution, LLM reply",
  },
];

export interface TimelineEntry {
  id: string;
  org: string;
  role: string;
  period: string;
  status: "COMPLETE" | "IN PROGRESS";
  points: string[];
}

export const TIMELINE: TimelineEntry[] = [
  {
    id: "future-interns",
    org: "Future Interns",
    role: "Machine Learning Intern",
    period: "AUG 2026 — SEP 2026",
    status: "COMPLETE",
    points: [
      "Shipped three applied ML projects during the internship: resume screening, sales-demand forecasting, and support-ticket classification and prioritization.",
    ],
  },
  {
    id: "teks-academy",
    org: "Teks Academy",
    role: "AI-Powered Data Science",
    period: "JUN 2026 — DEC 2026",
    status: "IN PROGRESS",
    points: ["Training program in applied, AI-powered data science — still in progress."],
  },
];

export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
}

/* Only skills used in the projects above — everything here is fair game
   in an interview and I can explain it. */
export const SKILL_GROUPS: SkillGroup[] = [
  { id: "programming", label: "PROGRAMMING", skills: ["Python", "SQL"] },
  {
    id: "applied-ai",
    label: "APPLIED AI",
    skills: ["RAG", "LLMs", "Llama 3", "Ollama", "FAISS", "Tool Routing"],
  },
  {
    id: "ml-nlp",
    label: "MACHINE LEARNING & NLP",
    skills: [
      "XGBoost",
      "Time-Series Forecasting",
      "Classification",
      "Feature Engineering",
      "TF-IDF",
      "Cosine Similarity",
      "Model Evaluation",
      "NLP",
    ],
  },
  {
    id: "backend-data",
    label: "BACKEND & DATA",
    skills: ["FastAPI", "REST APIs", "Streamlit", "Data Analysis"],
  },
  {
    id: "tools",
    label: "TOOLS & FOUNDATIONS",
    skills: ["Git", "GitHub", "JavaScript", "Supabase", "Vercel", "OOP", "Data Structures & Algorithms"],
  },
];

export const EDUCATION = {
  institution: "Osmania University",
  degree: "Bachelor of Engineering, Computer Science Engineering",
  cgpa: "8.5",
  expected: "Expected July 2027",
} as const;

export const TELEMETRY_STRIP = [
  { value: "KnightLearn AI — live, free", label: "Flagship product" },
  { value: "216 lessons · 14 phases · 134 resources", label: "Built & audited" },
  { value: "B.E. CSE '27 · CGPA 8.5", label: "Osmania University" },
] as const;

export const SUMMARY =
  "Final-year CSE student at Osmania University, Hyderabad (CGPA 8.5, graduating July 2027). I build applied AI in Python — a live ML/AI learning platform (216 lessons, 14 phases, 134 resources), RAG assistants with citations, tool-routing agents, and classical ML in forecasting and NLP. Open to ML/AI internships in Hyderabad or remote.";

export const ABOUT =
  "I am looking for an ML/AI Engineer internship where I can ship real systems and learn from a strong team. My strongest proof is live: KnightLearn AI, a free learning platform I founded, built, audited, and keep improving — 216 lessons, 14 phases, 134 resources, with a guided tutorial and an owner-only Personal Space. My other projects are public on GitHub, and I would rather show honest method and limits than impressive numbers I cannot defend.";
