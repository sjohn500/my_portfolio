export interface ProjectItem {
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  role: string;
  bullets: string[];
  stack: string[];
  skillTags: string[];
  repoUrl: string;
}

export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export interface SkillFilterOption {
  id: string;
  label: string;
  description: string;
}

export interface TargetLanguageOption {
  code: string;
  name: string;
  nativeName: string;
}

export const PROFILE = {
  name: "Serah John",
  role: "Backend Developer",
  location: "Benue, Nigeria",
  email: "johnserahnaomi@gmail.com",
  phoneDisplay: "+234 803 727 9742",
  phoneHref: "tel:+2348037279742",
  githubDisplay: "github.com/sjohn500",
  githubUrl: "https://github.com/sjohn500",
  linkedinDisplay: "linkedin.com/in/serah-john-892285454",
  linkedinUrl: "https://www.linkedin.com/in/serah-john-892285454/",
  trainingTitle: "Practical Software Engineering & Backend Training",
  trainingOrg: "Learn2Earn — Go & Python Programming Track",
  trainingYear: "2026",
  trainingSummary:
    "Completed project-based backend engineering training focused on Go, Python, modular architecture, automated testing, and explaining system logic clearly.",
  summary:
    "Backend Developer focused on Python and Go (Golang), building modular CLI tools, text-processing pipelines, and automated test suites with pytest and unittest.mock. Grounded in clean system architecture, separation of concerns, strict input validation, and first-principles problem solving, with foundational exposure to REST APIs, PostgreSQL, React, and LLM integrations from collaborative projects.",
};

export const PROJECTS: ProjectItem[] = [
  {
    index: "01",
    title: "PRSentry",
    subtitle: "Automated GitHub PR Review Tool (Team of 3)",
    summary:
      "Automated GitHub pull request review platform built by a 3-developer team.",
    role: "Built the React dashboard consuming a Go REST API backed by a Python LLM service and PostgreSQL.",
    bullets: [
      "Collaborated in a 3-developer team delivering an automated GitHub PR review platform powered by a Go backend, Python LLM service, and PostgreSQL database.",
      "Built the React dashboard (PR list, review details, and stats/trends views) consuming the Go REST API.",
    ],
    stack: ["Go", "Python", "React", "PostgreSQL"],
    skillTags: ["Go", "Python", "React", "REST APIs", "Git", "LLM APIs"],
    repoUrl: "https://github.com/sjohn500",
  },
  {
    index: "02",
    title: "GitSnap",
    subtitle: "Modular Git Repository Analyzer CLI",
    summary:
      "Modular, read-only Python CLI tool that extracts and analyzes Git repositories.",
    role: "Sole builder. Designed decoupled backend layers with peer-reviewed pull requests.",
    bullets: [
      "Engineered a read-only Python CLI utility using subprocess to extract and analyze commit histories, staged/untracked files, large files, and JSON exports.",
      "Architected decoupled layers (git_runner.py, analyzer.py, reporter.py, exceptions.py, cli.py) with unit tests mocking subprocess calls via pytest and unittest.mock.",
    ],
    stack: ["Python", "pytest", "unittest.mock", "Git"],
    skillTags: ["Python", "Testing", "CLI", "Git"],
    repoUrl: "https://github.com/sjohn500",
  },
  {
    index: "03",
    title: "CampusFlow",
    subtitle: "IT Support Ticketing CLI",
    summary:
      "Python command-line ticket manager for campus IT support.",
    role: "Sole builder. Wrote the core CLI, automated test suite, and standalone binary build.",
    bullets: [
      "Built a CLI ticketing manager featuring search, reporting, notes, JSON persistence, colored terminal output, and a 3-tier AI fallback (Gemini, OpenRouter, local engine).",
      "Packaged as a standalone binary with PyInstaller and verified with an automated unittest suite.",
    ],
    stack: ["Python", "unittest", "PyInstaller", "LLM APIs"],
    skillTags: ["Python", "Testing", "CLI", "LLM APIs"],
    repoUrl: "https://github.com/sjohn500",
  },
  {
    index: "04",
    title: "Go Reloaded",
    subtitle: "Text & Token Processing Engine",
    summary:
      "Deterministic Go text and token processing pipeline.",
    role: "Sole builder. Focused on regex parsing, base conversions, and edge-case rules.",
    bullets: [
      "Engineered a deterministic Go text-transformation pipeline supporting hexadecimal and binary-to-decimal base conversions.",
      "Implemented parsing rules for inline casing directives ((up), (low), (cap)), punctuation spacing normalization, and context-aware a/an rules.",
    ],
    stack: ["Go", "regexp", "strconv", "strings"],
    skillTags: ["Go", "CLI"],
    repoUrl: "https://github.com/sjohn500",
  },
];

