import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import { intro } from "@/content/about";
import { formatCoordinates } from "./format";

/** 1.1: the asymmetric opening, with the headline on the left and the portrait set lower on the right. */
export default function Intro() {
  const facts = [
    { label: "Born", value: "Kuwait" },
    { label: "Roots", value: "Iran", identity: true },
    { label: "Home", value: intro.home },
    { label: "Status", value: intro.status, live: true },
  ];

  return (
    <section aria-labelledby="intro-title" className="mx-auto max-w-7xl px-6 pt-10 pb-20 md:px-12 md:pt-16 lg:pb-28">
      <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SectionLabel index="1.1">
            About · {intro.name}, {intro.role}
          </SectionLabel>

          <h1
            id="intro-title"
            className="mt-8 font-serif text-[clamp(2.75rem,7vw,6.75rem)] leading-[0.9] tracking-[-0.025em] md:mt-12"
          >
            {intro.headline.map((line, i) => (
              // Each line rises out of its own mask.
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span
                  className={`rise ${i === 1 ? "text-forest" : ""} ${i === 2 ? "italic" : ""}`}
                  style={{ "--i": i } as React.CSSProperties}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="fade-up mt-10 max-w-[32ch] text-xl leading-snug tracking-tight md:mt-14 md:text-2xl"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            {intro.summary}
          </p>
        </div>

        <figure className="fade-up w-3/4 justify-self-end sm:w-1/2 lg:col-span-4 lg:w-full lg:pt-40" style={{ "--i": 2 } as React.CSSProperties}>
          <div className="uncover relative aspect-[4/5] overflow-hidden bg-paper">
            <Image
              src="/Profile.png"
              alt="Portrait of Borhan Rahimi"
              fill
              priority
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 75vw"
              className="object-cover object-[50%_22%]"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-x-4 font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">
            <span>Fig. 01 — {intro.home.split(",")[0]}</span>
            <span className="text-ocean">{formatCoordinates(intro.homeCoordinates)}</span>
          </figcaption>
        </figure>
      </div>

      <dl className="fade-up mt-16 grid grid-cols-2 border-t border-ink md:mt-24 md:grid-cols-4" style={{ "--i": 4 } as React.CSSProperties}>
        {facts.map((fact) => (
          <div key={fact.label} className="border-b border-line py-4 pr-4 md:border-b-0">
            <dt className="font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">{fact.label}</dt>
            <dd className={`mt-1.5 flex items-center gap-2 text-[15px] ${fact.identity ? "text-forest" : ""}`}>
              {fact.live && <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse bg-accent motion-reduce:animate-none" />}
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
