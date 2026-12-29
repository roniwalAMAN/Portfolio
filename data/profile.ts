export const bio = {
  name: "Aman Roniwal",
  role: "Full Stack Developer · AI & Real-time Systems",
  location: "IIIT Una · B.Tech CSE (2027) · Open to Remote",
  summary:
    "I’m a Computer Science undergraduate at IIIT Una focused on building scalable full-stack, AI-powered, and real-time web applications through personal projects. I work across Next.js, TypeScript, Node.js, Express.js, FastAPI, PostgreSQL, Redis, Docker, and AWS—along with GenAI workflows using Gemini API, LangChain, LangGraph, and RAG.",
  interests: [
    "Full-stack web apps & backend architecture",
    "Multi-agent AI, RAG & LLM integrations",
    "Real-time collaboration & WebRTC systems",
    "Data Structures, Algorithms & problem solving",
  ],
  resume: "/Aman_Roniwal_Full_Stack_Web_Developer.pdf",
  email: "amanroniwal10@gmail.com",
  website: "https://amanroniwal.in",
  socials: [
    { label: "GitHub · roniwalAMAN", href: "https://github.com/roniwalAMAN" },
    {
      label: "LinkedIn · Aman Roniwal",
      href: "https://www.linkedin.com/in/aman-roniwal-73b22528a/",
    },
    {
      label: "LeetCode · aman_roniwal107",
      href: "https://leetcode.com/u/aman_roniwal107/",
    },
    {
      label: "GeeksforGeeks · amanroniqb9",
      href: "https://www.geeksforgeeks.org/profile/amanroniqb9",
    },
  ],
};

export type ProjectItem = {
  title: string;
  type: string;
  period?: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: {
    github: string;
    live: string;
  };
};

export const projects: ProjectItem[] = [
  {
    title: "DevFlow",
    type: "Personal Project",
    period: "June 2026 – Present",
    description:
      "A full-stack engineering collaboration platform using Next.js and Express.js.",
    highlights: [
      "Integrated GitHub and Gemini AI for repository synchronization and code assistance, with Redis, BullMQ, Docker, and CI/CD",
      "Implemented JWT authentication, RBAC, and secure role-based access control",
      "Added real-time chat, notifications, presence tracking, and audit logs",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
    ],
    links: {
      github: "https://github.com/roniwalAMAN",
      live: "",
    },
  },
  {
    title: "InterVu – AI-Powered Interview Platform",
    type: "Personal Project",
    period: "Oct 2026 – Present",
    description:
      "Built a multi-agent AI interview platform generating 15–20 company-specific questions from job descriptions using 4 specialized agents and RAG over 5,000+ document chunks.",
    highlights: [
      "Developed an asynchronous FastAPI backend with 10+ REST APIs for interview generation, retrieval, evaluation, and feedback",
      "Integrated PostgreSQL and ChromaDB for interview session storage and context-aware AI evaluations",
      "Deployed on AWS EC2 using Nginx and Let's Encrypt, optimizing dependencies for a 1GB RAM instance",
    ],
    tech: [
      "Next.js",
      "FastAPI",
      "SQLAlchemy",
      "LangChain",
      "LangGraph",
      "ChromaDB",
      "AWS",
    ],
    links: {
      github: "https://github.com/roniwalAMAN/interr-vuu",
      live: "",
    },
  },
  {
    title: "Interview Roadmap – AI Interview Preparation Platform",
    type: "Personal Project",
    period: "Feb 2026 – Apr 2026",
    description:
      "Built an AI-powered interview platform for personalized interview preparation that analyzes resumes and job descriptions to identify skill gaps.",
    highlights: [
      "Analyzed resumes and job descriptions to identify skill gaps",
      "Generated 10+ personalized interview questions using Gemini AI",
      "Secure JWT-secured REST APIs and automated PDF parsing using Puppeteer",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "JWT",
      "PostgreSQL",
      "Gemini AI",
      "Puppeteer",
    ],
    links: {
      github: "https://github.com/roniwalAMAN/Interview-Roadmap",
      live: "",
    },
  },
  {
    title: "CodeSync – Real-time Collaboration Platform",
    type: "Personal Project",
    period: "Jan 2025 – Jul 2025",
    description:
      "Built a full-stack real-time collaboration platform supporting seamless team communication.",
    highlights: [
      "Integrated WebRTC and Stream SDK for video calls, screen sharing, and session recording",
      "Optimized WebRTC signaling and state synchronization",
      "Developed scalable frontend modules using TypeScript, Tailwind CSS, and component-driven architecture",
    ],
    tech: ["Next.js", "TypeScript", "Stream SDK", "Convex", "WebRTC"],
    links: {
      github: "https://github.com/roniwalAMAN/MyCodeSync",
      live: "https://my-code-sync.vercel.app",
    },
  },
  {
    title: "AI Component Generator (GenUI)",
    type: "Personal Project",
    description:
      "AI-powered frontend web app that converts natural language prompts into ready-to-use UI component code using Gemini AI. It includes Monaco Editor based code editing, live preview, theme toggle, and copy/download actions for fast prototyping.",
    highlights: [
      "Converts natural language prompts into UI component code",
      "Gemini AI integration for fast component generation",
      "Monaco Editor based code editing with live preview",
      "Theme toggle for better development workflow",
      "Copy and download actions for rapid prototyping",
    ],
    tech: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Gemini API (@google/genai)",
      "Monaco Editor",
      "React Router",
      "React Select",
      "React Toastify",
    ],
    links: {
      github: "https://github.com/roniwalAMAN/Ai-com-gen",
      live: "https://ai-com-gen-henna.vercel.app",
    },
  },
];

