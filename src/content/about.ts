// Content for the About section (ADR 0012). Edit text here, not in components (ADR 0003).
// The countries and their colors live in src/content/countries.ts.

/** One fact in the proof row under the pitch. */
export type ProofItem = {
  value: string;
  label: string;
  /** Optional: where the label links, for example the project's code. */
  href?: string;
  /** Optional: a logo shown next to the value. */
  logo?: { src: string; width: number; height: number; alt: string };
};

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
  /** Leave src empty to show a "Your photo here" placeholder instead. */
  portrait: {
    src: "/portrait.jpg",
    alt: "Portrait of Borhan Rahimi",
    caption: "A portrait of me. A reflection of my heritage.",
  },
};

/**
 * The passport Easter egg (ADR 0017): opening every country in About earns a
 * stamp for each; with all five, this passport opens.
 */
export const passport = {
  title: "Passport",
  /** "Passport" in Persian. */
  titleNative: "گذرنامه",
  name: "Borhan Rahimi",
  /** My name in Persian. */
  nameNative: "برهان رحیمی",
  complete: "Journey complete",
  message:
    "You opened every place that shaped me. That kind of curiosity is what I bring to every project, too. Thanks for coming along.",
  cta: "Let's build something together",
};
