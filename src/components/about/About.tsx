import Image from "next/image";
import { Fragment } from "react";
import SplitFlap from "@/components/SplitFlap";
import {
  boardingPass,
  education,
  homes,
  intro,
  journeyIntro,
  journeyTitle,
  languages,
  outsideWork,
  travels,
} from "@/content/about";
import { links } from "@/content/site";
import JourneyMap from "./JourneyMap";
import { getJourneyMap } from "./worldMap";

const map = getJourneyMap(homes, travels);

/** Turns "I *build* things" into text with the starred words in Persian blue. */
function highlight(text: string) {
  return text.split("*").map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-persian-blue">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export default function About() {
  const facts = [
    {
      label: "Education",
      value: `${education.degree} (${education.concentration}), UTSA · ${education.honors} · ${education.graduated}`,
    },
    { label: "Experience", value: "Costco IT · Observability Platform Engineering Intern" },
    { label: "Languages", value: languages.join(" · ") },
    { label: "Off the clock", value: outsideWork.join(" · ") },
  ];

  const profiles = [
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
  ].filter((profile) => profile.href);

  return (
    <section id="about" className="mx-auto grid max-w-7xl gap-12 px-6 pt-12 pb-20 md:px-12 lg:grid-cols-[5fr_7fr] lg:pt-16">
      {/* Story */}
      <div>
        <p className="font-mono text-[11px] tracking-wider uppercase">
          <span className="text-persian-blue">01</span> — About
        </p>

        <div className="mt-6 flex items-end gap-5">
          <Image
            src="/Profile.png"
            alt="Portrait of Borhan Rahimi"
            width={112}
            height={140}
            priority
            className="h-35 w-28 object-cover object-[50%_25%]"
          />
          <div className="pb-1">
            <p className="flex items-center gap-2 font-mono text-[11px] tracking-wider uppercase">
              <span aria-hidden="true" className="h-2 w-2 animate-pulse bg-orange" />
              {intro.status}
            </p>
            <p className="mt-1 text-sm text-muted">San Antonio, Texas</p>
          </div>
        </div>

        <h1 className="mt-8 text-6xl font-bold tracking-tight md:text-7xl">
          <SplitFlap text={intro.greeting} />
        </h1>
        <p className="mt-4 text-2xl leading-snug font-medium tracking-tight md:text-3xl">
          {highlight(intro.tagline)}
        </p>

        <p className="mt-6 leading-relaxed text-muted">{intro.summary}</p>
        <p className="mt-3 leading-relaxed text-muted">{intro.lookingFor}</p>

        <dl className="mt-8 border-t border-ink">
          {facts.map((fact) => (
            <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-line py-2.5">
              <dt className="pt-0.5 font-mono text-[11px] tracking-wider text-muted uppercase">{fact.label}</dt>
              <dd className="text-sm">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3 font-mono text-[11px] tracking-wider uppercase">
          <a href="#contact" className="bg-persian-blue px-5 py-3 text-bg transition-colors hover:bg-ink">
            Get in touch →
          </a>
          {profiles.map((profile) => (
            <a
              key={profile.label}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-ink px-5 py-3 transition-colors hover:bg-ink hover:text-bg"
            >
              {profile.label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Journey */}
      <div className="lg:pt-10">
        <JourneyMap {...map} title={journeyTitle} description={journeyIntro} pass={boardingPass} />
      </div>
    </section>
  );
}
