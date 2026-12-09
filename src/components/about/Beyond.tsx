import SectionLabel from "@/components/ui/SectionLabel";
import Reveal from "@/components/ui/Reveal";
import { beyond, gallery } from "@/content/about";
import PhotoGallery from "./PhotoGallery";

/** 1.4: life outside engineering: interests, photos (when added), and places visited. */
export default function Beyond() {
  return (
    <section aria-labelledby="beyond-title" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-12 lg:py-36">
        <SectionLabel index="1.4">Beyond engineering</SectionLabel>

        <div className="mt-8 grid items-end gap-x-12 gap-y-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 id="beyond-title" className="font-serif text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.95] tracking-[-0.02em]">
              {beyond.title.map((line, i) => (
                <span key={line} className={`block ${i === beyond.title.length - 1 ? "italic" : ""}`}>
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="max-w-[40ch] text-lg leading-relaxed text-muted">{beyond.intro}</p>
          </Reveal>
        </div>

        {/* Interests, set as a typographic index rather than cards. */}
        <ol className="mt-16 grid border-y border-ink md:grid-cols-3">
          {beyond.interests.map((interest, i) => (
            <Reveal
              as="li"
              key={interest}
              delay={i * 0.08}
              className="flex items-baseline gap-5 border-line py-7 not-last:border-b md:px-8 md:not-last:border-r md:not-last:border-b-0 md:first:pl-0"
            >
              <span className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-3xl tracking-tight md:text-4xl">{interest}</span>
            </Reveal>
          ))}
        </ol>

        {gallery.length > 0 && (
          <div className="mt-16">
            <PhotoGallery photos={gallery} />
          </div>
        )}

        <div className="mt-16 grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <h3 className="font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase lg:col-span-3">
            Also visited
          </h3>
          <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-4">
            {beyond.visited.map((stop) => (
              <li key={stop.place} className="flex items-baseline gap-3 border-t border-line py-3">
                <span aria-hidden="true" className="h-px w-3 shrink-0 translate-y-[-0.3em] bg-ocean" />
                <span>
                  <span className="block text-[15px]">{stop.place}</span>
                  {stop.country && <span className="block text-xs text-muted">{stop.country}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
