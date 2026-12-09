import Image from "next/image";
import { Fragment } from "react";
import {
  education,
  homes,
  intro,
  journeyIntro,
  journeyTitle,
  languages,
  outsideWork,
  travels,
} from "@/content/about";
import JourneyMap from "./JourneyMap";
import { getJourneyMap } from "./worldMap";

const map = getJourneyMap(homes, travels);

/** Turns "I *build* things" into text with the starred words highlighted. */
function highlight(text: string) {
  return text.split("*").map((part, i) =>
    i % 2 === 1 ? (
      <span
        key={i}
        className="text-persian-blue underline decoration-orange decoration-[3px] underline-offset-[6px]"
      >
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

  return (
    <section id="about" className="mx-auto flex min-h-svh max-w-7xl flex-col px-6 md:px-12">
      {/* Header strip */}
      <div className="flex items-center justify-between border-b border-ink py-4 font-mono text-[11px] tracking-wider uppercase">
        <span className="font-semibold">Borhan Rahimi</span>
        <span className="hidden text-muted sm:inline">Software Engineer</span>
        <span className="text-muted">San Antonio, TX</span>
      </div>

      <div className="grid flex-1 items-center gap-12 py-8 lg:grid-cols-[5fr_7fr]">
        {/* Story */}
        <div>
          <div className="flex items-end gap-5">
            <div className="relative h-35 w-28 shrink-0">
              <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 bg-persian-blue" />
              <Image
                src="/Profile.png"
                alt="Portrait of Borhan Rahimi"
                fill
                sizes="112px"
                priority
                className="object-cover object-[50%_25%] grayscale transition duration-500 hover:grayscale-0"
              />
            </div>
            <p className="pb-1 font-mono text-[11px] tracking-wider uppercase">
              <span className="text-persian-red">01</span> / About
            </p>
          </div>

          <h1 className="mt-7 text-6xl font-bold tracking-tight md:text-7xl">{intro.greeting}</h1>
          <p className="mt-4 text-2xl leading-snug font-medium tracking-tight md:text-3xl">
            {highlight(intro.tagline)}
          </p>

          <p className="mt-6 leading-relaxed text-muted">{intro.summary}</p>
          <p className="mt-3 leading-relaxed text-muted">{intro.lookingFor}</p>

          <dl className="mt-7 border-t border-ink">
            {facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-line py-2.5">
                <dt className="pt-0.5 font-mono text-[11px] tracking-wider text-muted uppercase">{fact.label}</dt>
                <dd className="text-sm">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Journey */}
        <JourneyMap {...map} title={journeyTitle} description={journeyIntro} />
      </div>

      <a
        href="#next"
        className="self-start border-t border-ink py-4 font-mono text-[11px] tracking-wider text-muted uppercase hover:text-persian-blue"
      >
        ↓ <span className="text-persian-red">02</span> / Next
      </a>
    </section>
  );
}
