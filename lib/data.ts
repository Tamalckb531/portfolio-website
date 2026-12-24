/**
 * All personal content for the home page lives here. Replace the sample values with your own.
 * Case studies and blog posts live in content/work.json and content/blog.json.
 */
export const profile = {
  name: "Tamal Chakraborty",
  short: "Tamal",
  role: "Agentic Full Stack Developer",
  location: "Chittagong, Bangladesh",
  timezone: "GMT+6",
  email: "ckbtamaldipnew@gmail.com",
  github: "github.com/Tamalckb531",
  githubUser: "Tamalckb531",
  linkedin: "https://www.linkedin.com/in/tamal-chakraborty-dip/",
  x: "https://x.com/TamalCDip",
  resume: "/resume",
  avatar: "/img/avatar.jpeg",
  // Optional, used for structured data. Leave empty strings to omit.
  region: "Chittagong",
  country: "Bangladesh",
  about: [
    "I'm a mathematics student who fell in love with programming about five years ago. Since then, I've been spending most of my time learning, experimenting, and building things.",

    "I enjoy creating developer tools, SaaS products, and solving problems with code. My usual stack includes TypeScript, React, Next.js, Node.js, and PostgreSQL. I'm also exploring AI and machine learning.",

    "Outside programming, I'm really into mathematics, science, philosophy, and books. I also play guitar, sing, and enjoy exploring different kinds of music.",

    "I like learning how things work and turning ideas into something real. There's still a lot I want to learn and build, and honestly, that's the fun part."
  ],
  snapshot: [
    "Building agentic AI tools.",
    "Product Hunt Top 5.",
    "Exploring DevOps and infrastructure.",
    "Turning ideas into products.",
  ],
};

export type Category = "Web" | "Mobile" | "Desktop" | "Tooling";

export const projectFilters: ("All" | Category)[] = ["All", "Web", "Mobile", "Desktop", "Tooling"];

export const projects: {
  title: string;
  image: string;
  year: string;
  category: Category;
  featured?: boolean;
  status: "LIVE" | "WIP" | "PRIVATE";
  description: string;
  tags: string[];
  live?: string;
  repo?: string;
  /** Path of a case study in content/work.json, e.g. "/work/northwind-dashboard". */
  caseStudy?: string;
}[] = [
  {
    title: "Northwind Dashboard",
    image: "/img/projects/northwind-dashboard.jpg",
    year: "2026",
    category: "Web",
    featured: true,
    status: "LIVE",
    description:
      "A sample analytics dashboard: real-time charts, role-based access and CSV export, built as a fast single-page app on a typed API.",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    live: "https://example.com",
    repo: "https://github.com/octocat/Hello-World",
    caseStudy: "/work/northwind-dashboard",
  },
  {
    title: "Pocket Budget",
    image: "/img/projects/pocket-budget.jpg",
    year: "2025",
    category: "Mobile",
    featured: true,
    status: "LIVE",
    description:
      "A sample personal-finance app that works offline first: log spending in seconds and sync when a connection returns.",
    tags: ["React Native", "SQLite", "TypeScript"],
    live: "https://example.com",
    caseStudy: "/work/pocket-budget",
  },
  {
    title: "Plainfile CLI",
    image: "/img/projects/plainfile-cli.jpg",
    year: "2025",
    category: "Tooling",
    featured: true,
    status: "LIVE",
    description:
      "A sample command-line tool that keeps folders of plain text files in sync, with conflict resolution and a dry-run mode.",
    tags: ["Node.js", "CLI", "TypeScript"],
    repo: "https://github.com/octocat/Hello-World",
    caseStudy: "/work/plainfile-cli",
  },
  {
    title: "Orbit Notes",
    image: "/img/projects/orbit-notes.jpg",
    year: "2026",
    category: "Desktop",
    status: "WIP",
    description:
      "A sample desktop notes app with local-first storage and instant search. This entry has no case study, which is fine.",
    tags: ["Electron", "React", "SQLite"],
    repo: "https://github.com/octocat/Hello-World",
  },
];

export const experience = [
  {
    role: "Freelance Full Stack Developer",
    company: "Independent",
    period: "2024 – Present",
    body: "Worked with clients to build web applications and custom solutions, handling everything from frontend development to backend systems and deployment.",
  },
  {
    role: "Open Source Contributor",
    company: "Cal.com",
    period: "2026",
    body: "Contributed to Cal.com by merging several pull requests, fixing issues, improving existing code, and collaborating with the open-source community.",
  },
];

export const stackGroups: Record<string, string[]> = {
  Languages: [
    "TypeScript",
    "JavaScript",
    "Python",
    "C++",
    "Rust",
    "SQL",
  ],

  Frontend: [
    "React",
    "Next.js",
    "Tailwind CSS",
    "shadcn/ui",
    "Zustand",
    "React Hook Form",
    "Framer Motion",
  ],

  Backend: [
    "Node.js",
    "Express.js",
    "Hono",
    "Nest.Js",
    "REST APIs",
    "gRPC",
    "JWT",
    "Zod",
    "Better Auth",
  ],

  DBMS: [
    "PostgreSQL",
    "MongoDB",
    "Qdrant",
    "Drizzle ORM",
  ],

  AI_ML: [
    "PyTorch",
    "Neural Networks",
    "Autograd",
    "LLMs",
    "RAG",
    "Agentic AI",
  ],

  DevOps_Infra: [
    "Docker",
    "Kubernetes",
    "Nginx",
    "AWS",
    "Linux",
    "GitHub Actions",
    "CI/CD",
  ],

  Cloud: [
    "Cloudflare",
    "Vercel",
    "Supabase",
    "Aiven",
  ],
  Tools: [
    "Git",
    "GitHub",
    "VS Code",
    "Monorepos",
    "Vitest"
  ],
};


export const skillIcons: Record<string, string> = {
  TypeScript: "typescript",
  JavaScript: "javascript",
  Python: "python",
  "C++": "cplusplus",
  SQL: "postgresql",

  React: "react",
  "Next.js": "nextdotjs",
  "Tailwind CSS": "tailwindcss",
  "shadcn/ui": "shadcnui",
  Zustand: "react",
  "React Hook Form": "reacthookform",
  "Framer Motion": "framer",

  "Node.js": "nodedotjs",
  "Nest.js": "NestJS",
  "Express.js": "express",
  Hono: "hono",
  "gRPC": "grpc",
  JWT: "jsonwebtokens",
  Zod: "zod",
  "Better Auth": "auth0",

  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  "Drizzle ORM": "drizzle",

  PyTorch: "pytorch",
  "Neural Networks": "pytorch",
  Autograd: "python",
  LLMs: "openai",
  RAG: "langchain",
  "Agentic AI": "openai",

  Docker: "docker",
  Kubernetes: "kubernetes",
  Nginx: "nginx",
  AWS: "amazonaws",
  Linux: "linux",
  "GitHub Actions": "githubactions",
  "CI/CD": "githubactions",

  Cloudflare: "cloudflare",
  Vercel: "vercel",
  Supabase: "supabase",
  Aiven: "aiven",

  Vitest: "vitest",
  Playwright: "playwright",

  Git: "git",
  GitHub: "github",
  "VS Code": "visualstudiocode",
  Monorepos: "turborepo",
};
