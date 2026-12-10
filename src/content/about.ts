// Content for the About section (ADR 0012). Edit text here, not in components (ADR 0003).
// The countries and their colors live in src/content/countries.ts.

export const aboutHero = {
  /** The badge at the top: what I'm looking for, first. */
  availability: "Open to full-time roles",
  /** What I do, next to the badge. */
  focus: "Software engineer · Observability & full-stack",
  location: "San Antonio, TX",
  languages: "Persian · English",
  /** The name, on two lines; the second takes the selected country's color. */
  name: ["Borhan", "Rahimi."],
  tagline: ["Software engineer.", "Shaped by the world."],
  description:
    "Born in Kuwait, rooted in Persian heritage, and raised across cultures. Most recently an Observability Platform Engineering intern at Costco IT; before that, product work with H-E-B Digital.",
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
    },
    { value: "B.S. CS", label: "Computer Science, UTSA · 2026" },
  ],
  /** Leave src empty to show a "Your photo here" placeholder instead. */
  portrait: {
    src: "/Profile.png",
    alt: "Portrait of Borhan Rahimi",
    caption: "A portrait of me. A reflection of my heritage.",
  },
};
