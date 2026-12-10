// ── Single source of truth for all site content ──────────────
// Synced 1:1 with Ziyan Patel's resume.

export const CONTACT = {
  name: "Ziyan Patel",
  role: "Applied AI / Machine Learning Engineer",
  email: "ziyanpatel10t@gmail.com",
  phone: "+91 7841942343",
  github: "https://github.com/iannzee",
  resumePath: "/resume.pdf",
  location: "HYD_IN",
  cgpa: "8.5",
} as const;

export type ProjectStatus = "DEPLOYED" | "ONGOING" | "COMPLETE";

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
  github: string;
  githubLabel: string;
}

export const PROJECTS: Project[] = [
  {
    id: "bis-sahayta",
    index: "M.01",
    title: "BIS Sahayta — AI Assistant for Indian Standards",
    status: "DEPLOYED",
    statusLabel: "DEPLOYED",
    problem:
      "A RAG assistant that answers questions on Indian Standards (BIS) and BIS services, and shows where each answer came from instead of just trusting the model.",
    architecture: [
      "Runs on Llama 3 locally through Ollama, with a FAISS index for retrieval. Everything works offline — no paid APIs, no data leaving the machine.",
      "Handles multiple languages, walks non-technical users through their query step by step, and remembers the conversation between turns.",
    ],
    pipeline: ["QUERY", "EMBED", "FAISS RETRIEVE", "LLAMA 3", "CITED ANSWER"],
    stack: ["Python", "FastAPI", "Llama 3", "Ollama", "FAISS", "RAG"],
    github: "https://github.com/iannzee",
    githubLabel: "github.com/iannzee",
  },
  {
    id: "nexus",
    index: "M.02",
    title: "NEXUS — AI Personal Assistant",
    status: "ONGOING",
    statusLabel: "ONGOING",
    problem:
      "A personal assistant built as small, separate pieces — intent detection, tool routing, and LLM replies — instead of one giant prompt trying to do everything.",
    architecture: [
      "Keeps a short-term memory of the conversation so multi-turn tasks stay coherent.",
      "Tools are picked based on detected intent: web search, file handling, and task execution are each their own module, so they can be tested in isolation.",
    ],
    pipeline: ["INPUT", "INTENT", "TOOL ROUTE", "TOOL EXEC", "LLM REPLY"],
    stack: ["Python", "Generative AI", "NLP"],
    github: "https://github.com/iannzee",
    githubLabel: "github.com/iannzee",
  },
  {
    id: "forecasting",
    index: "M.03",
    title: "Sales & Demand Forecasting for Businesses",
    status: "COMPLETE",
    statusLabel: "COMPLETE",
    problem:
      "Predicts sales from historical data using calendar features, lags, and moving averages, so the numbers can feed into inventory and planning decisions.",
    architecture: [
      "Train/test split follows the timeline (no peeking at future data), with XGBoost doing the regression.",
      "Evaluated on MAE, RMSE, and MAPE — so you see both the absolute error and the error as a share of demand.",
    ],
    pipeline: ["HIST DATA", "FEATURE LAG", "CAL/MA", "XGBOOST", "MAE·RMSE·MAPE"],
    stack: ["Python", "XGBoost", "Time-Series Analysis"],
    github: "https://github.com/iannzee",
    githubLabel: "github.com/iannzee",
  },
  {
    id: "resume-screening",
    index: "M.04",
    title: "Resume & Candidate Screening System",
    status: "COMPLETE",
    statusLabel: "COMPLETE",
    problem:
      "Reads resumes, pulls out the skills, and matches candidates against a job's requirements — basically automating the first pass through a big pile of applications.",
    architecture: [
      "Scores role fit using TF-IDF cosine similarity on the text, plus a straight count of overlapping skills against the job description.",
      "Also flags skill gaps and ranks the candidates, so it's easy to see why someone scored the way they did.",
    ],
    pipeline: ["RESUME SET", "NLTK/SPACY", "TF-IDF", "COSINE+OVERLAP", "RANK/QA"],
    stack: ["Python", "NLP", "NLTK", "spaCy", "TF-IDF"],
    github: "https://github.com/iannzee",
    githubLabel: "github.com/iannzee",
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

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    label: "PROGRAMMING",
    skills: ["Python", "SQL"],
  },
  {
    id: "applied-ai",
    label: "APPLIED AI",
    skills: [
      "Generative AI",
      "LLMs",
      "RAG",
      "AI Agents",
      "Prompt Engineering",
      "Llama 3",
      "Ollama",
      "FAISS",
    ],
  },
  {
    id: "ml-nlp",
    label: "MACHINE LEARNING & NLP",
    skills: [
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
    skills: [
      "FastAPI",
      "REST APIs",
      "Streamlit",
      "Snowflake",
      "DBMS",
      "Data Analysis",
      "Data Visualization",
    ],
  },
  {
    id: "tools",
    label: "TOOLS & FOUNDATIONS",
    skills: [
      "Git",
      "GitHub",
      "React",
      "Next.js",
      "JSON",
      "OOP",
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

export const EDUCATION = {
  institution: "Osmania University",
  degree: "Bachelor of Engineering, Computer Science Engineering",
  cgpa: "8.5",
  expected: "Expected July 2027",
} as const;

export const TELEMETRY_STRIP = [
  { value: "4", label: "Applied AI/ML Systems" },
  { value: "Offline RAG & Tool Routing", label: "Local Inference Pipelines" },
  { value: "B.E. CSE '27", label: "CGPA 8.5" },
] as const;

export const SUMMARY =
  "Final-year CSE student at Osmania University (CGPA 8.5, graduating July 2027). Most of my work is applied AI in Python: LLM apps with RAG, agents that call tools, and the usual NLP pipeline work. On the side I've done classical ML projects in forecasting and classification. Currently open to ML/AI roles.";
