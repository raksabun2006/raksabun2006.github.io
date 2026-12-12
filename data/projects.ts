export type ProjectAccent = "cyan" | "blue" | "purple" | "orange";

export type ProjectVisualType =
  | "engineerbiz"
  | "devsolve"
  | "letter-management"
  | "maff-schedule"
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
   * Left null when private or not yet published so no fake URLs are exposed.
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
    category: "Enterprise Full-Stack Platform",
    summary:
      "An engineering business management system built to structure operational workflows, project records, and core business processes.",
    description:
      "EngineerBiz combines a Java and Spring Boot backend with PostgreSQL persistence and a Next.js web interface to support day-to-day engineering business operations and management.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Next.js"],
    highlightsLabel: "CORE FOCUS",
    highlights: [
      "Structured backend services for engineering business operations and management",
      "Relational PostgreSQL data modeling for consistent operational records",
      "RESTful API layer connecting Spring Boot business logic with a Next.js frontend",
      "Modular architecture designed for maintainability and operational clarity",
    ],
    architectureNotes: [
      "Spring Boot REST API layer handling domain workflows and data validation",
      "PostgreSQL relational schema designed for operational traceability",
      "Next.js frontend interface for streamlined business management views",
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
    category: "Security & Identity Platform",
    summary:
      "A collaborative developer and cybersecurity platform integrating Next.js, Spring Boot, PostgreSQL, and Keycloak identity management.",
    description:
      "DevSolve delivers organization-level administration, fine-grained role and permission APIs, and integrated user profiles backed by Spring Boot and Keycloak.",
    technologies: [
      "Next.js",
      "React",
      "Spring Boot",
      "PostgreSQL",
      "Keycloak",
    ],
    highlightsLabel: "KEY CONTRIBUTIONS",
    highlights: [
      "Frontend UI implementation in Next.js and React",
      "Organization management features for multi-member workspaces",
      "Role and permission APIs enforcing structured access control",
      "User profile integration connected with Keycloak identity services",
    ],
    architectureNotes: [
      "Keycloak integration for centralized authentication and identity federation",
      "Spring Boot authorization endpoints powering role and permission management",
      "Next.js and React interface synchronized with organization and profile APIs",
    ],
    accent: "purple",
    visualType: "devsolve",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "letter-management-system",
    number: "03",
    slug: "letter-management-system",
    title: "LETTER MANAGEMENT SYSTEM",
    subtitle: "Monolithic Laravel Document Management Application",
    category: "Document Workflow System",
    summary:
      "A monolithic Laravel document management platform built for organizing incoming and outgoing correspondence with secure private storage.",
    description:
      "Designed around institutional correspondence workflows, this Laravel and MySQL application tracks incoming and outgoing letters, enforces role-based access control, and stores document attachments privately on AWS S3.",
    technologies: ["Laravel", "PHP", "MySQL", "AWS S3"],
    highlightsLabel: "SYSTEM FEATURES",
    highlights: [
      "Incoming and outgoing letter registration and lifecycle tracking",
      "Role-based access control restricting sensitive document operations",
      "Document attachment handling tied directly to correspondence records",
      "Private file storage architecture backed by AWS S3",
    ],
    architectureNotes: [
      "Monolithic Laravel MVC design with policy-driven RBAC enforcement",
      "MySQL indexing for correspondence lookup and status filtering",
      "AWS S3 private buckets for secure attachment storage and controlled access",
    ],
    accent: "blue",
    visualType: "letter-management",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "maff-schedule-alert",
    number: "04",
    slug: "maff-schedule-alert",
    title: "MAFF SCHEDULE ALERT",
    subtitle: "Scheduling & Notification Management System",
    category: "Automated Notification Engine",
    summary:
      "A scheduling and automated alert management system using Laravel, MySQL, and Telegram Bot delivery for timely operational reminders.",
    description:
      "MAFF Schedule Alert streamlines schedule tracking and automated alert dispatch by pairing a Laravel and MySQL management backend with direct Telegram Bot notifications.",
    technologies: ["Laravel", "PHP", "MySQL", "Telegram Bot"],
    highlightsLabel: "SYSTEM CAPABILITIES",
    highlights: [
      "Centralized schedule entry and event management in Laravel",
      "Automated Telegram Bot alert dispatch for upcoming schedules",
      "MySQL persistence for structured schedules and notification states",
      "Practical workflow integration tailored for daily organizational use",
    ],
    architectureNotes: [
      "Laravel scheduled task runner evaluating upcoming alert windows",
      "Telegram Bot API integration for reliable real-time notifications",
      "MySQL backend tracking schedule records and alert delivery status",
    ],
    accent: "orange",
    visualType: "maff-schedule",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "ecommerce-mobile-application",
    number: "05",
    slug: "ecommerce-mobile-application",
    title: "ECOMMERCE MOBILE APPLICATION",
    subtitle: "Cross-Platform Mobile Commerce Client",
    category: "Mobile Application",
    summary:
      "A mobile ecommerce application engineered with Flutter and Dart, consuming structured REST APIs via Dio.",
    description:
      "Built for smooth mobile shopping experiences, this Flutter application integrates directly with RESTful backend services using Dio for clean networking, state handling, and responsive UI.",
    technologies: ["Flutter", "Dart", "Dio", "REST APIs"],
    highlightsLabel: "ENGINEERING HIGHLIGHTS",
    highlights: [
      "Cross-platform mobile UI built with Flutter and Dart",
      "Structured HTTP client layer using Dio for REST API communication",
      "Responsive product browsing and mobile commerce interaction flows",
      "Clean separation between API services and presentation widgets",
    ],
    architectureNotes: [
      "Dio HTTP client configured for structured API requests and error handling",
      "Modular Flutter widget tree targeting smooth mobile performance",
      "REST API integration supporting catalog and mobile commerce workflows",
    ],
    accent: "cyan",
    visualType: "ecommerce-mobile",
    githubUrl: null,
    liveUrl: null,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
