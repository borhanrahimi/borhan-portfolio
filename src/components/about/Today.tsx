import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import { today } from "@/content/about";

/** 1.3: who I am now. A sticky title on the left, the biography and key facts on the right. */
export default function Today() {
  const [lead, ...rest] = today.paragraphs;

  return (
    <section aria-labelledby="today-title" className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-12 px-6 py-24 md:px-12 lg:grid-cols-12 lg:py-36">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:col-span-6 lg:self-start">
          <SectionLabel index="1.3">Who I am today</SectionLabel>
          <Reveal>
            <h2
              id="today-title"
              className="mt-8 font-serif text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.95] tracking-[-0.02em]"
            >
              {today.title.map((line, i) => (
                <span key={line} className={`block ${i === 1 ? "text-forest" : ""} ${i === 2 ? "italic" : ""}`}>
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:pt-16">
          <Reveal>
            <p className="text-xl leading-snug tracking-tight md:text-2xl">{lead}</p>
          </Reveal>
          {rest.map((paragraph, i) => (
            <Reveal key={i} delay={0.05 * (i + 1)}>
              <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted md:text-[17px]">{paragraph}</p>
            </Reveal>
          ))}

          <Reveal>
            <dl className="mt-14 border-t border-ink">
              {today.facts.map((fact) => (
                <div key={fact.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt className="pt-0.5 font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">{fact.label}</dt>
                  <dd>
                    <span className="block text-[15px]">{fact.value}</span>
                    {fact.detail && <span className="mt-0.5 block text-sm text-muted">{fact.detail}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
