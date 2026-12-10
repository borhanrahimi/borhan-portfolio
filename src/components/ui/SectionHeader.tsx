import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

/**
 * The opening of a top-level section: numbered label, a serif title (the last
 * part in italic, on one line on large screens), and a short introduction on the right.
 */
export default function SectionHeader({
  index,
  label,
  titleId,
  title,
  intro,
  accent = "text-ink",
}: {
  index: string;
  label: string;
  titleId: string;
  title: string[];
  intro: string;
  /** Color class for the italic last line of the title. */
  accent?: string;
}) {
  return (
    <>
      <SectionLabel index={index}>{label}</SectionLabel>
      <div className="mt-5 grid items-end gap-x-12 gap-y-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          {/* One line on large screens, so the rest of the section fits on the same screen. */}
          <h2 id={titleId} className="font-serif text-[clamp(2.5rem,min(5.5vw,8vh),4.75rem)] leading-[0.95] tracking-[-0.025em]">
            {title.map((line, i) => (
              <span key={line} className={`block lg:inline ${i === title.length - 1 ? `italic ${accent}` : ""}`}>
                {line}
                {i < title.length - 1 && " "}
              </span>
            ))}
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-4" delay={0.1}>
          <p className="max-w-[40ch] leading-relaxed text-muted">{intro}</p>
        </Reveal>
      </div>
    </>
  );
}
