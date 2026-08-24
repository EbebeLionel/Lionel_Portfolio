/**
 * Single source of truth for every piece of copy on the site.
 * Editing this file is the only thing needed to update content.
 */

export const site = {
  name: "Lionel Makumba Ebebe",
  shortName: "Lionel Ebebe",
  role: "Software Engineer",
  tagline:
    "Columbia CS + Applied Math '27. I build production systems — full-stack platforms, retrieval pipelines, and the automation glue in between.",
  positioning:
    "Full-stack & ML-adjacent engineer shipping real products, not demos.",
  availability: "Open to SWE internships & new-grad roles",
  location: "New York, NY",
  url: "https://www.lionelebebe.com",
  email: "em3820@columbia.edu",
  github: "https://github.com/EbebeLionel",
  githubUser: "EbebeLionel",
  linkedin: "https://www.linkedin.com/in/lionelebebe",
  resume: "/Lionel-Ebebe-Resume.pdf",
  legacySite: "https://makumba-cfcb0.web.app",
} as const;

export const stats = [
  { value: "2+", label: "Years shipping production code" },
  { value: "200+", label: "Users on StayNova" },
  { value: "1,000+", label: "Docs indexed in RAG pipeline" },
  { value: "3", label: "Languages spoken" },
] as const;

export const about = [
  "I'm a junior at Columbia Engineering studying Computer Science and Applied Mathematics, originally from Cameroon and working in English, French, and Cameroonian Pidgin.",
  "Over the last two years I've shipped production software across three fairly different worlds: full-stack web and mobile products, AI/ML pipelines, and the automation and integration work that keeps other people's systems talking to each other. That range is deliberate — I like problems where the interesting part is the seam between systems, not any single service in isolation.",
  "The work I care most about sits close to data: retrieval systems, payment reconciliation ledgers, fraud scoring, distributed simulation. Right now I'm preparing for new-grad SWE roles with a lean toward ML-adjacent teams.",
] as const;

