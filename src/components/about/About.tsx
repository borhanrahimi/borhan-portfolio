"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { aboutStory } from "@/content/about";
import {
  countries,
  countryVars,
  DEFAULT_COUNTRY,
  type CountryId,
} from "@/content/countries";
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

/**
 * The About section, right under the Home hero (ADR 0023): my story as an
 * editorial piece, not a résumé, on one screen: the story, the selected country
 * in detail, education, languages, location, and interests; my portrait with the
 * country as a color card; and the five countries along the bottom. Selecting a
 * country recolors the page and redraws the card; opening all five fills the
 * passport (ADR 0017). Second part: education, languages, where I'm based, and
 * what I like to build.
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

  // The site's accent follows the selected country (themes.css), so the
  // buttons, the name on Home, and the nav marks take on its color.
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--site-accent-light", country.inkLight);
    root.setProperty("--site-accent-dark", country.dark);
  }, [country]);
  const { facts, portrait } = aboutStory;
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
          <div
            className="fade-up flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-6 lg:pt-[min(1.75rem,3vh)]"
            style={enter(0)}
          >
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
              <span className="text-ink">01</span> / {aboutStory.label}
            </p>
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase max-sm:hidden">
              {aboutStory.route}
            </p>
          </div>

          <div className="grid flex-1 items-center gap-x-12 gap-y-10 py-8 lg:grid-cols-12 lg:py-[min(1.25rem,2.2vh)]">
            <div className="lg:col-span-7">
              <h2
                id="about-title"
                className="text-[clamp(2.75rem,min(5.2vw,8vh),5.25rem)] leading-[0.92] font-semibold tracking-[-0.05em]"
              >
                {aboutStory.title.map((line, i) => (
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
              </h2>

              <p
                className="fade-up mt-[min(1.25rem,2.2vh)] max-w-[60ch] text-[15px] leading-relaxed text-muted lg:text-base"
                style={enter(3)}
              >
                {aboutStory.intro}
              </p>

              {/* The selected country, in detail */}
              <div
                className="fade-up mt-[min(1.5rem,2.6vh)] border-t border-line pt-[min(1rem,1.8vh)]"
                style={enter(4)}
                aria-live="polite"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={country.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={swap}
                  >
                    <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
                      {pad(index + 1)} / {country.theme} · {country.years}
                    </p>
                    <p className="mt-1.5 text-[clamp(1.4rem,min(2.2vw,3.8vh),2rem)] leading-none font-semibold tracking-[-0.035em] text-country">
                      {country.name}
                      <span className="text-muted"> · {country.role}</span>
                    </p>
                    <p className="mt-1.5 max-w-[56ch] text-[15px] leading-snug">
                      {country.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* The facts behind the story, in one compact row */}
              <dl
                className="fade-up mt-[min(1.5rem,2.6vh)] grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-[min(1rem,1.8vh)] sm:grid-cols-4"
                style={enter(5)}
              >
                {[
                  facts.education,
                  facts.languages,
                  facts.based,
                  facts.interests,
                ].map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-[13px] leading-snug font-medium tracking-tight">
                      {fact.lines.join(" · ")}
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
              <figure className="mx-auto w-full max-w-[22rem] lg:mr-0 lg:max-w-[min(100%,50vh)]">
                <div className="relative pr-[16%] pb-[5%]">
                  <div className="relative aspect-[5/6] overflow-hidden bg-paper">
                    <Image
                      src={portrait.src}
                      alt={portrait.alt}
                      fill
                      sizes="(min-width: 1024px) 26rem, 80vw"
                      className="object-cover object-[50%_20%]"
                    />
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
