import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import { chapters, journey, places } from "@/content/about";
import Beyond from "./Beyond";
import Intro from "./Intro";
import Journey from "./Journey";
import NextChapter from "./NextChapter";
import Today from "./Today";
import { getJourneyMap } from "./worldMap";

// Projected at build time; only the finished SVG paths reach the browser.
const map = getJourneyMap(places, chapters);

/** Section 01 of the page: the About story, told in five parts. */
export default function About() {
  return (
    <div id="about">
      <Intro />

      <section id="journey" aria-labelledby="journey-title" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-6 pt-24 pb-16 md:px-12 lg:pt-36 lg:pb-24">
          <SectionLabel index="1.2">The journey</SectionLabel>
          <div className="mt-8 mb-12 grid items-end gap-x-12 gap-y-6 lg:mb-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h2
                id="journey-title"
                className="font-serif text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.025em]"
              >
                {journey.title.map((line, i) => (
                  <span key={line} className={`block ${i === 1 ? "text-ocean italic" : ""}`}>
                    {line}
                  </span>
                ))}
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={0.1}>
              <p className="max-w-[40ch] text-lg leading-relaxed text-muted">{journey.intro}</p>
            </Reveal>
          </div>
          <Journey map={map} chapters={chapters} />
        </div>
      </section>

      <Today />
      <Beyond />
      <NextChapter />
    </div>
  );
}
