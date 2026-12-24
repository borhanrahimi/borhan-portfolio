// Content for the Experience, Projects, and Contact sections (ADR 0003).
// Sources: the résumé (public/Borhan_Rahimi_RESUME.pdf), the READMEs of the
// repositories on github.com/borhanrahimi, and details Borhan confirmed.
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
  /** What stands out, as outcomes. Wrap the words a reader should catch in **double asterisks**. */
  highlights: string[];
  stack: string[];
  /** Who built it, when it wasn't just me. */
  team?: string;
  /** The app's own icon, in /public/projects. */
  icon?: string;
  /**
   * A picture of the project, in /public/projects, with its natural size.
   * `dark` is an optional version for the dark theme.
   */
  image?: {
    src: string;
    dark?: string;
    width: number;
    height: number;
    alt: string;
  };
  /** Empty links are hidden. The first one present is the main button. */
  links: {
    demo?: string;
    download?: string;
    code?: string;
    caseStudy?: string;
  };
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
  /** Shown beside the Skills title until a skill is pointed at (ADR 0025). */
  skillsHint: string;
  /** My skills by area. `icon` picks the area's icon in Skills.tsx. */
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
  skillsHint: "What I work with, by area. Point at one to see where I used it.",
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
  /** Where the rest of my work lives, linked at the top of the section. */
  more: string;
  /** Shown on the page, in this order. The first one is featured. */
  items: Project[];
  /** Drafted but not shown yet; move one into `items` to show it. */
  later: Project[];
} = {
  title: ["Things I've", "built."],
  intro: "Products I design, build, test, and ship end to end.",
  more: "https://github.com/borhanrahimi",
  // Text and pictures come from each project's README and repository.
  items: [
    {
      id: "linkwell",
      name: "Linkwell",
      kind: "Bookmark manager · Web app",
      summary: "Save links. Keep them alive. Actually come back to them.",
      highlights: [
        "All links on a phone went from **53 seconds to under 2**, with 10,000 links saved.",
        "**About 530 unit tests and 50 browser tests**, including WCAG AA contrast checks.",
        "Checks **every link daily**, keeps deleted items **30 days with Undo**, and is **secure by default**.",
      ],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Postgres",
        "Drizzle",
        "Playwright",
      ],
      image: {
        src: "/projects/linkwell-light.png",
        dark: "/projects/linkwell-dark.png",
        width: 2560,
        height: 1600,
        alt: "Linkwell's Home: a greeting, a Rediscover banner bringing back an old link, unread links as cards, and folders in the sidebar",
      },
      links: {
        demo: "https://linkwell-dypu.vercel.app/demo",
        code: "https://github.com/borhanrahimi/linkwell",
        caseStudy:
          "https://github.com/borhanrahimi/linkwell/blob/main/docs/CASE_STUDY.md",
      },
    },
    {
      id: "file-organizer",
      name: "File Organizer",
      kind: "macOS desktop app",
      summary: "Keeps your Downloads folder tidy, on its own.",
      highlights: [
        "**Sorts new downloads** by type, **cleans up their names**, and **never overwrites** a file.",
        "**Tauri and React** app with a **Python backend** and **91 pytest tests**.",
        "**Private by design**: nothing leaves your computer.",
      ],
      stack: ["Tauri", "Rust", "React", "TypeScript", "Python", "FastAPI"],
      icon: "/projects/file-organizer-icon.png",
      image: {
        src: "/projects/file-organizer-demo.gif",
        width: 720,
        height: 1015,
        alt: "File Organizer's window: status with a Start button, the source and destination folders, and the file categories",
      },
      links: {
        download:
          "https://github.com/borhanrahimi/file_organizer/releases/latest",
        code: "https://github.com/borhanrahimi/file_organizer",
      },
    },
    {
      id: "netguard",
      name: "NetGuard",
      kind: "Network security · CLI & dashboard",
      summary:
        "What's on my network, what changed, and is anything exposed that shouldn't be?",
      highlights: [
        "Finds every device, **scans its ports**, and **alerts on changes** against a saved baseline.",
        "Flags **risky services, ARP spoofing, and expiring certificates**, by desktop, webhook, or email.",
        "**277 pytest tests** with a **90% coverage gate**, CI on Python 3.10–3.13, and a Docker image.",
      ],
      stack: ["Python", "FastAPI", "SQLite", "React", "TypeScript", "Docker"],
      image: {
        src: "/projects/netguard-dashboard.png",
        width: 2560,
        height: 1800,
        alt: "NetGuard's dashboard: summary cards above the device list, with risky open ports highlighted",
      },
      links: {
        code: "https://github.com/borhanrahimi/NetGuard",
        caseStudy:
          "https://github.com/borhanrahimi/NetGuard/blob/main/docs/CASE_STUDY.md",
      },
    },
  ],
  later: [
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
        demo: "https://mygrocery.vercel.app",
        code: "https://github.com/borhanrahimi/mygrocery",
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

// ------------------------------------------ 02 Experience · Easter egg

/**
 * The back of the Costco card (ADR 0022): my employee badge, laid out like the
 * real one. I've worked in a Costco warehouse since 2021; the Costco IT
 * internship came in summer 2026.
 */
export const costcoBadge = {
  hint: "Flip my badge",
  first: "Borhan",
  last: "Rahimi",
  since: "2021",
  /** An illustrated portrait of me, on the blue of the real badge photo. */
  photo: { src: "/badge-portrait.jpg", alt: "Illustrated portrait of Borhan" },
  /** Where the real badge prints its card numbers, mine tells the story instead. */
  story: "Warehouse since 2021 · Costco IT 2026",
  access: "Access granted",
  back: "Flip back",
  /** The receipt printed from the badge: my path through the warehouse. */
  receipt: {
    button: "Print receipt",
    store: "Costco Wholesale",
    // Confirmed by Borhan (2026-12-10).
    warehouse: "Sonterra #693 · San Antonio, TX",
    member: "Borhan Rahimi · Employee since 2021",
    lines: [
      { item: "Food court", note: "$1.50 hot dog era" },
      { item: "Deli", note: "" },
      { item: "Front end", note: "Cashier assistant" },
      { item: "Cashier", note: "Now" },
    ],
    addOn: { item: "Costco IT", note: "Intern, summer 2026" },
    total: "Departments: 4 · Since 2021",
    thanks: "Thank you! Please come again.",
    close: "Tear off",
  },
};

// ---------------------------------------------- 03 Projects · Easter eggs

/** Small surprises on the project cards (ADR 0021). */
export const projectEggs = {
  /** The bookmark ribbon on Linkwell's screenshot. */
  save: "Save this site",
  saved: "Saved. Linkwell will bring it back in 2 months.",
  /** File Organizer's icon tidies its own stack. */
  organize: "Organize",
  organized: "Sorted by name",
  /** NetGuard spots a new device on the network: the visitor. */
  alert: {
    warning: "Warning",
    newDevice: "New device on the network: you",
    trust: "Trust this device",
    trustedLabel: "Trusted",
    trusted: "Added to baseline. Welcome to the network.",
    forget: "Forget this device",
  },
};

// -------------------------------------------------------------- 04 Contact

export const contact = {
  title: ["Let's build", "something together."],
  text: "Hiring for a full-time software engineering role, or have a project in mind? I'd love to hear from you. Email is the fastest way to reach me; LinkedIn, GitHub, and my résumé are right here too.",
  /** The boarding pass: the trip ends in my inbox (ADR 0020). */
  pass: {
    flight: "BR 2026",
    board: "DEPARTURES  BR 2026  YOU > SAN ANTONIO  BOARDING",
    passenger: "You",
    from: { code: "YOU", label: "Wherever you are" },
    to: { code: "SAT", label: "San Antonio, TX" },
    seat: "Full-time SWE",
    emailLabel: "Gate: my inbox · Write to me",
    boarding: "Now",
    checkedIn: "Checked in",
    scanned: "Welcome aboard. See you in my inbox.",
  },
  /**
   * What I'm probably doing at each hour in San Antonio, shown under the live clock.
   * Confirmed by Borhan (2026-12-10).
   */
  status: [
    {
      from: 0,
      text: "Probably asleep. Your message will be the first thing I read.",
    },
    { from: 7, text: "Starting the day. Good time to say hi." },
    { from: 9, text: "Probably writing code right now." },
    { from: 18, text: "Probably building a side project." },
    { from: 22, text: "Winding down. I'll reply in the morning." },
  ],
  footer: "Designed and built by me in San Antonio.",
};
