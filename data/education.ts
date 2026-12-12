export interface EducationItem {
  id: string;
  code: string;
  institution: string;
  program: string;
  location: string;
  focus: string;
  highlights: string[];
  accent: "cyan" | "purple";
}

export const EDUCATION: EducationItem[] = [
  {
    id: "rupp",
    code: "EDU-01",
    institution: "Royal University of Phnom Penh",
    program: "Computer Science",
    location: "Phnom Penh, Cambodia",
    focus:
      "Academic foundation in computer science, algorithms, data structures, database systems, and software engineering principles.",
    highlights: [
      "Core computer science theory and software design fundamentals",
      "Database architecture, networking, and systems engineering",
    ],
    accent: "cyan",
  },
  {
    id: "istad",
    code: "EDU-02",
    institution: "ISTAD",
    program: "IT Expert",
    location: "Phnom Penh, Cambodia",
    focus:
      "Intensive hands-on software engineering training centered on enterprise backend engineering, modern web frameworks, and production application delivery.",
    highlights: [
      "Enterprise Java, Spring Boot, and Spring Security engineering",
      "Modern full-stack development, DevOps workflows, and team project execution",
    ],
    accent: "purple",
  },
];
