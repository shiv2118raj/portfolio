// ============================================================================
// SKILLS & TECHNOLOGY STACK CONFIGURATION
// Note: Intentionally excludes arbitrary/fabricated proficiency percentages.
// ============================================================================

export type SkillCategoryId =
  | "languages"
  | "concepts"
  | "frameworks"
  | "cloud"
  | "tools";

export interface SkillItem {
  name: string;
  tag: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  accent: "cyan" | "purple" | "indigo" | "emerald" | "sky";
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Systems, application & query languages",
    accent: "cyan",
    items: [
      { name: "C", tag: "Systems" },
      { name: "C++", tag: "DSA / Performance" },
      { name: "Python", tag: "AI / Backend" },
      { name: "Java", tag: "OOP / Backend" },
      { name: "HTML", tag: "Semantic Markup" },
      { name: "CSS", tag: "Modern Layouts" },
      { name: "JavaScript", tag: "Web Core" },
      { name: "TypeScript", tag: "Type Safety" },
      { name: "SQL", tag: "Relational Query" },
    ],
  },
  {
    id: "concepts",
    title: "Core Concepts",
    subtitle: "Computer science & engineering fundamentals",
    accent: "purple",
    items: [
      { name: "Data Structures & Algorithms", tag: "Problem Solving" },
      { name: "Object-Oriented Programming", tag: "Architecture" },
      { name: "Database Management", tag: "Data Modeling" },
      { name: "Operating Systems", tag: "Systems Internals" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    subtitle: "Full-stack web & API engineering",
    accent: "indigo",
    items: [
      { name: "React.js", tag: "UI Library" },
      { name: "Node.js", tag: "Runtime" },
      { name: "Next.js", tag: "Full-Stack React" },
      { name: "FastAPI", tag: "Async Python API" },
      { name: "Flask", tag: "Lightweight API" },
      { name: "REST APIs", tag: "Service Design" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Databases",
    subtitle: "Infrastructure, containers & persistence",
    accent: "emerald",
    items: [
      { name: "Google Cloud", tag: "Cloud Platform" },
      { name: "Docker", tag: "Containers" },
      { name: "MySQL", tag: "Relational DB" },
      { name: "MongoDB", tag: "Document DB" },
      { name: "Supabase", tag: "BaaS & Auth" },
      { name: "PostgreSQL", tag: "SQL Engine" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    subtitle: "Workflow, AI-assisted engineering & notebooks",
    accent: "sky",
    items: [
      { name: "VS Code", tag: "IDE" },
      { name: "Cursor", tag: "AI Editor" },
      { name: "Claude", tag: "AI Workflow" },
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration" },
      { name: "Google Colab", tag: "ML Notebooks" },
    ],
  },
];
