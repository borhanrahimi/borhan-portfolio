// Content for the About section. Edit text here, not in components (ADR 0003).
//
// Facts here are only what Borhan has confirmed. Lines marked
// TODO(borhan) are drafts or open questions to review before launch.

/** [longitude, latitude] */
export type Coordinates = [number, number];

/** A place I've lived, as it appears on the journey map. */
export type Place = {
  id: string;
  /** Short name on the map, for example "Dubai" or "Iran". */
  name: string;
  /** Second line, for example "United Arab Emirates". */
  region: string;
  /** The country's name in the world-atlas data, used to shade it on the map. */
  atlasCountry: string;
  /**
   * Exact coordinates, for a city. Leave out for a country-level place: the
   * marker then sits at the country's center, drawn hollow, so the map never
   * suggests a city I haven't named.
   */
  coordinates?: Coordinates;
  /** Which side of the marker its label sits on. */
  label: "left" | "right" | "top" | "bottom";
};

/** How far the map zooms for a chapter. */
export type MapView = "world" | "asia" | "gulf";

/** One entry on the journey timeline. */
export type Chapter = {
  id: string;
  period: string;
  title: string;
  text: string;
  /** Places highlighted on the map. */
  places: string[];
  /** A move with known dates, drawn as a route. Undated moves have no route. */
  route?: { from: string; to: string; year: string };
  view: MapView;
};

export type GalleryPhoto = {
  /** Path in /public, for example "/gallery/seattle.jpg". */
  src: string;
  alt: string;
  caption?: string;
  /** Shape in the grid. */
  shape: "wide" | "tall" | "square";
  width: number;
  height: number;
};

// ---------------------------------------------------------------- 1.1 Intro

export const intro = {
  name: "Borhan Rahimi",
  role: "Software Engineer",
  headline: ["Born in Kuwait.", "Rooted in Iran.", "Shaped by the world."],
  summary:
    "I'm Borhan Rahimi, a software engineer with a story that spans five countries, different cultures, and a lifelong curiosity about the world.",
  // TODO(borhan): confirm, or change to what fits (for example "Open to new grad roles").
  status: "Open to full-time roles",
  home: "San Antonio, Texas",
  homeCoordinates: [-98.49, 29.42] as Coordinates,
};

// -------------------------------------------------------------- 1.2 Journey

export const journey = {
  title: ["Many places.", "One story."],
  intro:
    "From the Gulf to Texas: the places that shaped me, in the order they happened. Select a chapter to see it on the map.",
};

export const places: Place[] = [
  { id: "kuwait", name: "Kuwait", region: "Kuwait", atlasCountry: "Kuwait", label: "left" },
  { id: "iran", name: "Iran", region: "Iran", atlasCountry: "Iran", label: "top" },
  {
    id: "dubai",
    name: "Dubai",
    region: "United Arab Emirates",
    atlasCountry: "United Arab Emirates",
    coordinates: [55.27, 25.2],
    label: "right",
  },
  { id: "china", name: "China", region: "China", atlasCountry: "China", label: "right" },
  {
    id: "san-antonio",
    name: "San Antonio",
    region: "Texas, United States",
    atlasCountry: "United States of America",
    coordinates: [-98.49, 29.42],
    label: "bottom",
  },
];

