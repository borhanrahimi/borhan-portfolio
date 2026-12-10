// The countries that shaped me, for the About section's cultural journey (ADR 0011).
// One place to edit names, descriptions, and colors.
//
// The colors are creative cultural choices, not official national colors.
// Each country has three shades, so it stays readable in both themes:
// - art:     the brand color, used in the illustrations on a light background
// - inkLight: for text on white (WCAG AA, at least 4.5:1)
// - dark:    for text and illustrations on the dark background (at least 4.5:1)

export type CountryId = "kuwait" | "iran" | "uae" | "china" | "us";

export type Country = {
  id: CountryId;
  name: string;
  /** Name in the selector on phones, where space is tight. */
  shortName: string;
  /** What the country is in my story, under its name in the selector. */
  role: string;
  /** Label at the top of the color panel, for example "Persian heritage". */
  theme: string;
  /** Caption under the color panel. */
  caption: string;
  /** Short code shown in the selector and the artwork frame. */
  code: string;
  /** Name of the color, shown as a caption. */
  colorName: string;
  art: string;
  inkLight: string;
  dark: string;
  /** When I lived there (not shown in the V2 layout; kept for later). */
  years: string;
  /** What the illustration draws, for its text alternative. */
  artwork: string;
  /** A longer line about the country (not shown in the V2 layout; kept for later). */
  description: string;
};

export const countries: Country[] = [
  {
    id: "kuwait",
    name: "Kuwait",
    shortName: "Kuwait",
    role: "Birthplace",
    theme: "Desert beginnings", // TODO(borhan): confirm
    caption: "Where my story began", // TODO(borhan): confirm
    code: "KW",
    colorName: "Desert Gold",
    art: "#C2A477",
    inkLight: "#8A6A35", // #C2A477 is 2.4:1 on white, too light for text
    dark: "#C2A477",
    artwork: "Desert dunes under a low sun, with the spheres of Kuwait's towers rising above them.",
    years: "Born here",
    description: "Where my story began. My first years moved between Kuwait, Dubai, and Iran.",
  },
  {
    id: "iran",
    name: "Iran",
    shortName: "Iran",
    role: "Heritage",
    theme: "Persian heritage", // TODO(borhan): confirm
    caption: "My Persian roots", // TODO(borhan): confirm
    code: "IR",
    colorName: "Persian Blue",
    art: "#1C39BB",
    inkLight: "#1C39BB",
    dark: "#8EA2F2",
    artwork: "A pointed Persian arch filled with an eight-point star tile pattern.",
    years: "2008 – 2018",
    description: "Ten years that rooted me in Persian culture, language, and heritage.",
  },
  {
    id: "uae",
    name: "UAE",
    shortName: "UAE",
    role: "Childhood",
    theme: "Gulf crossroads", // TODO(borhan): confirm
    caption: "Dubai, twice", // TODO(borhan): confirm
    code: "AE",
    colorName: "Emerald Green",
    art: "#007A3D",
    inkLight: "#007A3D",
    dark: "#2FB872",
    artwork: "The Dubai skyline as a row of towers, led by one tall stepped spire.",
    years: "2007 · 2018 – 2020",
    description: "Dubai twice: as a kid in 2007, and again before my move to the US.",
  },
  {
    id: "china",
    name: "China",
    shortName: "China",
    role: "Childhood",
    theme: "A new language", // TODO(borhan): confirm
    caption: "My first lesson in adapting", // TODO(borhan): confirm
    code: "CN",
    colorName: "Chinese Red",
    art: "#DE2910",
    inkLight: "#C8240E",
    dark: "#FF6B57",
    artwork: "A pagoda with curved, layered roofs in front of a round moon gate and a lattice pattern.",
    years: "Around age 5",
    description: "A new country, a new language, and my first lesson in adapting fast.",
  },
  {
    id: "us",
    name: "United States",
    shortName: "USA",
    role: "Education & career",
    theme: "Building software", // TODO(borhan): confirm
    caption: "Where I build today", // TODO(borhan): confirm
    code: "US",
    colorName: "American Navy",
    art: "#002868",
    inkLight: "#002868",
    dark: "#8FA9E0", // #002868 is 1.4:1 on the dark background
    artwork: "A modern facade grid with the slender tower of San Antonio's skyline in front.",
    years: "2020 – today",
    description: "Where I earned my computer science degree and started building software for real users.",
  },
];

/** Iran is selected first: my Persian heritage. */
export const DEFAULT_COUNTRY: CountryId = "iran";

/** The CSS variables that color an element for one country (see .country-scope in globals.css). */
export const countryVars = (country: Country) =>
  ({
    "--c-art": country.art,
    "--c-ink-light": country.inkLight,
    "--c-dark": country.dark,
  }) as React.CSSProperties;
