export type ProjectAccent = "cyan" | "blue" | "purple" | "orange";

export type ProjectVisualType =
  | "engineerbiz"
  | "devsolve"
  | "mart-system"
  | "ecommerce-mobile";

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  category: string;
  technologies: string[];
  highlightsLabel: string;
  highlights: string[];
  architectureNotes: string[];
  accent: ProjectAccent;
  visualType: ProjectVisualType;
  /**
   * Set real GitHub repository URL or live URL when publicly available.
   * Left null so no unverified URLs are rendered.
   */
  githubUrl: string | null;
  liveUrl: string | null;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "engineerbiz",
    number: "01",
    slug: "engineerbiz",
    title: "ENGINEERBIZ",
    subtitle: "Engineering Business Management System",
    category: "Business Management System",
    summary:
      "An engineering business management system built with Java, Spring Boot, PostgreSQL, and Next.js.",
    description:
      "EngineerBiz combines a Java and Spring Boot backend with PostgreSQL persistence and a Next.js web frontend to support engineering business operations and management.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Next.js"],
    highlightsLabel: "CORE FOCUS",
    highlights: [
      "Engineering business operations and management workflows",
      "Backend services built with Java and Spring Boot",
      "Relational data persistence with PostgreSQL",
      "Web interface built with Next.js",
    ],
    architectureNotes: [
      "Java and Spring Boot backend handling application services",
      "PostgreSQL database backing core business records",
      "Next.js frontend connected to backend APIs",
    ],
    accent: "cyan",
    visualType: "engineerbiz",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "devsolve",
    number: "02",
    slug: "devsolve",
    title: "DEVSOLVE",
    subtitle: "Developer & Cybersecurity Platform",
    category: "Developer & Cybersecurity Platform",
    summary:
      "A developer and cybersecurity platform built with Next.js, React, Spring Boot, PostgreSQL, and Keycloak.",
    description:
      "DevSolve integrates a Next.js and React frontend with Spring Boot services, PostgreSQL persistence, and Keycloak identity management across organization, role, permission, and user profile workflows.",
    technologies: [
      "Next.js",
      "React",
      "Spring Boot",
      "PostgreSQL",
      "Keycloak",
    ],
    highlightsLabel: "CONTRIBUTIONS",
    highlights: [
      "Frontend UI development",
      "Organization management",
      "Role and permission APIs",
      "User profile integration",
    ],
    architectureNotes: [
      "Next.js and React frontend for user and organization interfaces",
      "Spring Boot APIs for organization, role, and permission management",
      "PostgreSQL storage paired with Keycloak identity integration",
    ],
    accent: "purple",
    visualType: "devsolve",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "mart-system",
    number: "03",
    slug: "mart-system",
    title: "MART SYSTEM",
    subtitle: "Business Management & Ecommerce Platform",
    category: "Business & Ecommerce Platform",
    summary:
      "A business management and ecommerce platform built with Java, Spring Boot, PostgreSQL, Next.js, and AWS.",
    description:
      "Mart System brings together backend system development, REST API architecture, PostgreSQL database management, business and ecommerce functionality, and AWS deployment and infrastructure.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Next.js", "AWS"],
    highlightsLabel: "CORE FOCUS",
    highlights: [
      "Backend system development",
      "REST API architecture",
      "Database management",
      "Business and ecommerce functionality",
      "Application deployment and infrastructure",
    ],
    architectureNotes: [
      "Java and Spring Boot REST API architecture serving business and ecommerce workflows",
      "PostgreSQL database management for structured operational and commerce data",
      "Next.js frontend deployed alongside AWS cloud infrastructure",
    ],
    accent: "blue",
    visualType: "mart-system",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "ecommerce-mobile-application",
    number: "04",
    slug: "ecommerce-mobile-application",
    title: "ECOMMERCE MOBILE APPLICATION",
    subtitle: "Mobile Ecommerce Application",
    category: "Mobile Application",
    summary:
      "A mobile ecommerce application built with Flutter and Dart, communicating with backend REST APIs through Dio.",
    description:
      "A cross-platform mobile ecommerce client developed in Flutter and Dart using Dio to integrate cleanly with backend REST APIs.",
    technologies: ["Flutter", "Dart", "Dio", "REST APIs"],
    highlightsLabel: "IMPLEMENTATION FOCUS",
    highlights: [
      "Cross-platform mobile application built with Flutter and Dart",
      "REST API networking implemented with Dio",
      "Mobile ecommerce user flows connected to backend services",
    ],
    architectureNotes: [
      "Flutter and Dart client architecture for mobile devices",
      "Dio HTTP client managing requests to backend REST APIs",
    ],
    accent: "orange",
    visualType: "ecommerce-mobile",
    githubUrl: null,
    liveUrl: null,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
