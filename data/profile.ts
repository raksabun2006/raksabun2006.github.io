export interface HeroFocusArea {
  id: string;
  label: string;
  technologies: string;
  accent: "cyan" | "blue" | "purple" | "orange";
}

export interface HeroPillar {
  code: string;
  word: string;
  tag: string;
  meaning: string;
  accent: "cyan" | "blue" | "purple";
}

export interface SiteProfile {
  brand: string;
  fullName: string;
  title: string;
  shortTitle: string;
  location: string;
  githubUrl: string;
  githubHandle: string;
  portfolioUrl: string;
  portfolioDisplay: string;
  /**
   * Optional real email address.
   * Leave null until configured so no placeholder address is rendered.
   */
  email: string | null;
  /**
   * Optional truthful availability status (e.g. "OPEN TO BACKEND ROLES").
   * Leave null if you prefer not to show an availability status.
   */
  availabilityStatus: string | null;
  /**
   * Optional path inside /public for a custom GLB 3D developer model
   * (e.g. "/models/raksa-developer.glb"). When null, the stylized
   * procedural 3D developer character renders automatically.
   */
  characterModelPath: string | null;
  hero: {
    eyebrow: string;
    greeting: string;
    role: string;
    summary: string;
    subHeadline: string;
    headlineLines: [string, string, string];
    headlinePillars: [HeroPillar, HeroPillar, HeroPillar];
    focusAreas: HeroFocusArea[];
  };
  about: {
    title: string;
    eyebrow: string;
    paragraphs: string[];
    interests: string[];
    careerFocus: string;
  };
  contact: {
    title: string;
    eyebrow: string;
    description: string;
  };
}

export const SITE_PROFILE: SiteProfile = {
  brand: "RAKSA.DEV",
  fullName: "Bun Raksa",
  title: "Backend Developer / Software Engineer",
  shortTitle: "BACKEND DEVELOPER",
  location: "Phnom Penh, Cambodia",
  githubUrl: "https://github.com/raksabun2006",
  githubHandle: "raksabun2006",
  portfolioUrl: "https://bunraksa.github.io/",
  portfolioDisplay: "bunraksa.github.io",
  email: null,
  availabilityStatus: null,
  characterModelPath: null,
  hero: {
    eyebrow: "HELLO, WORLD.",
    greeting: "I'm Bun Raksa.",
    role: "BACKEND DEVELOPER",
    summary:
      "I build reliable backend systems, scalable APIs, and modern digital experiences using Java, Spring Boot, and cloud technologies.",
    subHeadline: "ENGINEERED WITH PURPOSE",
    headlineLines: ["CODE.", "SCALE.", "IMPACT."],
    headlinePillars: [
      {
        code: "01",
        word: "CODE",
        tag: "CLEAN ARCHITECTURE",
        meaning:
          "Structured Java, Spring Boot & TypeScript systems built for clarity and longevity.",
        accent: "cyan",
      },
      {
        code: "02",
        word: "SCALE",
        tag: "RESILIENT SYSTEMS",
        meaning:
          "Reliable PostgreSQL schemas, secure REST APIs, and cloud infrastructure ready to grow.",
        accent: "blue",
      },
      {
        code: "03",
        word: "IMPACT",
        tag: "REAL-WORLD VALUE",
        meaning:
          "Turning complex backend engineering into dependable software people trust every day.",
        accent: "purple",
      },
    ],
    focusAreas: [
      {
        id: "backend",
        label: "BACKEND ENGINEERING",
        technologies: "JAVA / SPRING BOOT / REST API",
        accent: "cyan",
      },
      {
        id: "database",
        label: "DATABASE SYSTEMS",
        technologies: "POSTGRESQL / MYSQL",
        accent: "blue",
      },
      {
        id: "cloud",
        label: "CLOUD & INFRASTRUCTURE",
        technologies: "AWS / DOCKER / LINUX",
        accent: "purple",
      },
      {
        id: "frontend",
        label: "FRONTEND DEVELOPMENT",
        technologies: "REACT / NEXT.JS / TYPESCRIPT",
        accent: "orange",
      },
    ],
  },
  about: {
    eyebrow: "01 // SYSTEM PROFILE",
    title: "ABOUT THE DEVELOPER",
    paragraphs: [
      "I am Bun Raksa, a software developer passionate about backend engineering, system architecture, and building practical digital solutions.",
      "I enjoy designing APIs, managing databases, implementing secure authentication, and deploying applications to cloud infrastructure.",
    ],
    interests: [
      "Scalable Backend Architecture",
      "RESTful API Design & Security",
      "Relational Database Modeling",
      "Cloud Infrastructure & Containerization",
    ],
    careerFocus:
      "Focused on backend engineering with Java, Spring Boot, PostgreSQL, and cloud-native tooling—bridging robust server-side systems with clean modern web and mobile interfaces.",
  },
  contact: {
    eyebrow: "05 // ESTABLISH CONNECTION",
    title: "LET'S BUILD SOMETHING GREAT.",
    description:
      "Have an interesting project or opportunity? Let's connect and create something meaningful.",
  },
};

export const NAV_ITEMS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
] as const;