export type SkillGroup = { title: string; note?: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "C#", "SQL"],
  },
  {
    title: "Web & Mobile",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "Node.js / Express",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    title: "Data & Backend",
    items: [
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Firebase",
      "FastAPI",
      "BullMQ",
      "WebSockets",
    ],
  },
  {
    title: "AI / ML",
    note: "RNN, GRU and Transformer architectures written from scratch",
    items: [
      "NumPy",
      "JAX",
      "Pandas",
      "FAISS",
      "Embedding retrieval / RAG",
      "Variational autoencoders",
      "NLTK / TextBlob",
    ],
  },
  {
    title: "Systems & Research",
    items: [
      "MPI",
      "Domain decomposition",
      "Parallel & distributed computing",
      "Performance benchmarking",
    ],
  },
  {
    title: "Tooling & Integrations",
    items: [
      "Unity / C#",
      "Google Apps Script",
      "Google Maps API",
      "Cloudinary",
      "MTN / Orange Mobile Money",
      "Vercel",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  period: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  metrics?: { value: string; label: string }[];
  links?: { label: string; href: string }[];
};

export const featuredProjects: Project[] = [
  {
    slug: "staynova",
    name: "StayNova",
    kind: "Full-stack marketplace · React Native",
    period: "Jun 2025 — Jan 2026",
    summary:
      "A rental marketplace for the Cameroonian housing market, built end to end — from Mobile Money settlement to a fraud-detection service.",
    problem:
      "Housing search in Cameroon runs on WhatsApp threads and cash deposits, which makes listing fraud cheap and payment disputes near-impossible to resolve. There was no trustworthy booking primitive.",
    approach:
      "A React Native / Expo client over a core API, with BullMQ workers and a WebSocket layer for live booking state, and a separate FastAPI risk service scoring listings. Fraud detection combines logistic regression and random forest classifiers with perceptual hashing to catch re-posted listing photos. Payments go through MTN and Orange Mobile Money aggregators, reconciled by both webhooks and a poller, with 10-minute booking holds and a double-entry ledger so every cent has two sides.",
    outcome:
      "Reached 200+ users. The interesting engineering was the money path: idempotent webhook handling, a poller as the reconciliation backstop, and a ledger that makes disputes auditable instead of anecdotal.",
    stack: [
      "React Native",
      "Expo",
      "Node.js",
      "FastAPI",
      "PostgreSQL / PostGIS",
      "Redis",
      "BullMQ",
      "Firebase",
      "Google Maps API",
      "Cloudinary",
    ],
    metrics: [
      { value: "200+", label: "Users" },
      { value: "2", label: "Reconciliation paths" },
      { value: "10 min", label: "Booking hold window" },
    ],
  },
  {
    slug: "outamation-rag",
    name: "Outamation RAG Pipeline",
    kind: "AI / Retrieval · Externship",
    period: "Jan — Mar 2026",
    summary:
      "OCR-to-answer pipeline over 1,000+ mortgage documents, with retrieval quality measured rather than assumed.",
    problem:
      "Mortgage files arrive as scans of scans. Analysts needed to ask questions across a thousand-document corpus without hand-reading it, and needed to know when the system was wrong.",
    approach:
      "Built a Python OCR ingestion pipeline, chunked and embedded the corpus with MiniLM, indexed with FAISS, and served answers through Mistral-7B behind a Gradio UI. Evaluation was the point: I built a labelled query set and tracked Recall@5 and MRR across chunking and retrieval configurations rather than eyeballing outputs.",
    outcome:
      "Recall@5 of 82–87% and MRR of 0.74–0.82 on the evaluation set, with the retrieval configuration chosen from measurements instead of intuition.",
    stack: [
      "Python",
      "FAISS",
      "MiniLM embeddings",
      "Mistral-7B",
      "OCR",
      "Gradio",
    ],
    metrics: [
      { value: "82–87%", label: "Recall@5" },
      { value: "0.74–0.82", label: "MRR" },
      { value: "1,000+", label: "Documents indexed" },
    ],
  },
  {
    slug: "adg",
    name: "African Development Group",
    kind: "Student org platform · Columbia",
    period: "2024 — 2026",
    summary:
      "The platform for Columbia's ADG — Reels, events with full CRUD, an E-board directory, and auth.",
    problem:
      "A growing student organisation was running on scattered social posts and a static page nobody could update.",
    approach:
      "React + TypeScript on Firebase, shipped across several development cycles: a Reels-style media feed, an events system with full create/read/update/delete for organisers, an E-board section, authenticated admin access, and scroll-driven motion throughout.",
    outcome:
      "A maintained platform the org's board actually updates itself, iterated across multiple semesters rather than shipped once and abandoned.",
    stack: ["React", "TypeScript", "Firebase", "Framer Motion"],
  },
  {
    slug: "mpi-heat-diffusion",
    name: "MPI Heat Diffusion",
    kind: "Parallel computing research",
    period: "2025",
    summary:
      "A benchmark study of decomposition and halo-exchange strategies for distributed heat-diffusion simulation.",
    problem:
      "Framed around a Johannesburg urban-heat-island scenario (SDG 13): simulating heat diffusion across a city grid large enough that a single process is the wrong tool.",
    approach:
      "Implemented the simulation in MPI and compared 1-D against 2-D domain decomposition, and blocking against non-blocking halo exchange, measuring scaling behaviour and communication overhead across process counts.",
    outcome:
      "A benchmarked account of where communication cost overtakes compute — and why 2-D decomposition wins as the process count grows.",
    stack: ["C", "MPI", "Domain decomposition", "Performance benchmarking"],
  },
  {
    slug: "amazon-voe",
    name: "Amazon Voice-of-Employee Analysis",
    kind: "Data visualization · Externship",
    period: "2026",
    summary:
      "NLP analysis of Fulfillment Center employee feedback, delivered as dashboards and a stakeholder pitch.",
    problem:
      "Free-text employee feedback at Fulfillment Center scale is unreadable by hand and easy to cherry-pick from.",
    approach:
      "Cleaned and analysed the corpus with Python and Pandas, applied sentiment and keyword analysis with NLTK and TextBlob, and built dashboards surfacing theme frequency and sentiment movement.",
    outcome:
      "Dashboards, CSV deliverables, and a stakeholder-facing deck presenting the findings to a non-technical audience.",
    stack: ["Python", "Pandas", "NLTK", "TextBlob", "Data visualization"],
  },
];

export type SmallProject = { name: string; blurb: string; tags: string[] };

export const moreProjects: SmallProject[] = [
  {
    name: "FlowDesk v3",
    blurb:
      "Workflow dashboard — React 18/Vite/Tailwind frontend on a Node/Express/PostgreSQL backend.",
    tags: ["React", "Express", "PostgreSQL"],
  },
  {
    name: "PwC Studio",
    blurb:
      "Onboarding and task-management platform with role-based access control, a quiz builder, training modules, and email invites.",
    tags: ["Full-stack", "RBAC", "Email"],
  },
  {
    name: "ClickUp × Google Sheets integrations",
    blurb:
      "Apps Script automations for GetYourGuide and other clients: task/time sync into styled Sheets reports, and a two-way business-status sync with retry logic and batched writes under API rate limits.",
    tags: ["Apps Script", "ClickUp API", "Rate limiting"],
  },
  {
    name: "AfroEar",
    blurb:
      "Afrobeat-vs-Amapiano ear-training and quiz app built for COMS 4170 (UI Design), taken through a full prototype-to-user-testing cycle.",
    tags: ["UI Design", "User testing"],
  },
  {
    name: "NIDS / VAE research",
    blurb:
      "Variational autoencoder generating synthetic benign network traffic to augment intrusion-detection training data.",
    tags: ["VAE", "Security", "Research"],
  },
  {
    name: "VoxelVerse",
    blurb: "Early build — an AI-assisted marketplace for 3D models.",
    tags: ["Marketplace", "AI"],
  },
];

export type Role = {
  org: string;
  title: string;
  period: string;
  points: string[];
};

export const experience: Role[] = [
  {
    org: "Outamation",
    title: "AI / RAG Externship",
    period: "Jan — Mar 2026",
    points: [
      "Built a Python OCR ingestion pipeline and a FAISS-backed RAG system over 1,000+ mortgage documents, served through Mistral-7B and a Gradio UI.",
      "Measured retrieval quality against a labelled query set: Recall@5 of 82–87%, MRR of 0.74–0.82.",
    ],
  },
  {
    org: "Amazon",
    title: "Data Visualization Externship",
    period: "2026",
    points: [
      "Ran a Voice-of-Employee analysis of Fulfillment Center feedback using Python, Pandas, NLTK and TextBlob.",
      "Delivered dashboards, CSV datasets, and a stakeholder-facing pitch deck.",
    ],
  },
  {
    org: "Freelance / Contract",
    title: "Full-stack & Integrations Engineer",
    period: "2024 — Present",
    points: [
      "Built ClickUp/Jira migration and workflow-automation integrations for enterprise clients including Kinepolis, GetYourGuide, and Likestone Ireland.",
    ],
  },
  {
    org: "Froglet Games",
    title: "UI Developer (Unity / C#)",
    period: "2024",
    points: [
      "Built game UI systems and components in Unity with C#.",
    ],
  },
];

export const education = {
  school: "Columbia University",
  division: "School of Engineering and Applied Science",
  degree: "B.S. Computer Science and Applied Mathematics",
  period: "Class of 2027",
  coursework: [
    "COMS 4701 Artificial Intelligence",
    "COMS 4170 UI Design",
    "Parallel Programming",
    "Data Structures & Algorithms",
  ],
};

export const certifications = [
  { name: "Software Engineer", issuer: "HackerRank" },
  { name: "Google AI Essentials", issuer: "Google" },
  {
    name: "Model Context Protocol — Advanced Topics",
    issuer: "Anthropic",
  },
  { name: "Introduction to Model Context Protocol", issuer: "Anthropic" },
  {
    name: "AI Fluency — AI Capabilities and Limitations",
    issuer: "Anthropic",
  },
];