export const chapters: Chapter[] = [
  {
    id: "born",
    period: "The beginning",
    title: "Born in Kuwait",
    text: "I was born in Kuwait, but my roots are in Iran.",
    places: ["kuwait"],
    view: "gulf",
  },
  {
    id: "childhood",
    period: "Early childhood",
    title: "Kuwait, Iran, Dubai, and China",
    text: "My earliest years moved between four places. Those moves went back and forth, so the map shows them as places rather than a route.",
    places: ["kuwait", "iran", "dubai", "china"],
    view: "asia",
  },
  {
    id: "dubai-2007",
    period: "2007 – 2008",
    title: "Dubai",
    text: "A year in Dubai, in the United Arab Emirates.",
    places: ["dubai"],
    view: "gulf",
  },
  {
    id: "iran",
    period: "2008 – 2018",
    title: "Iran",
    text: "Ten years in Iran, where I grew up and went to school.",
    places: ["iran"],
    route: { from: "dubai", to: "iran", year: "2008" },
    view: "gulf",
  },
  {
    id: "dubai-2018",
    period: "2018 – 2020",
    title: "Dubai, again",
    text: "Back to Dubai before the biggest move yet.",
    places: ["dubai"],
    route: { from: "iran", to: "dubai", year: "2018" },
    view: "gulf",
  },
  {
    id: "san-antonio",
    period: "2020 – Today",
    title: "San Antonio, Texas",
    text: "I moved to the United States, studied Computer Science at UTSA, and started my career in software. Texas is home now.",
    places: ["san-antonio"],
    route: { from: "dubai", to: "san-antonio", year: "2020" },
    view: "world",
  },
];

// ---------------------------------------------------------------- 1.3 Today

export const today = {
  title: ["An engineer.", "A curious mind.", "A lifelong learner."],
  // TODO(borhan): this biography is a draft written from your notes. Read it and
  // change anything that doesn't sound like you.
  paragraphs: [
    "Growing up between countries meant starting over more than once: new places, new people, and new ways of seeing the same thing. It taught me to adapt quickly, to listen before assuming, and to stay curious about how other people think.",
    "That curiosity found a direction in computer science. I earned my B.S. in Computer Science at the University of Texas at San Antonio, with a concentration in Software Engineering.",
    "As an Observability Platform Engineering intern at Costco IT, I worked on synthetic monitoring, automated alerting, and cloud tooling across Azure and GCP: the systems that help a team see problems early.",
    "Outside of work, I keep building. Personal projects are where I try new tools, make mistakes cheaply, and learn by shipping.",
  ],
  facts: [
    {
      label: "Education",
      value: "B.S. Computer Science, Software Engineering concentration",
      detail: "University of Texas at San Antonio · Cum Laude · May 2026",
    },
    {
      label: "Experience",
      value: "Observability Platform Engineering Intern",
      detail: "Costco IT",
    },
    {
      label: "Focus",
      value: "Synthetic monitoring · Automated alerting · Azure · GCP · Software development",
    },
    {
      label: "Languages",
      value: "Persian (native) · English",
    },
  ],
};

// --------------------------------------------------------------- 1.4 Beyond

export const beyond = {
  title: ["A life beyond", "engineering."],
  intro:
    "Away from the keyboard, I'm usually at the gym, with friends, or planning a trip to a city I haven't seen yet.",
  interests: ["The gym", "Time with friends", "New cities"],
  /** Places I've visited (not lived). */
  visited: [
    { place: "London", country: "United Kingdom" },
    { place: "New York City", country: "United States" },
    { place: "Miami", country: "United States" },
    { place: "Minneapolis", country: "United States" },
    { place: "Buffalo", country: "United States" },
    { place: "Seattle", country: "United States" },
    // TODO(borhan): which cities in California and Canada? Shown as the region for now.
    { place: "California", country: "United States" },
    { place: "Canada", country: "" },
  ],
};

/**
 * Personal photos for the gallery in 1.4. The gallery stays hidden until at
 * least one photo is added. Put the image in /public/gallery/ and add, e.g.:
 *
 *   { src: "/gallery/seattle.jpg", alt: "The Seattle skyline at dusk",
 *     caption: "Seattle, 2024", shape: "wide", width: 1600, height: 1000 },
 *
 * TODO(borhan): add your own photos (travel, photography, everyday life).
 */
export const gallery: GalleryPhoto[] = [];

// ----------------------------------------------------------------- 1.5 Next

export const nextChapter = {
  title: ["The next chapter", "is still being written."],
  // TODO(borhan): confirm this sentence about what you're looking for.
  text: "I'm looking for my next role building reliable software and tools that save people time.",
};
