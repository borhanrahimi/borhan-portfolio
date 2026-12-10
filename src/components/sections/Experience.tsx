import Image from "next/image";
import Emphasis from "@/components/ui/Emphasis";
import Reveal from "@/components/ui/Reveal";
import { BadgeCard, BadgeTrigger } from "./CostcoBadge";
import {
  CodeIcon,
  DatabaseIcon,
  LayersIcon,
  PulseIcon,
  ResumeIcon,
} from "@/components/ui/icons";
import { links } from "@/content/site";
import { experience } from "@/content/work";

/** The icon for each skill area (see `icon` in src/content/work.ts). */
const SKILL_ICONS = {
  observability: PulseIcon,
  languages: CodeIcon,
  stack: LayersIcon,
  data: DatabaseIcon,
};

/**
 * Section 02, one screen (ADR 0015): a short introduction, one card per role
 * (company logo, dates, the headline result, and supporting points), and my
 * skills by area. Same Swiss style as About.
 */
export default function Experience() {
  const { roles, skills } = experience;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="screen border-t border-line"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-12 md:px-12 lg:py-[min(1.5rem,2.5vh)]">
        {/* Section label */}
        <p className="flex justify-between gap-4 font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
          <span>
            <span className="text-ink">02</span> / Experience
          </span>
          <span className="flex items-center gap-4">
            <span className="max-sm:hidden">
              {roles.length} roles · {experience.years}
            </span>
            {/* The full history, for anyone who wants more than this screen. */}
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink"
            >
              <ResumeIcon className="h-3.5 w-3.5" />
              Full résumé ↗
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </span>
        </p>

        {/* Title and introduction */}
        <div className="mt-[min(1.5rem,2.8vh)] grid items-end gap-x-12 gap-y-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2
              id="experience-title"
              className="text-[clamp(2.5rem,min(3.8vw,7vh),3.75rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
            >
              {experience.title.map((line, i) => (
                <span
                  key={line}
                  className={`block lg:inline ${i === 1 ? "text-muted" : ""}`}
                >
                  {line}
                  {i === 0 && " "}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="max-w-[50ch] text-base leading-relaxed text-muted lg:ml-auto">
              {experience.intro}
            </p>
            {/* Where I studied, with the school's shield. */}
            <p className="mt-2 flex items-center gap-2.5 text-sm lg:ml-auto lg:max-w-[50ch]">
              <Image
                src={experience.education.logo.src}
                alt=""
                width={experience.education.logo.width}
                height={experience.education.logo.height}
                unoptimized
                className="h-6 w-auto shrink-0"
              />
              <span>
                <span className="font-medium">
                  {experience.education.degree}
                </span>
                <span className="text-muted">
                  {" "}
                  · {experience.education.school} · Class of{" "}
                  {experience.education.year}
                </span>
              </span>
            </p>
          </Reveal>
        </div>

        {/* One card per role */}
        <ol className="mt-[min(1.5rem,2.5vh)] grid gap-4 md:grid-cols-2 lg:gap-6">
          {roles.map((role, i) => {
            const [headline, ...rest] = role.highlights;
            // Easter egg (ADR 0022): the Costco card flips over to my employee badge.
            const badge = role.id === "costco";
            const card =
              "border border-line p-6 transition-colors duration-300 hover:border-ink lg:p-[min(2rem,3.5vh)]";
            const logo = (
              <div className="flex h-12 w-28 shrink-0 items-center justify-center border border-line bg-white px-3">
                <Image
                  src={role.logo.src}
                  alt=""
                  width={role.logo.width}
                  height={role.logo.height}
                  unoptimized
                  className="h-7 w-auto"
                />
              </div>
            );
            const front = (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  {/* Logos keep their own colors, so they sit on white in both themes. */}
                  {badge ? <BadgeTrigger>{logo}</BadgeTrigger> : logo}
                  <p className="font-mono sm:text-right text-[10.5px] leading-relaxed tracking-[0.12em] uppercase">
                    <span className="block whitespace-nowrap text-ink">
                      {role.period} · {role.duration}
                    </span>
                    <span className="block whitespace-nowrap text-muted">
                      {role.location}
                    </span>
                  </p>
                </div>

                <h3 className="mt-[min(1.5rem,2.6vh)] text-[clamp(1.6rem,min(2.4vw,4vh),2.25rem)] leading-tight font-semibold tracking-[-0.035em]">
                  {role.company}
                </h3>
                <p className="mt-1 text-[17px] font-medium tracking-tight">
                  {role.title}
                </p>
                {role.context && (
                  <p className="text-sm text-muted">{role.context}</p>
                )}

                {/* The headline result, set apart from the rest. */}
                <p className="mt-[min(1.25rem,2.2vh)] border-l-2 border-ink pl-4 text-[17px] leading-snug">
                  <Emphasis text={headline} strongClassName="font-semibold" />
                </p>
                <ul className="mt-3 space-y-1 text-[15px] text-muted">
                  {rest.map((highlight) => (
                    <li
                      key={highlight}
                      className="grid grid-cols-[1.25rem_1fr] leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.75em] h-px w-2.5 bg-stone"
                      />
                      <span>
                        <Emphasis text={highlight} />
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            );
            return (
              <Reveal
                as="li"
                key={role.id}
                delay={0.1 + i * 0.08}
                className={`flex flex-col ${badge ? "relative z-10" : card}`}
              >
                {badge ? (
                  <BadgeCard front={front} faceClassName={card} />
                ) : (
                  front
                )}
              </Reveal>
            );
          })}
        </ol>

        {/* My skills: a headed block of its own, so it reads as what I know, not as one role's tools. */}
        <Reveal delay={0.25}>
          <div
            role="group"
            aria-labelledby="skills-title"
            className="mt-[min(1.5rem,2.5vh)] grid gap-x-8 gap-y-4 border-t border-ink pt-4 lg:grid-cols-12"
          >
            <div className="lg:col-span-2">
              <h3
                id="skills-title"
                className="text-xl font-semibold tracking-[-0.03em]"
              >
                Skills
              </h3>
              <p className="mt-1 text-xs leading-snug text-muted">
                What I work with, by area.
              </p>
            </div>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:col-span-10 lg:grid-cols-4">
              {skills.map((group) => {
                const Icon = SKILL_ICONS[group.icon];
                return (
                  <div key={group.label}>
                    <dt className="flex items-center gap-2 text-[13px] font-medium tracking-tight">
                      <Icon className="h-4 w-4 shrink-0 text-muted" />
                      {group.label}
                    </dt>
                    <dd className="mt-2">
                      <ul className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="border border-line bg-paper px-2 py-0.5 text-[13px] leading-5"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
