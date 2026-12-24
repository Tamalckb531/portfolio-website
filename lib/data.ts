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

export type Category = "Web" | "Chrome-Extension" | "Library";

export const projectFilters: ("All" | Category)[] = ["All", "Web", "Chrome-Extension", "Library"];

export const projects: {
  title: string;
  image: string;
  year: string;
  category: Category;
  paid?: boolean;
  status: "LIVE" | "WIP" | "PRIVATE";
  description: string;
  tags: string[];
  live?: string;
  repo?: string;
  /** Path of a case study in content/work.json, e.g. "/work/northwind-dashboard". */
  caseStudy?: string;
}[] = [
  {
    title: "Chitrogroho",
    image: "/img/projects/chitrogroho.png",
    year: "2026",
    category: "Web",
    paid: true,
    status: "LIVE",
    description:
      "A photography agency website paired with a custom CRM, featuring client management with spreadsheet-like editing, CSV export, a built-in photo editor, and an AI-assisted blog writer—all wrapped in a polished, visually rich experience.",
    tags: ["Next.js", "Hono.js", "PostgreSQL", "cloudflare", "zustand"],
    live: "https://www.chitrogroho.com",
    caseStudy: "/work/northwind-dashboard",
  },
  {
    title: "CDC",
    image: "/img/projects/cdc.png",
    year: "2025",
    category: "Web",
    paid:true,
    status: "LIVE",
    description:
      "A website for a disability-focused NGO that strengthened its public presence, supported fundraising efforts of over ৳2 lakh, and helped build credibility during its NGO Affairs Bureau registration process.",
    tags: ["Next.js", "Typescript", "Motion"],
    live: "https://centrefordisablesconcern.com",
  },
  {
    title: "Rankdevs",
    image: "/img/projects/rankdevs.png",
    year: "2024",
    category: "Web",
    status: "WIP",
    description:
      "A developer productivity platform tracking coding activity, with 250+ users and a #5 Product Hunt launch.",
    tags: ["Next.js", "vscode", "TypeScript", "docker", "hono.js"],
    live: "https://www.rankdevs.com/",
    repo: "https://github.com/Tamalckb531/rankdevs",
    caseStudy: "/work/plainfile-cli",
  },
  {
    title: "Codesign",
    image: "/img/projects/codesign.png",
    year: "2025",
    category: "Web",
    status: "LIVE",
    description:
    "A customizable code snippet sharing tool with support for multiple languages, custom backgrounds, and one-click copying.",
    tags: ["Next.js", "React", "prismjs"],
    live: "https://codesign-five.vercel.app/",
    repo: "https://github.com/Tamalckb531/codesign",
  },
  {
    title: "Gitopex",
    image: "/img/projects/gitopex.png",
    year: "2024",
    category: "Chrome-Extension",
    status: "WIP",
    description:
      "An AI-powered Chrome extension that uses RAG to explore GitHub profiles and repositories, letting developers ask questions about any codebase.",
    tags: ["React", "langchain", "pinecone", "prisma"],
    repo: "https://github.com/Tamalckb531/gitopex",
  },
  {
    title: "Scalergrad",
    image: "/img/projects/scalergrad.png",
    year: "2026",
    category: "Library",
    status: "LIVE",
    description:
      "A lightweight C++ autograd and neural network library inspired by micrograd, built from scratch for learning and experimentation.",
    tags: ["Next.js", "React", "prismjs"],
    repo: "https://github.com/Tamalckb531/scalergrad",
    caseStudy: "/work/plainfile-cli",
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
    "redis",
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
  redis: "redis",
  Qdrant: "qdrant",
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