export const RESUME_SKILL_GROUPS: ResumeSkillGroup[] = [
  {
    category: "Core Languages",
    items: ["Python", "Go (Golang)"],
  },
  {
    category: "CLI & Testing",
    items: [
      "CLI Tools & Subprocess",
      "pytest & unittest.mock",
      "Git & GitHub",
      "PyInstaller & Linux / Zsh",
    ],
  },
  {
    category: "Familiar With",
    items: [
      "RESTful APIs (Basic)",
      "PostgreSQL & SQL (Basic)",
      "React & JavaScript (Basic)",
      "LLM API Integration (Basic)",
    ],
  },
  {
    category: "Practices",
    items: [
      "Modular Architecture",
      "Input & Error Handling",
      "Technical Communication",
    ],
  },
];

export const SKILL_FILTERS: SkillFilterOption[] = [
  {
    id: "All",
    label: "All Projects",
    description:
      "Showing all projects across Go, Python, REST APIs, PostgreSQL, React, CLI architecture, and automated testing.",
  },
  {
    id: "Python",
    label: "Python",
    description:
      "Used in GitSnap (modular CLI, subprocess, pytest), CampusFlow (ticketing CLI, PyInstaller), and PRSentry (LLM service).",
  },
  {
    id: "Go",
    label: "Go (Golang)",
    description:
      "Used in Go Reloaded (deterministic text/token pipeline with regexp, strconv, strings) and PRSentry (Go REST API backend).",
  },
  {
    id: "Testing",
    label: "pytest & unittest.mock",
    description:
      "Used in GitSnap (mocking subprocess Git calls with pytest and unittest.mock) and CampusFlow (automated unittest suite).",
  },
  {
    id: "CLI",
    label: "CLI Systems",
    description:
      "Used in GitSnap (decoupled CLI layers and JSON export), CampusFlow (ticketing CLI and binary build), and Go Reloaded.",
  },
  {
    id: "REST APIs",
    label: "REST APIs & PostgreSQL",
    description:
      "Used in PRSentry: React frontend consuming shared Go REST API contracts backed by PostgreSQL.",
  },
  {
    id: "React",
    label: "React",
    description:
      "Used in PRSentry: built the PR list, review detail, and stats/trends dashboard views.",
  },
  {
    id: "Git",
    label: "Git & GitHub",
    description:
      "Used daily across all repositories; deeply modeled in GitSnap via subprocess Git history parsing and peer-reviewed PRs.",
  },
  {
    id: "LLM APIs",
    label: "LLM APIs",
    description:
      "Used in CampusFlow (3-tier fallback: Gemini, OpenRouter, local engine) and PRSentry (automated PR review flow).",
  },
];

export const LEARNING_PILLARS = [
  {
    index: "01",
    title: "Shipped Core Projects",
    description:
      "Built PRSentry, GitSnap, CampusFlow, and Go Reloaded across Go, Python, React, and PostgreSQL.",
  },
  {
    index: "02",
    title: "Modular Architecture & Testing",
    description:
      "Structuring decoupled Python/Go packages and mocking OS/subprocess calls with pytest and unittest.mock.",
  },
  {
    index: "03",
    title: "Learn2Earn — Go & Python Track (2026)",
    description:
      "Strings, regex, token parsing, RESTful APIs, PostgreSQL, and predictable error handling.",
  },
  {
    index: "04",
    title: "Reliable LLM Integrations",
    description:
      "Designing resilient multi-tier AI fallback flows and real-time voice translation pipelines.",
  },
];

export const TARGET_LANGUAGES: TargetLanguageOption[] = [
  { code: "es", name: "Spanish", nativeName: "Español" },
  { code: "fr", name: "French", nativeName: "Français" },
  { code: "de", name: "German", nativeName: "Deutsch" },
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "ja", name: "Japanese", nativeName: "日本語" },
  { code: "ko", name: "Korean", nativeName: "한국어" },
  { code: "zh", name: "Mandarin Chinese", nativeName: "中文" },
  { code: "ar", name: "Arabic", nativeName: "العربية" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "it", name: "Italian", nativeName: "Italiano" },
  { code: "en", name: "English", nativeName: "English" },
  { code: "yo", name: "Yoruba", nativeName: "Yorùbá" },
  { code: "ha", name: "Hausa", nativeName: "Hausa" },
  { code: "ig", name: "Igbo", nativeName: "Asụsụ Igbo" },
  { code: "sw", name: "Swahili", nativeName: "Kiswahili" },
];

export const PRESET_VOICES = [
  { id: "", label: "Automatic" },
  { id: "Zephyr", label: "Zephyr" },
  { id: "Kore", label: "Kore" },
  { id: "Puck", label: "Puck" },
  { id: "Charon", label: "Charon" },
  { id: "Fenrir", label: "Fenrir" },
];
