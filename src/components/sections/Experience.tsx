import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { experience } from "@/content/work";

/** Section 02, on one screen: the roles side by side, then the toolkit in one row. */
export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="screen border-t border-ink">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 md:px-12 lg:py-8">
        <SectionHeader
          index="02"
          label="Experience"
          titleId="experience-title"
          title={experience.title}
          intro={experience.intro}
          accent="text-forest"
        />

        <ol className="mt-10 grid border-t border-ink md:grid-cols-2 lg:mt-[min(3rem,5vh)]">
          {experience.roles.map((role, i) => {
            const [headline, ...rest] = role.highlights;
            return (
              <Reveal
                as="li"
                key={role.id}
                delay={i * 0.08}
                className="flex flex-col border-line py-8 not-last:border-b md:px-10 md:not-last:border-r md:not-last:border-b-0 md:first:pl-0 md:last:pr-0"
              >
                <p className="flex flex-wrap items-center gap-x-2 font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">
                  <span className="text-accent-ink">2.{i + 1}</span>
                  <span aria-hidden="true">·</span>
                  {role.current && (
                    <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse bg-accent motion-reduce:animate-none" />
                  )}
                  <span className="text-ink">{role.period}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-ocean">{role.location}</span>
                </p>
                <h3 className="mt-4 font-serif text-4xl leading-none tracking-tight md:text-5xl">{role.company}</h3>
                <p className="mt-3 text-lg tracking-tight">{role.title}</p>
                {role.context && <p className="text-sm text-muted">{role.context}</p>}

                {/* The headline result, set apart from the rest. */}
                <p className="mt-5 border-l-2 border-accent pl-4 text-[17px] leading-snug">{headline}</p>
                <ul className="mt-4 space-y-2 text-[15px] text-muted">
                  {rest.map((highlight) => (
                    <li key={highlight} className="grid grid-cols-[1.25rem_1fr] leading-relaxed">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-2.5 bg-stone" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <p className="mt-auto pt-5 font-mono text-[10.5px] tracking-[0.08em] text-muted uppercase">
                  <span className="sr-only">Tools: </span>
                  {role.stack.join(" · ")}
                </p>
              </Reveal>
            );
          })}
        </ol>

        {/* The toolkit, grouped, so skills read as a set rather than a cloud of tags. */}
        <dl className="grid gap-x-8 border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {experience.skills.map((group) => (
            <div key={group.label} className="border-b border-line py-4 lg:border-b-0">
              <dt className="font-mono text-[10.5px] tracking-[0.12em] text-accent-ink uppercase">{group.label}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed">{group.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
