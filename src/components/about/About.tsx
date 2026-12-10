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
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";
import Artwork from "./culture/Artwork";
import CountrySelector from "./culture/CountrySelector";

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

/** Contact opens an email, since the Contact screen is still empty. */
const footerLinks = [
  { label: "GitHub", href: links.github, external: true, Icon: GitHubIcon },
  {
    label: "LinkedIn",
    href: links.linkedin,
    external: true,
    Icon: LinkedInIcon,
  },
  {
    label: "Contact",
    href: `mailto:${links.email}`,
    external: false,
    Icon: MailIcon,
  },
];

/**
 * Section 01, one screen (V3 portrait-first, ADR 0012): the name and story on the
 * left, my portrait on the right with the selected country as a color card over it, the countries along
 * the bottom, and a strip with credentials and links. Selecting a country
 * recolors the section and redraws the panel.
 */
export default function About() {
  const [selected, setSelected] = useState<CountryId>(DEFAULT_COUNTRY);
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
          {/* Section label and location */}
          <p
            className="fade-up flex justify-between gap-4 pt-6 font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase lg:pt-[min(2rem,3.5vh)]"
            style={enter(0)}
          >
            <span>
              <span className="text-country transition-colors duration-700">
                01
              </span>{" "}
              / {aboutHero.label}
            </span>
            <span className="max-sm:hidden">{aboutHero.location}</span>
          </p>

          <div className="grid flex-1 items-center gap-x-12 gap-y-10 py-8 lg:grid-cols-12 lg:py-[min(2rem,3.5vh)]">
            {/* Story */}
            <div className="lg:col-span-7">
              <h1
                id="about-title"
                className="text-[clamp(3.5rem,min(8vw,12.5vh),8rem)] leading-[0.92] font-semibold tracking-[-0.05em]"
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
                className="fade-up mt-[min(2rem,3.5vh)] text-[clamp(1.4rem,min(2.2vw,3.6vh),2rem)] leading-[1.15] font-semibold tracking-[-0.03em]"
                style={enter(3)}
              >
                {aboutHero.tagline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>

              <p
                className="fade-up mt-4 max-w-[52ch] text-[17px] leading-relaxed text-muted"
                style={enter(4)}
              >
                {aboutHero.description}
              </p>

              <ul
                className="fade-up mt-[min(2rem,3.5vh)] flex flex-wrap items-center gap-x-7 gap-y-3"
                style={enter(5)}
              >
                {aboutHero.actions.map((action, i) => (
                  <li key={action.href}>
                    <a
                      href={action.href}
                      className={
                        i === 0
                          ? "group inline-flex items-center gap-3 bg-ink px-5 py-3 text-[15px] font-medium tracking-tight text-bg transition-colors duration-300 hover:bg-country"
                          : "group inline-flex items-center gap-2 py-3 text-[15px] font-medium tracking-tight transition-colors duration-300 hover:text-country"
                      }
                    >
                      {action.label}
                      <span
                        aria-hidden="true"
                        className={`transition-transform duration-500 ease-editorial motion-reduce:transition-none ${
                          i === 0
                            ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            : "group-hover:translate-x-1"
                        }`}
                      >
                        {i === 0 ? "↗" : "→"}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Portrait and country card */}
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
                  <span
                    className="shrink-0 font-mono text-[10px] tracking-[0.12em] uppercase"
                    aria-live="polite"
                  >
                    <span className="sr-only">{country.name}, </span>Chapter{" "}
                    {pad(index + 1)}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="fade-up" style={enter(6)}>
            <CountrySelector
              selected={selected}
              onSelect={setSelected}
              panelId={PANEL_ID}
            />
          </div>

          {/* Credentials and links */}
          <div
            className="fade-up flex flex-col gap-4 border-t border-line py-5 font-mono text-[10.5px] tracking-[0.14em] uppercase sm:flex-row sm:items-center sm:justify-between lg:py-[min(1.25rem,2.2vh)]"
            style={enter(7)}
          >
            <p className="text-muted">{aboutHero.credentials.join(" / ")}</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map(({ label, href, external, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group inline-flex items-center gap-2 py-1 transition-colors hover:text-country"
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
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
