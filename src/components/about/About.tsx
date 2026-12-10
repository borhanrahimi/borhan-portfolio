"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { aboutHero } from "@/content/about";
import {
  countries,
  countryVars,
  DEFAULT_COUNTRY,
  type CountryId,
} from "@/content/countries";
import { links } from "@/content/site";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  ResumeIcon,
} from "@/components/ui/icons";
import Artwork from "./culture/Artwork";
import CountrySelector from "./culture/CountrySelector";
import Passport from "./culture/Passport";

const PANEL_ID = "culture-panel";
const pad = (n: number) => String(n).padStart(2, "0");
/** Staggered entrance, using the .fade-up keyframes in globals.css (off for reduced motion). */
const enter = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * Inside the color panel the illustrations are drawn in white line work: their
 * theme colors (see Artwork.tsx) are pointed at white, on the country color.
 */
const panelArt = {
  "--country-art": "#ffffff",
  "--ink": "#ffffff",
  "--bg": "var(--c-ink-light)",
} as React.CSSProperties;

/** A faint diamond lattice behind the illustration. */
const lattice: React.CSSProperties = {
  backgroundImage:
    "repeating-linear-gradient(45deg, rgb(255 255 255 / 0.07) 0 1px, transparent 1px 30px), repeating-linear-gradient(-45deg, rgb(255 255 255 / 0.07) 0 1px, transparent 1px 30px)",
};

/** The ways to reach me, as buttons right under the pitch. Email is the main one. */
const contacts = [
  {
    label: "Email me",
    href: `mailto:${links.email}`,
    Icon: MailIcon,
    external: false,
    primary: true,
  },
  {
    label: "Résumé",
    href: links.resume,
    Icon: ResumeIcon,
    external: true,
    primary: false,
  },
  {
    label: "GitHub",
    href: links.github,
    Icon: GitHubIcon,
    external: true,
    primary: false,
  },
  {
    label: "LinkedIn",
    href: links.linkedin,
    Icon: LinkedInIcon,
    external: true,
    primary: false,
  },
];

/**
 * Section 01, one screen (ADR 0013, building on ADR 0012). What a recruiter needs
 * comes first: availability and focus, the name, a short pitch, ways to reach me,
 * and proof in numbers. On the right, my portrait with the selected country as a
 * color card over it; the countries run along the bottom. Selecting a country
 * recolors the section and redraws the card.
 */
