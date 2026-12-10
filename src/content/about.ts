// Content for the About section (ADR 0012). Edit text here, not in components (ADR 0003).
// The countries and their colors live in src/content/countries.ts.

export const aboutHero = {
  label: "About me",
  location: "San Antonio, TX / United States",
  /** The name, on two lines; the second takes the selected country's color. */
  name: ["Borhan", "Rahimi."],
  tagline: ["Software engineer.", "Shaped by the world."],
  description:
    "Born in Kuwait, rooted in Persian heritage, and raised across cultures. I bring a global perspective to building meaningful software.",
  actions: [
    { label: "Explore my work", href: "#projects" },
    { label: "My experience", href: "#experience" },
  ],
  /** The strip along the bottom of the screen. */
  credentials: ["B.S. Computer Science", "Costco IT alumni"],
  /** Leave src empty to show a "Your photo here" placeholder instead. */
  portrait: {
    src: "/Profile.png",
    alt: "Portrait of Borhan Rahimi",
    caption: "A portrait of me. A reflection of my heritage.",
  },
};
