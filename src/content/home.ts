// Content for the Home hero (ADR 0023). Edit text here, not in components (ADR 0003).

/** One fact in the proof row under the pitch. */
export type ProofItem = {
  value: string;
  label: string;
  /** Optional: where the label links, for example the project's code. */
  href?: string;
  /** Optional: a logo shown next to the value. */
  logo?: { src: string; width: number; height: number; alt: string };
};

export const home = {
  /** The professional title, next to the availability badge. */
  title: "Software Engineer · Observability & Full-Stack",
  location: "San Antonio, TX",
  /** The name, on two lines; the second is in Persian blue. */
  name: ["Borhan", "Rahimi."],
  headline: "I build reliable software, and the tools that keep it healthy.",
  description:
    "Most recently an Observability Platform Engineering intern at Costco IT; before that, product work with H-E-B Digital. B.S. Computer Science, UT San Antonio, 2026.",
  actions: {
    work: { label: "Explore my work", href: "#projects" },
  },
  /**
   * Proof, as numbers a recruiter can scan. Every figure comes from
   * src/content/work.ts (the résumé and the project READMEs).
   */
  proof: [
    {
      value: "300+",
      label: "employees use the Deli Menu Bot I co-built at Costco IT",
    },
    {
      value: "53s → 2s",
      label: "phone load time in Linkwell, my bookmark manager",
      href: "https://github.com/borhanrahimi/linkwell",
    },
    {
      value: "B.S. CS",
      label: "Computer Science, UT San Antonio · 2026",
      // The shield from the public-domain "UT San Antonio Logo.svg" (Wikimedia Commons).
      logo: {
        src: "/logos/ut-san-antonio.svg",
        width: 49,
        height: 48,
        alt: "UT San Antonio",
      },
    },
  ] as ProofItem[],
  /**
   * The portrait on the right. Leave src empty to show the placeholder.
   * Later: a standing photograph (tall, about 3:4) can replace it.
   */
  portrait: {
    src: "/portrait.jpg",
    alt: "Portrait of Borhan Rahimi",
    placeholder: "Standing portrait",
    note: "New photograph coming soon",
  },
  /** The navigation at the bottom of the hero. */
  sections: [
    { label: "About", href: "#about", note: "My story, across five countries" },
    {
      label: "Experience",
      href: "#experience",
      note: "Costco IT · H-E-B Digital",
    },
    {
      label: "Projects",
      href: "#projects",
      note: "Linkwell · File Organizer · NetGuard",
    },
    { label: "Contact", href: "#contact", note: "Email, LinkedIn, GitHub" },
  ],
};
