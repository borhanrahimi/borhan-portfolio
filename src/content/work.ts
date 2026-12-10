// Content for the Experience, Projects, and Contact sections (ADR 0003).
// Sources: the résumé (public/Borhan_Rahimi_RESUME.pdf), the READMEs of the
// repositories on github.com/borhanrahimi, and details Borhan confirmed.
// Lines marked TODO(borhan) are open questions to answer before launch.
//
// Every section fills one screen (ADR 0010), so keep highlights to about three
// short lines each.

export type Role = {
  id: string;
  company: string;
  title: string;
  /** Second line under the company, for example the program name. */
  context?: string;
  period: string;
  location: string;
  /** How long the role lasted, shown after the period, for example "4 mos". */
  duration: string;
  /**
   * What I did, written as outcomes where possible. The first one is the headline.
   * Wrap the words a skimming reader should catch in **double asterisks**; they show in bold.
   */
  highlights: string[];
  stack: string[];
  current?: boolean;
  /** The company's logo in /public/logos, with its natural size (for the aspect ratio). */
  logo: { src: string; width: number; height: number };
};

export type Project = {
  id: string;
  name: string;
  /** What kind of thing it is, in a few words. */
  kind: string;
  /** The problem it solves, in one or two sentences. */
  summary: string;
  highlights: string[];
  stack: string[];
  /** Who built it, when it wasn't just me. */
  team?: string;
  /** Empty links are hidden. */
  links: { code?: string; demo?: string };
};

// ----------------------------------------------------------- 02 Experience

export const experience: {
  title: string[];
  intro: string;
  /** The years the roles cover, shown at the top of the section. */
  years: string;
  /** Where I studied, shown under the introduction. */
  education: {
    degree: string;
    school: string;
    year: string;
    logo: { src: string; width: number; height: number };
  };
  roles: Role[];
  /** My skills by area. `icon` picks the area's icon in Experience.tsx. */
  skills: {
    label: string;
    icon: "observability" | "languages" | "stack" | "data";
    items: string[];
  }[];
} = {
  title: ["Where I've", "done the work."],
  years: "2025 – 2026",
  education: {
    degree: "B.S. Computer Science",
    school: "UT San Antonio",
    year: "2026",
    // The shield from the public-domain "UT San Antonio Logo.svg" (Wikimedia Commons).
    logo: { src: "/logos/ut-san-antonio.svg", width: 49, height: 48 },
  },
  intro:
    "Enterprise observability at Costco IT, and production-style product work with H-E-B Digital.",
  roles: [
    {
      id: "costco",
      company: "Costco IT",
      logo: { src: "/logos/costco.svg", width: 201, height: 72 },
      title: "Observability Platform Engineering Intern",
      period: "Jun – Sep 2026",
      duration: "4 mos",
      location: "Issaquah, WA · On-site",
      highlights: [
        "Co-built the **Deli Menu Bot**, used by **more than 300 active employees**.",
        "Built **Dynatrace dashboards, notebooks, and DQL queries** that made problems **easier to see and faster to troubleshoot**.",
        "Analyzed **application performance, infrastructure health, logs, and distributed traces**, and worked on **platform automation**.",
      ],
      stack: ["Dynatrace", "DQL", "Dashboards", "Distributed tracing"],
    },
    {
      id: "heb",
      company: "H-E-B Digital",
      logo: { src: "/logos/heb.svg", width: 536, height: 186 },
      title: "Software Engineering Student",
      context: "Quest for Texas Best · University–industry project",
      period: "Aug 2025 – May 2026",
      duration: "10 mos",
      location: "San Antonio, TX",
      highlights: [
        "Built **reusable frontend features** with **React and TypeScript** in a production-style team.",
        "Integrated **FastAPI REST services** and modeled **PostgreSQL data** with SQLAlchemy.",
        "Worked in **Agile sprints** with Docker, GitLab, Jira, Postman, and pytest.",
      ],
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
    },
  ],
  /** The toolkit, grouped as on the résumé. */
  skills: [
    {
      label: "Observability",
      icon: "observability",
      items: ["Dynatrace", "DQL", "Dashboards", "Logs", "Distributed traces"],
    },
    {
      label: "Languages",
      icon: "languages",
      items: ["TypeScript", "JavaScript", "Python", "Java", "C", "SQL"],
    },
    {
      label: "Frontend & backend",
      icon: "stack",
      items: [
        "React",
        "Next.js",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "FastAPI",
      ],
    },
    {
      label: "Data & tools",
      icon: "data",
      items: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Docker",
        "Git",
        "pytest",
        "Playwright",
      ],
    },
  ],
};

// ------------------------------------------------------------- 03 Projects

export const projects: {
  title: string[];
  intro: string;
  featured: Project;
  items: Project[];
} = {
  title: ["Things I've", "built."],
  intro: "Products I design, build, test, and ship end to end.",
  featured: {
    id: "linkwell",
    name: "Linkwell",
    kind: "Bookmark manager · Web app",
    summary: "Save links. Keep them alive. Actually come back to them.",
    highlights: [
      "Made All links on a phone load in under 2 seconds instead of 53, with 10,000 links (keyset pagination on a partial index).",
      "About 530 unit tests and 50 browser tests, including WCAG AA contrast checks in light and dark mode.",
      "Checks every link daily, keeps deleted items 30 days with Undo, and is secure by default (CSP, SSRF protection, rate limits).",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Postgres",
      "Drizzle",
      "Playwright",
    ],
    links: {
      code: "https://github.com/borhanrahimi/linkwell",
      demo: "https://linkwell-dypu.vercel.app/demo",
    },
  },
  items: [
    {
      id: "file-organizer",
      name: "File Organizer",
      kind: "macOS desktop app",
      summary:
        "Keeps the Downloads folder tidy on its own: sorts new files by type and cleans up their names, all on your computer.",
      highlights: [
        "Tauri app with a React interface and a Python backend, 91 pytest tests, automatic releases.",
      ],
      stack: ["Tauri", "React", "Python", "FastAPI"],
      links: { code: "https://github.com/borhanrahimi/file_organizer" },
    },
    {
      id: "mygrocery",
      name: "MyGrocery",
      kind: "Full-stack e-commerce",
      summary:
        "An online grocery store, from browsing to Stripe checkout to order history.",
      highlights: [
        "Built authentication, filtering, cart, discounts, checkout, and the REST API.",
      ],
      stack: ["React", "Express", "MongoDB", "Stripe"],
      team: "Team of five, UTSA Software Engineering",
      links: {
        code: "https://github.com/borhanrahimi/mygrocery",
        demo: "https://mygrocery.vercel.app",
      },
    },
    {
      id: "course-planner",
      name: "Student Course Planner",
      kind: "Web app",
      summary:
        "Browse UTSA courses, plan sections into a schedule, and manage the catalog as an admin.",
      highlights: [
        "JWT sign-in, role-based admin routes, and a relational model for courses and sections.",
      ],
      stack: ["React", "TypeScript", "Node.js", "MySQL"],
      links: { code: "https://github.com/borhanrahimi/student-course-planner" },
    },
  ],
};

// -------------------------------------------------------------- 04 Contact

export const contact = {
  title: ["Let's build", "something reliable."],
  text: "I'm open to full-time software engineering roles. The fastest way to reach me is email.",
};
