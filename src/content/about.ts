// Content for the About section on Home (ADR 0023). Edit text here, not in components (ADR 0003).
// The countries and their colors live in src/content/countries.ts.

export const aboutStory = {
  label: "About",
  /** Shown at the top right of the section. */
  route: "Kuwait · Iran · UAE · China · USA",
  /** The title, on two lines; the second takes the selected country's color. */
  title: ["Shaped by", "five countries."],
  // TODO(borhan): read this through and make it sound like you.
  intro:
    "I was born in Kuwait, grew up between Iran, the UAE, and China, and moved to the United States in 2020, where I earned my computer science degree. Starting over in new places, and new languages, taught me to adapt fast and to listen first. It still shapes how I build software.",
  portrait: {
    src: "/portrait.jpg",
    alt: "Portrait of Borhan Rahimi",
    caption: "A portrait of me. A reflection of my heritage.",
  },

  /** The facts behind the story, in one row under it. */
  facts: {
    education: {
      label: "Education",
      lines: ["B.S. Computer Science", "UT San Antonio · 2026"],
    },
    // TODO(borhan): add how well you speak each, if you'd like (for example "native").
    languages: {
      label: "Languages",
      lines: ["Persian", "English"],
    },
    based: { label: "Based in", lines: ["San Antonio, Texas"] },
    interests: {
      label: "Engineering interests",
      // Each one shows up in my work: Costco IT, Linkwell, File Organizer.
      lines: ["Observability", "Full-stack web apps", "Performance", "Testing"],
    },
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
