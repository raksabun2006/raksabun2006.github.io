export type SkillAccent = "cyan" | "blue" | "purple" | "orange";

export interface SkillItem {
  name: string;
  role: string;
  tag: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  description: string;
  accent: SkillAccent;
  items: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "backend",
    code: "SYS-01",
    title: "Backend",
    description:
      "Core server-side architectures, API design, authentication flows, and business logic.",
    accent: "cyan",
    items: [
      { name: "Java", role: "Core Backend Language", tag: "JVM" },
      { name: "Spring Boot", role: "Enterprise Microservices & APIs", tag: "FRAMEWORK" },
      { name: "Spring Security", role: "Auth, RBAC & Token Protection", tag: "SECURITY" },
      { name: "Laravel", role: "Full-Stack Web & Backend Applications", tag: "PHP" },
      { name: "REST APIs", role: "Contract-First Service Interfaces", tag: "PROTOCOL" },
    ],
  },
  {
    id: "database",
    code: "SYS-02",
    title: "Database",
    description:
      "Schema modeling, transactional reliability, query indexing, and caching layers.",
    accent: "blue",
    items: [
      { name: "PostgreSQL", role: "Relational Data & Complex Queries", tag: "RDBMS" },
      { name: "MySQL", role: "Transactional Application Storage", tag: "RDBMS" },
      { name: "Redis", role: "In-Memory Caching & Session Store", tag: "CACHE" },
    ],
  },
  {
    id: "frontend",
    code: "SYS-03",
    title: "Frontend",
    description:
      "Responsive interfaces, strongly typed web applications, and modern component systems.",
    accent: "purple",
    items: [
      { name: "React", role: "Component-Driven UI Architecture", tag: "UI" },
      { name: "Next.js", role: "App Router & Static Web Apps", tag: "FULLSTACK" },
      { name: "TypeScript", role: "Type-Safe Frontend Engineering", tag: "LANGUAGE" },
      { name: "Tailwind CSS", role: "Utility-First Design Systems", tag: "STYLING" },
    ],
  },
  {
    id: "mobile",
    code: "SYS-04",
    title: "Mobile",
    description:
      "Cross-platform mobile clients integrated directly with backend REST services.",
    accent: "orange",
    items: [
      { name: "Flutter", role: "Cross-Platform Mobile Applications", tag: "MOBILE" },
      { name: "Dart", role: "Structured Client App Logic", tag: "LANGUAGE" },
    ],
  },
  {
    id: "infrastructure",
    code: "SYS-05",
    title: "Infrastructure",
    description:
      "Containerized deployments, Linux server management, reverse proxies, and source control.",
    accent: "cyan",
    items: [
      { name: "Docker", role: "Reproducible Container Workloads", tag: "CONTAINERS" },
      { name: "AWS", role: "Cloud Hosting & Object Storage (S3)", tag: "CLOUD" },
      { name: "Linux", role: "Server Administration & Shell Ops", tag: "OS" },
      { name: "Nginx", role: "Reverse Proxy & Web Routing", tag: "EDGE" },
      { name: "Git", role: "Version Control & Team Workflows", tag: "VCS" },
    ],
  },
];
