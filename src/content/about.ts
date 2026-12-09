// Content for the About section. Edit text here, not in components (ADR 0003).

/** [longitude, latitude] — the order react-simple-maps expects. */
export type Coordinates = [number, number];

export type JourneyStop = {
  id: string;
  place: string;
  country: string;
  /** ISO 3166 two-letter code, shown on cards without a photo. */
  countryCode: string;
  /** IATA airport code, shown on the boarding pass. Homes only. */
  airport?: string;
  /** "home" = a place I lived (joined by the journey line); "visited" = a trip. */
  kind: "home" | "visited";
  years?: string;
  caption: string;
  coordinates: Coordinates;
  /** Optional photo in /public/journey/. Without one, the card shows the country code. */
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
  /** Words wrapped in *asterisks* are highlighted. */
  tagline: "I *build* web apps and *automate* the boring stuff.",
  summary:
    "Born in Kuwait, raised in Iran, and calling Texas home since 2020. I like turning slow, manual work into clean software and automation that people actually enjoy using.",
  // TODO(borhan): confirm this sentence about what you're looking for.
  lookingFor: "Now looking for my next role building reliable software and tools that save people time.",
  // TODO(borhan): confirm, or change to what fits (for example "Open to new grad roles").
  status: "Open to full-time roles",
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

export const journeyTitle = "From Kuwait to Texas";

/** Details printed on the boarding-pass map. */
export const boardingPass = {
  flight: "BR 2020",
  passenger: "Rahimi / Borhan",
  arrived: "2020",
};

export const journeyIntro =
  "I was born in Kuwait, spent my early childhood moving between Kuwait, Dubai, and China, grew up in Iran, lived in Dubai again, and moved to the United States in 2020. English is my second language.";

/** Places I've lived, in order. The journey line connects them. */
export const homes: JourneyStop[] = [
  {
    id: "kuwait",
    place: "Kuwait City",
    airport: "KWI",
    country: "Kuwait",
    countryCode: "KW",
    kind: "home",
    years: "Born here",
    caption: "Where it all started.",
    coordinates: [47.98, 29.37],
  },
  {
    id: "early-childhood",
    // TODO(borhan): which city in China? Coordinates and airport (PEK) are Beijing for now.
    place: "China",
    airport: "PEK",
    country: "China",
    countryCode: "CN",
    kind: "home",
    years: "Early childhood",
    caption: "About a year and a half of moving between Kuwait, Dubai, and China as a kid.",
    coordinates: [116.4, 39.9],
  },
  {
    id: "iran",
    // TODO(borhan): which city? Coordinates and airport (IKA) are Tehran for now. Did you start in 2007 or 2008?
    place: "Iran",
    airport: "IKA",
    country: "Iran",
    countryCode: "IR",
    kind: "home",
    years: "2008 – 2018",
    caption: "Where I grew up and went to school.",
    coordinates: [51.39, 35.69],
  },
  {
    id: "dubai",
    place: "Dubai",
    airport: "DXB",
    country: "United Arab Emirates",
    countryCode: "AE",
    kind: "home",
    years: "2018 – 2020",
    caption: "Back to Dubai before the big move.",
    coordinates: [55.27, 25.2],
  },
  {
    id: "usa",
    // TODO(borhan): did you arrive in San Antonio, or somewhere else first?
    place: "San Antonio, Texas",
    airport: "SAT",
    country: "United States",
    countryCode: "US",
    kind: "home",
    years: "2020 – today",
    caption: "Studied Computer Science at UTSA, graduated Cum Laude, and started my career.",
    coordinates: [-98.49, 29.42],
  },
];

/** Places I've traveled to. Shown as smaller pins, without the journey line. */
export const travels: JourneyStop[] = [
  { id: "london", place: "London", country: "United Kingdom", countryCode: "GB", kind: "visited", caption: "", coordinates: [-0.13, 51.51] },
  { id: "new-york", place: "New York City", country: "United States", countryCode: "US", kind: "visited", caption: "", coordinates: [-74.01, 40.71] },
  { id: "miami", place: "Miami", country: "United States", countryCode: "US", kind: "visited", caption: "", coordinates: [-80.19, 25.76] },
  { id: "minneapolis", place: "Minneapolis", country: "United States", countryCode: "US", kind: "visited", caption: "", coordinates: [-93.27, 44.98] },
  { id: "buffalo", place: "Buffalo", country: "United States", countryCode: "US", kind: "visited", caption: "", coordinates: [-78.88, 42.89] },
  // TODO(borhan): which city in Canada? Coordinates are Toronto for now.
  { id: "canada", place: "Toronto", country: "Canada", countryCode: "CA", kind: "visited", caption: "", coordinates: [-79.38, 43.65] },
  // TODO(borhan): which city in California? Coordinates are Los Angeles for now.
  { id: "california", place: "Los Angeles", country: "United States", countryCode: "US", kind: "visited", caption: "", coordinates: [-118.24, 34.05] },
  { id: "seattle", place: "Seattle", country: "United States", countryCode: "US", kind: "visited", caption: "", coordinates: [-122.33, 47.61] },
];

export const outsideWork = ["Gym", "Friends", "Traveling to new cities"];