export default function About() {
  const [selected, setSelected] = useState<CountryId>(DEFAULT_COUNTRY);
  // The passport Easter egg (ADR 0017): every country opened earns a stamp.
  const [visited, setVisited] = useState<CountryId[]>([DEFAULT_COUNTRY]);
  const [passportOpen, setPassportOpen] = useState(false);
  const complete = visited.length === countries.length;

  const select = (id: CountryId) => {
    setSelected(id);
    if (visited.includes(id)) return;
    const next = [...visited, id];
    setVisited(next);
    // The last stamp opens the passport, once the new country has had a moment on screen.
    if (next.length === countries.length)
      setTimeout(() => setPassportOpen(true), 900);
  };
  const reduceMotion = useReducedMotion();
  const index = countries.findIndex((country) => country.id === selected);
  const country = countries[index];
  const { portrait } = aboutHero;
  const swap = reduceMotion
    ? { duration: 0.2 }
    : { duration: 0.7, ease: [0.2, 0.7, 0.1, 1] as const };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-labelledby="about-title"
        // Every "country" color inside follows the selected country.
        className="screen country-scope"
        style={countryVars(country)}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 md:px-12">
          {/* Availability, focus, and location: the first things a recruiter looks for. */}
          <div
            className="fade-up flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-6 lg:pt-[min(1.75rem,3vh)]"
            style={enter(0)}
          >
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-2 border border-line px-2.5 py-1 text-[13px] font-medium tracking-tight">
                <span aria-hidden="true" className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {aboutHero.availability}
              </span>
              <span className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
                {aboutHero.focus}
              </span>
            </p>
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase max-sm:hidden">
              {aboutHero.location}
              <span aria-hidden="true" className="text-stone">
                {" "}
                /{" "}
              </span>
              <span className="sr-only">, speaks </span>
              {aboutHero.languages}
            </p>
          </div>

          <div className="grid flex-1 items-center gap-x-12 gap-y-10 py-8 lg:grid-cols-12 lg:py-[min(1.75rem,3vh)]">
            {/* Pitch, contact, proof */}
            <div className="lg:col-span-7">
              <h1
                id="about-title"
                className="text-[clamp(3.25rem,min(7vw,10.5vh),7rem)] leading-[0.92] font-semibold tracking-[-0.05em]"
              >
                {aboutHero.name.map((line, i) => (
                  <span
                    key={line}
                    className="block overflow-hidden pb-[0.06em]"
                  >
                    <span
                      className={`rise ${i === 1 ? "text-country transition-colors duration-700" : ""}`}
                      style={enter(i + 1)}
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </h1>

              <p
                className="fade-up mt-[min(1.5rem,2.6vh)] text-[clamp(1.3rem,min(2vw,3.3vh),1.85rem)] leading-[1.15] font-semibold tracking-[-0.03em]"
                style={enter(3)}
              >
                {aboutHero.tagline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>

              <p
                className="fade-up mt-3 max-w-[56ch] text-base leading-relaxed text-muted lg:text-[17px]"
                style={enter(4)}
              >
                {aboutHero.description}
              </p>

              {/* Ways to reach me, with their icons, right under the pitch. */}
              <ul
                aria-label="Contact and profiles"
                className="fade-up mt-[min(1.75rem,3vh)] grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
                style={enter(5)}
              >
                {contacts.map(({ label, href, Icon, external, primary }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={`group flex items-center justify-center gap-2.5 px-4 py-3 text-[15px] font-medium tracking-tight transition-colors duration-300 ${
                        primary
                          ? "bg-ink text-bg hover:bg-country"
                          : "border border-line hover:border-country hover:text-country"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-px" />
                      {label}
                      {external && (
                        <span className="sr-only"> (opens in a new tab)</span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Proof, in numbers */}
              <dl
                className="fade-up mt-[min(2rem,3.5vh)] grid gap-y-3 border-t border-line pt-4 sm:grid-cols-3 sm:gap-x-5"
                style={enter(6)}
              >
                {aboutHero.proof.map((item) => (
                  <div
                    key={item.value}
                    className="flex flex-row-reverse items-baseline justify-end gap-4 sm:flex-col-reverse sm:items-start sm:gap-0"
                  >
                    <dt className="text-xs sm:mt-1 leading-snug text-muted sm:text-[13px]">
                      {item.href ? (
                        // A proof you can check: the label links to the source.
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                        >
                          {item.label} ↗
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        item.label
                      )}
                    </dt>
                    <dd className="flex w-32 shrink-0 items-center gap-2 text-[clamp(1.25rem,min(2.1vw,3.4vh),1.85rem)] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap sm:w-auto">
                      {item.value}
                      {item.logo && (
                        <Image
                          src={item.logo.src}
                          alt={item.logo.alt}
                          width={item.logo.width}
                          height={item.logo.height}
                          unoptimized
                          className="h-[0.7em] w-auto"
                        />
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div
              id={PANEL_ID}
              role="tabpanel"
              aria-labelledby={`country-tab-${country.id}`}
              className="fade-up lg:col-span-5"
              style={enter(2)}
            >
              {/* Portrait first; the selected country as a color card over its corner. */}
              <figure className="mx-auto w-full max-w-[22rem] lg:mr-0 lg:max-w-[min(100%,54vh)]">
                <div className="relative pr-[16%] pb-[5%]">
                  <div className="relative aspect-[5/6] overflow-hidden bg-paper">
                    {portrait.src ? (
                      <Image
                        src={portrait.src}
                        alt={portrait.alt}
                        fill
                        priority
                        sizes="(min-width: 1024px) 26rem, 80vw"
                        className="object-cover object-[50%_20%]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col justify-center px-[8%]">
                        <span className="text-xl font-medium tracking-tight text-muted">
                          Your photo here
                        </span>
                        <span className="mt-1 text-xs text-muted">
                          Replace with your own image
                        </span>
                        <span className="absolute top-[5%] left-[6%] font-mono text-[9px] tracking-[0.16em] uppercase">
                          Portrait
                        </span>
                        <span className="absolute bottom-[5%] left-[6%] font-mono text-[9px] tracking-[0.16em] uppercase">
                          Borhan Rahimi
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Fixed shape, so changing country never moves the layout. */}
                  <div
                    className="absolute right-0 bottom-0 aspect-square w-[46%] overflow-hidden text-white shadow-[0_18px_40px_-20px_rgb(0_0_0/0.45)] transition-colors duration-700"
                    style={{
                      backgroundColor: "var(--c-ink-light)",
                      ...lattice,
                    }}
                  >
                    <AnimatePresence initial={false}>
                      <motion.div
                        key={country.id}
                        className="absolute top-[16%] right-[4%] bottom-0 left-[36%]"
                        style={panelArt}
                        // Same values on server and client (no hydration mismatch); with reduced
                        // motion the wipe is instant and only the short crossfade remains.
                        initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
                        animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
                        exit={{ opacity: 0 }}
                        transition={
                          reduceMotion
                            ? { duration: 0.2, clipPath: { duration: 0 } }
                            : { duration: 0.9, ease: [0.2, 0.7, 0.1, 1] }
                        }
                      >
                        <Artwork country={country.id} label={country.artwork} />
                      </motion.div>
                    </AnimatePresence>

                    <p className="absolute top-[7%] left-[8%] font-mono text-[8.5px] font-medium tracking-[0.14em] uppercase">
                      {pad(index + 1)} / {country.theme}
                    </p>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={country.id}
                        aria-hidden="true"
                        className="absolute bottom-[7%] left-[8%] text-[clamp(1.5rem,min(2.4vw,4vh),2.25rem)] leading-none font-semibold tracking-[-0.04em]"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={swap}
                      >
                        {country.shortName}.
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <figcaption className="mt-3 flex justify-between gap-4 text-xs text-muted">
                  <span>{portrait.caption}</span>
                  {/* The passport's progress: a quiet hint, then a way back into it. */}
                  {complete ? (
                    <button
                      type="button"
                      onClick={() => setPassportOpen(true)}
                      className="shrink-0 font-mono text-[10px] tracking-[0.12em] text-country uppercase underline decoration-current/40 underline-offset-4 transition-colors hover:decoration-current"
                    >
                      Open passport ↗
                    </button>
                  ) : (
                    <span
                      className="shrink-0 font-mono text-[10px] tracking-[0.12em] uppercase"
                      aria-live="polite"
                    >
                      Passport {visited.length}/{countries.length}
                    </span>
                  )}
                </figcaption>
              </figure>
            </div>
          </div>

          <div
            className="fade-up pb-4 lg:pb-[min(1rem,1.8vh)]"
            style={enter(7)}
          >
            <CountrySelector
              selected={selected}
              onSelect={select}
              visited={visited}
              panelId={PANEL_ID}
            />
          </div>
        </div>
      </section>
      <Passport open={passportOpen} onClose={() => setPassportOpen(false)} />
    </MotionConfig>
  );
}
