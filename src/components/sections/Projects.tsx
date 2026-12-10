import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects, type Project } from "@/content/work";
import { links } from "@/content/site";

/** The Code and Live demo links of a project; missing ones are left out. */
function ProjectLinks({ project }: { project: Project }) {
  const items = [
    { label: "Live demo", href: project.links.demo },
    { label: "Code", href: project.links.code },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));
  if (items.length === 0) return null;

  return (
    <ul className="flex gap-5 font-mono text-[11px] tracking-[0.12em] uppercase">
      {items.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-ink pb-0.5 transition-colors hover:border-accent hover:text-accent-ink"
          >
            {link.label} ↗<span className="sr-only"> for {project.name} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Section 03, on one screen: the featured project as a spread on the left, the others as an index on the right. */
export default function Projects() {
  const { featured } = projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="screen border-t border-ink bg-paper">
      <div className="mx-auto w-full max-w-7xl px-6 py-12 md:px-12 lg:py-[min(2rem,2.5vh)]">
        <SectionHeader
          index="03"
          label="Projects"
          titleId="projects-title"
          title={projects.title}
          intro={projects.intro}
          accent="text-ocean"
        />

        <div className="mt-10 grid border-t border-ink lg:mt-[min(2.5rem,4vh)] lg:grid-cols-12">
          {/* Featured */}
          <Reveal className="flex flex-col border-line py-8 max-lg:border-b lg:col-span-7 lg:border-r lg:py-[min(2rem,3.5vh)] lg:pr-10">
            <p className="font-mono text-[10.5px] tracking-[0.12em] uppercase">
              <span className="text-accent-ink">3.1</span>
              <span className="text-muted"> / Featured · {featured.kind}</span>
            </p>
            <h3 className="mt-4 font-serif text-[clamp(3rem,min(6vw,8vh),5.5rem)] leading-[0.9] tracking-tight">
              {featured.name}
            </h3>
            <p className="mt-4 max-w-[48ch] text-lg leading-snug tracking-tight">{featured.summary}</p>
            <ul className="mt-4 space-y-2 text-[15px] text-muted">
              {featured.highlights.map((highlight) => (
                <li key={highlight} className="grid grid-cols-[1.25rem_1fr] leading-relaxed">
                  <span aria-hidden="true" className="mt-[0.7em] h-px w-2.5 bg-ocean" />
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
              <p className="font-mono text-[10.5px] tracking-[0.08em] text-muted uppercase">
                <span className="sr-only">Built with: </span>
                {featured.stack.join(" · ")}
              </p>
              <ProjectLinks project={featured} />
            </div>
          </Reveal>

          {/* The rest */}
          <ol className="lg:col-span-5 lg:pl-10">
            {projects.items.map((project, i) => (
              <Reveal as="li" key={project.id} delay={(i + 1) * 0.06} className="border-line py-5 not-last:border-b lg:py-[min(1.25rem,2.2vh)]">
                <p className="flex flex-wrap justify-between gap-x-4 font-mono text-[10.5px] tracking-[0.12em] uppercase">
                  <span>
                    <span className="text-accent-ink">3.{i + 2}</span>
                    <span className="text-muted"> / {project.kind}</span>
                  </span>
                  {project.team && <span className="text-ocean">{project.team}</span>}
                </p>
                <h3 className="mt-1.5 font-serif text-[1.75rem] leading-tight tracking-tight">{project.name}</h3>
                <p className="mt-1 text-sm leading-snug text-muted">{project.summary}</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[10.5px] tracking-[0.08em] text-muted uppercase">
                    <span className="sr-only">Built with: </span>
                    {project.stack.join(" · ")}
                  </p>
                  <ProjectLinks project={project} />
                </div>
              </Reveal>
            ))}
            <li className="border-t border-line pt-4 text-sm text-muted">
              More on{" "}
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-line text-ink transition-colors hover:border-accent hover:text-accent-ink"
              >
                GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