export const experiences = [
  {
    company: "Personal Project Experience",
    role: "Full Stack Developer",
    period: "Ongoing",
    achievements: [
      "Focused on building production-grade full-stack, AI, and real-time systems through personal projects.",
    ],
  },
];

export const education = [
  {
    institution: "Indian Institute of Information Technology, Una (IIIT Una)",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2027",
    location: "Una, Himachal Pradesh, India",
  },
  {
    institution: "VCDSN Govt. Inter College",
    degree: "Class 12 (UK Board) – 80% · Class 10 (UK Board) – 86.8%",
    period: "2020 – 2022",
    location: "Karanprayag, Uttarakhand, India",
  },
];

export const achievements = [
  {
    text: "Solved 650+ Data Structures and Algorithms problems on LeetCode and GeeksforGeeks, covering arrays, graphs, and dynamic programming with focus on efficient algorithms and time-space complexity.",
    links: [
      { label: "LeetCode", href: "https://leetcode.com/u/aman_roniwal107/" },
      {
        label: "GeeksforGeeks",
        href: "https://www.geeksforgeeks.org/profile/amanroniqb9",
      },
    ],
  },
  {
    text: "Cleared GATE 2026 (CSE).",
    links: [],
  },
  {
    text: "Executive Member, EPMOC (Sep 2024 – Jul 2025) — IIIT UNA.",
    links: [],
  },
];

export const skills = {
  languagesAndCs: [
    "C++",
    "Python",
    "JavaScript",
    "TypeScript",
    "SQL",
    "DSA",
    "OOP",
    "DBMS",
    "OS",
    "CN",
  ],
  frontend: [
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Shadcn UI",
    "Responsive Design",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "Django",
    "FastAPI",
    "REST APIs",
    "JWT Authentication",
    "WebSockets",
  ],
  databases: [
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Prisma",
    "SQLAlchemy",
    "ChromaDB",
    "Query Optimization",
  ],
  aiAndGenAi: [
    "Gemini API",
    "LangChain",
    "LangGraph",
    "RAG",
    "LLM Integration",
    "Prompt Engineering",
  ],
  toolsAndDevOps: [
    "GitHub",
    "AWS (EC2)",
    "Docker",
    "CI/CD",
    "Redis",
    "BullMQ",
    "WebRTC",
    "Stream SDK",
    "Convex",
  ],
};

export const stats = [
  { label: "Experience", value: "Personal Project Experience" },
  { label: "DSA Solved", value: "650+" },
  { label: "GATE 2026", value: "Cleared (CSE)" },
  { label: "Projects Built", value: "4+" },
];
