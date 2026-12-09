import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import { nextChapter } from "@/content/about";
import { links } from "@/content/site";

/** 1.5: the closing statement, and quiet links to everything else. */
export default function NextChapter() {
  const items = [
    { label: "Projects", href: "#projects" },
    { label: "Résumé", href: links.resume, external: true },
    { label: "GitHub", href: links.github, external: true },
    { label: "LinkedIn", href: links.linkedin, external: true },
    { label: "Contact", href: "#contact" },
  ].filter((item) => item.href);

  return (
    <section aria-labelledby="next-title" className="border-t border-ink">
      <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-14 px-6 py-24 md:px-12 lg:grid-cols-12 lg:py-36">
        <div className="lg:col-span-7">
          <SectionLabel index="1.5">The next chapter</SectionLabel>
          <Reveal>
            <h2
              id="next-title"
              className="mt-8 font-serif text-[clamp(3rem,7.5vw,7rem)] leading-[0.92] tracking-[-0.025em]"
            >
              {nextChapter.title.map((line, i) => (
                <span key={line} className={`block ${i === nextChapter.title.length - 1 ? "text-forest italic" : ""}`}>
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-muted">{nextChapter.text}</p>
          </Reveal>
        </div>

        <nav aria-label="Where to next" className="self-end lg:col-span-5">
          <ul className="border-t border-ink">
            {items.map((item, i) => (
              <li key={item.label} className="border-b border-line">
                <a
                  href={item.href}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline py-4 transition-colors hover:text-accent-ink"
                >
                  <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-accent-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg tracking-tight md:text-xl">
                    {item.label}
                    {item.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm transition-transform duration-500 ease-editorial group-hover:translate-x-1 motion-reduce:transition-none"
                  >
                    {item.external ? "↗" : "→"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
