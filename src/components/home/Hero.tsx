import Image from "next/image";
import SiteLink from "@/components/ui/SiteLink";
import Availability from "@/components/ui/Availability";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  ResumeIcon,
} from "@/components/ui/icons";
import { home } from "@/content/home";
import { links } from "@/content/site";

/** Staggered entrance, using the .fade-up and .rise keyframes in globals.css (off for reduced motion). */
const enter = (i: number) => ({ "--i": i }) as React.CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");

/** Every way to reach me, beside the main action. */
const reach = [
  {
    label: "Email me",
    href: `mailto:${links.email}`,
    Icon: MailIcon,
    external: false,
  },
  { label: "Résumé", href: links.resume, Icon: ResumeIcon, external: true },
  { label: "GitHub", href: links.github, Icon: GitHubIcon, external: true },
  {
    label: "LinkedIn",
    href: links.linkedin,
    Icon: LinkedInIcon,
    external: true,
  },
];

/**
 * The Home hero, one screen (ADR 0023). Left: availability, name, title, pitch,
 * "Explore my work" and buttons for email, résumé, GitHub, and LinkedIn, and
 * proof in numbers. Right: a standing
 * portrait. Along the bottom: the way to every part of the site.
 */
export default function Hero() {
  const { portrait } = home;
  return (
    <section id="home" aria-labelledby="home-title" className="screen">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 md:px-12">
        {/* Availability, title, and location: what a recruiter looks for first. */}
        <div
          className="fade-up flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-6 lg:pt-[min(1.75rem,3vh)]"
          style={enter(0)}
        >
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Availability />
            <span className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase sm:text-[10.5px] sm:tracking-[0.14em]">
              {/* Wraps only between parts, never inside "Full-Stack". */}
              {home.title.split(" · ").map((part, i) => (
                <span key={part} className="whitespace-nowrap">
                  {i > 0 && " · "}
                  {part}
                </span>
              ))}
            </span>
          </p>
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase max-sm:hidden">
            {home.location}
          </p>
        </div>

        <div className="grid flex-1 items-center gap-x-12 gap-y-10 py-8 lg:grid-cols-12 lg:py-[min(1.75rem,3vh)]">
          <div className="lg:col-span-7">
            {/* On phones and tablets the portrait sits beside the name, so the first
                screen shows both; on large screens it stands in its own column. */}
            <div className="flex items-end justify-between gap-4">
            <h1
              id="home-title"
              className="text-[clamp(3.25rem,min(7vw,10.5vh),7rem)] leading-[0.92] font-semibold tracking-[-0.05em]"
            >
              {home.name.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <span
                    className={`rise ${i === 1 ? "text-accent" : ""}`}
                    style={enter(i + 1)}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            {portrait.src && (
              <figure
                className="fade-up relative aspect-[3/4] w-[6.75rem] shrink-0 overflow-hidden bg-paper sm:w-[9rem] md:w-[11rem] lg:hidden"
                style={enter(2)}
              >
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 1px, (min-width: 768px) 11rem, (min-width: 640px) 9rem, 6.75rem"
                  className="object-cover object-top"
                />
              </figure>
            )}
            </div>

            <p
              className="fade-up mt-[min(1.5rem,2.6vh)] max-w-[24ch] text-[clamp(1.3rem,min(2vw,3.3vh),1.85rem)] leading-[1.15] font-semibold tracking-[-0.03em]"
              style={enter(3)}
            >
              {home.headline}
            </p>
            <p
              className="fade-up mt-3 max-w-[56ch] text-base leading-relaxed text-muted lg:text-[17px]"
              style={enter(4)}
            >
              {home.description}
            </p>

            {/* The main action, then every way to reach me, as clear buttons. */}
            <ul
              aria-label="Explore and contact"
              className="fade-up mt-[min(1.75rem,3vh)] grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
              style={enter(5)}
            >
              <li className="col-span-2">
                <a
                  href={home.actions.work.href}
                  className="group flex items-center justify-center gap-2 bg-accent px-5 py-3 text-[15px] font-medium tracking-tight text-bg transition-opacity duration-300 hover:opacity-90"
                >
                  {home.actions.work.label}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>
              </li>
              {reach.map(({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center justify-center gap-2 border border-line px-4 py-3 text-[15px] font-medium tracking-tight transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-px" />
                    {label}
                    {external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Proof, in numbers */}
            <dl
              className="fade-up mt-[min(2rem,3.5vh)] grid gap-y-3 border-t border-line pt-4 sm:grid-cols-3 sm:gap-x-5"
              style={enter(6)}
            >
              {home.proof.map((item) => (
                <div
                  key={item.value}
                  className="flex flex-row-reverse items-baseline justify-end gap-4 sm:flex-col-reverse sm:items-start sm:gap-0"
                >
                  <dt className="text-xs leading-snug text-muted sm:mt-1 sm:text-[13px]">
                    {item.href ? (
                      // A proof you can check: the label links to the source.
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                      >
                        {item.label} ↗
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      item.label
                    )}
                  </dt>
                  <dd className="flex w-32 shrink-0 items-center gap-2 text-[clamp(1.25rem,min(2.1vw,3.4vh),1.85rem)] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap sm:w-auto">
                    {item.value}
                    {item.logo && (
                      <Image
                        src={item.logo.src}
                        alt={item.logo.alt}
                        width={item.logo.width}
                        height={item.logo.height}
                        unoptimized
                        className="h-[0.7em] w-auto"
                      />
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* The standing portrait on large screens (phones show it beside the name), or its placeholder until the photo arrives. */}
          <figure
            // Until the photo arrives, the placeholder shows only beside the text, on large screens.
            className="fade-up w-full max-lg:hidden lg:col-span-5 lg:mr-0 lg:ml-auto lg:max-w-[min(100%,calc(56vh*0.75))]"
            style={enter(2)}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-paper">
              {portrait.src ? (
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 24rem, 1px"
                  className="object-cover object-top"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-end">
                  {/* A quiet standing figure, drawn in hairlines. */}
                  <svg
                    viewBox="0 0 120 200"
                    aria-hidden="true"
                    className="h-[78%] text-line"
                    fill="currentColor"
                  >
                    <circle cx="60" cy="34" r="20" />
                    <path d="M22 200V104c0-22 16-38 38-38s38 16 38 38v96z" />
                  </svg>
                  <div className="absolute inset-x-0 top-0 flex justify-between p-4 font-mono text-[9.5px] tracking-[0.16em] text-muted uppercase">
                    <span>{portrait.placeholder}</span>
                    <span className="text-accent">●</span>
                  </div>
                  <p className="absolute bottom-4 left-4 font-mono text-[9.5px] tracking-[0.16em] text-muted uppercase">
                    {portrait.note}
                  </p>
                </div>
              )}
            </div>
          </figure>
        </div>

        {/* Every part of the site, one click away. Below large screens the section
            bar in the header does this job, so it isn't repeated here. */}
        <nav
          aria-label="Explore"
          className="fade-up pb-4 max-lg:hidden lg:pb-[min(1rem,1.8vh)]"
          style={enter(7)}
        >
          <ol className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
            {home.sections.map((section, i) => {
              const className =
                "group relative block pt-3 pb-1 before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-line before:transition-colors before:duration-300 hover:before:bg-accent focus-visible:before:bg-accent";
              const content = (
                <>
                  <span className="flex items-baseline gap-2">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-muted">
                      {pad(i + 1)}
                    </span>
                    <span className="text-[15px] font-semibold tracking-tight transition-colors group-hover:text-accent">
                      {section.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                    >
                      →
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-muted">
                    {section.note}
                  </span>
                </>
              );
              return (
                <li key={section.label}>
                  <SiteLink href={section.href} className={className}>
                    {content}
                  </SiteLink>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
}
