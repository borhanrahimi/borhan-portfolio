// Content for the About section. Edit text here, not in components (ADR 0003).

/** [longitude, latitude] — the order react-simple-maps expects. */
export type Coordinates = [number, number];

export type JourneyStop = {
  id: string;
  place: string;
  country: string;
  /** "home" = a place I lived (joined by the journey line); "visited" = a trip. */
  kind: "home" | "visited";
  years?: string;
  caption: string;
  coordinates: Coordinates;
  /** Optional photo in /public/journey/. Cards show a placeholder until it's added. */
  photo?: { src: string; alt: string };
};

export type Education = {
  school: string;
  degree: string;
  concentration: string;
  graduated: string;
  honors: string;
  gpa: string;
};

export const intro = {
  greeting: "Hi, I'm Borhan.",
  tagline: "I build web apps and automate the boring stuff.",
  paragraphs: [
    "I'm a software engineer and a Computer Science graduate of the University of Texas at San Antonio, where I focused on software engineering and graduated Cum Laude.",
    "Most recently, I interned on Costco IT's Observability Platform Engineering team, working with Dynatrace, DQL, dashboards, and automation to help teams understand what their systems are doing.",
    // TODO(borhan): confirm this sentence about what you're looking for.
    "Now I'm looking for my next role, where I can keep building reliable software and tools that save people time.",
  ],
};

export const education: Education = {
  school: "The University of Texas at San Antonio",
  degree: "B.S. in Computer Science",
  concentration: "Software Engineering",
  graduated: "May 2026",
  honors: "Cum Laude",
  gpa: "3.59",
};

export const languages = ["Persian (native)", "English"];

export const journeyIntro =
  "I was born in Kuwait, spent my early childhood moving between Kuwait, Dubai, and China, grew up in Iran, lived in Dubai again, and moved to the United States in 2020. English is my second language.";

/** Places I've lived, in order. The journey line connects them. */
export const homes: JourneyStop[] = [
  {
    id: "kuwait",
    place: "Kuwait City",
    country: "Kuwait",
    kind: "home",
    years: "Born here",
    caption: "Where it all started.",
    coordinates: [47.98, 29.37],
  },
  {
    id: "early-childhood",
    // TODO(borhan): which city in China? Coordinates are Beijing for now.
    place: "China",
    country: "China",
    kind: "home",
    years: "Early childhood",
    caption: "About a year and a half of moving between Kuwait, Dubai, and China as a kid.",
    coordinates: [116.4, 39.9],
  },
  {
    id: "iran",
    // TODO(borhan): which city? Coordinates are Tehran for now. Did you start in 2007 or 2008?
    place: "Iran",
    country: "Iran",
    kind: "home",
    years: "2008 – 2018",
    caption: "Where I grew up and went to school.",
    coordinates: [51.39, 35.69],
  },
  {
    id: "dubai",
    place: "Dubai",
    country: "United Arab Emirates",
    kind: "home",
    years: "2018 – 2020",
    caption: "Back to Dubai before the big move.",
    coordinates: [55.27, 25.2],
  },
  {
    id: "usa",
    // TODO(borhan): did you arrive in San Antonio, or somewhere else first?
    place: "San Antonio, Texas",
    country: "United States",
    kind: "home",
    years: "2020 – today",
    caption: "Studied Computer Science at UTSA, graduated Cum Laude, and started my career.",
    coordinates: [-98.49, 29.42],
  },
];

/** Places I've traveled to. Shown as smaller pins, without the journey line. */
export const travels: JourneyStop[] = [
  { id: "london", place: "London", country: "United Kingdom", kind: "visited", caption: "", coordinates: [-0.13, 51.51] },
  { id: "new-york", place: "New York City", country: "United States", kind: "visited", caption: "", coordinates: [-74.01, 40.71] },
  { id: "miami", place: "Miami", country: "United States", kind: "visited", caption: "", coordinates: [-80.19, 25.76] },
  { id: "minneapolis", place: "Minneapolis", country: "United States", kind: "visited", caption: "", coordinates: [-93.27, 44.98] },
  { id: "buffalo", place: "Buffalo", country: "United States", kind: "visited", caption: "", coordinates: [-78.88, 42.89] },
  // TODO(borhan): which city in Canada? Coordinates are Toronto for now.
  { id: "canada", place: "Toronto", country: "Canada", kind: "visited", caption: "", coordinates: [-79.38, 43.65] },
  // TODO(borhan): which city in California? Coordinates are Los Angeles for now.
  { id: "california", place: "Los Angeles", country: "United States", kind: "visited", caption: "", coordinates: [-118.24, 34.05] },
  { id: "seattle", place: "Seattle", country: "United States", kind: "visited", caption: "", coordinates: [-122.33, 47.61] },
];

export const outsideWork = [
  { label: "Gym", text: "Training keeps me disciplined and clears my head." },
  { label: "Friends", text: "Most of my best weekends are just good people and good food." },
  { label: "New cities", text: "I like walking a new city with no plan. Check the pins on the map." },
];
