"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import Emphasis from "@/components/ui/Emphasis";
import Reveal from "@/components/ui/Reveal";
import { GitHubIcon } from "@/components/ui/icons";
import { projectEggs, projects, type Project } from "@/content/work";

/** Labels for each kind of link, in the order the buttons appear. The first present is the main button. */
const LINKS: { key: keyof Project["links"]; label: string }[] = [
  { key: "demo", label: "Live demo" },
  { key: "download", label: "Download for macOS" },
  { key: "code", label: "Code" },
  { key: "caseStudy", label: "Case study" },
];

/** The project's picture: a screenshot (with a dark-theme version when there is one) or an app recording. */
function ProjectImage({ image }: { image: NonNullable<Project["image"]> }) {
  // A tall app window is shown from its top; a wide screenshot from its top-left corner.
  const position =
    image.height > image.width ? "object-top" : "object-left-top";
  // SVGs and animated GIFs are served as they are.
  const unoptimized = image.src.endsWith(".gif") || image.src.endsWith(".svg");
  return (
    <>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        unoptimized={unoptimized}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={`object-cover ${position} ${image.dark ? "dark:hidden" : ""}`}
      />
      {image.dark && (
        <Image
          src={image.dark}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={`hidden object-cover ${position} dark:block`}
        />
      )}
    </>
  );
}

/**
 * Easter egg (ADR 0021): a bookmark ribbon on Linkwell's screenshot. Saving
 * this site drops the ribbon and says when Linkwell would bring it back.
 */
function SaveRibbon() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="absolute top-0 right-4 flex items-start gap-2">
      <AnimatePresence>
        {saved && (
          <motion.p
            role="status"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            className="mt-2 border border-line bg-bg px-2 py-1 font-mono text-[10px] tracking-[0.08em] text-ink uppercase shadow-sm"
          >
            {projectEggs.saved}
          </motion.p>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setSaved(!saved)}
        aria-pressed={saved}
        aria-label={projectEggs.save}
        title={projectEggs.save}
        className="group"
      >
        <motion.svg
          viewBox="0 0 20 32"
          aria-hidden="true"
          animate={{ height: saved ? 44 : 30 }}
          transition={{ type: "spring", stiffness: 380, damping: 16 }}
          preserveAspectRatio="none"
          className={`w-5 drop-shadow-sm transition-colors ${
            saved ? "text-[#2563eb]" : "text-ink/70 group-hover:text-ink"
          }`}
        >
          <path d="M0 0h20v32l-10-7-10 7z" fill="currentColor" />
        </motion.svg>
      </button>
    </div>
  );
}

/**
 * Easter egg (ADR 0021): NetGuard's screenshot raises a warning about a new
 * device on the network, the visitor. "Trust this device", the dashboard's own
 * action, adds them to the baseline. Pressing again forgets them.
 */
function NewDeviceAlert() {
  const [trusted, setTrusted] = useState(false);
  const reduceMotion = useReducedMotion();
  const text = projectEggs.alert;
  return (
    <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 border border-line bg-bg/95 py-2 pr-2 pl-3 shadow-sm backdrop-blur-sm sm:right-auto">
      <span aria-hidden="true" className="relative grid size-2 shrink-0">
        {!trusted && !reduceMotion && (
          <motion.span
            className="absolute inset-0 rounded-full bg-amber-500"
            animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        <span
          className={`rounded-full transition-colors duration-300 ${
            trusted ? "bg-emerald-500" : "bg-amber-500"
          }`}
        />
      </span>
      <p role="status" className="min-w-0 text-xs leading-snug">
        <span
          className={`mr-1.5 font-mono text-[10px] tracking-[0.12em] uppercase ${
            trusted
              ? "text-emerald-700 dark:text-emerald-400"
              : "text-amber-700 dark:text-amber-400"
          }`}
        >
          {trusted ? text.trustedLabel : text.warning}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={String(trusted)}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="inline-block"
          >
            {trusted ? text.trusted : text.newDevice}
          </motion.span>
        </AnimatePresence>
      </p>
      <button
        type="button"
        onClick={() => setTrusted(!trusted)}
        aria-pressed={trusted}
        title={trusted ? text.forget : text.trust}
        className="shrink-0 border border-line px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors hover:border-ink"
      >
        {trusted ? (
          <>
            <span aria-hidden="true">✓ </span>
            {text.trustedLabel}
            <span className="sr-only">. {text.forget}</span>
          </>
        ) : (
          text.trust
        )}
      </button>
    </div>
  );
}

function ProjectCard({
  project,
  featured,
  className,
}: {
  project: Project;
  featured: boolean;
  className: string;
}) {
  const links = LINKS.filter(({ key }) => project.links[key]);
  const reduceMotion = useReducedMotion();
  // File Organizer's Easter egg: shake the stack up, then sort it by name.
  const [sorted, setSorted] = useState(false);
  const [messy, setMessy] = useState(false);
  const stack = sorted
    ? [...project.stack].sort((a, b) => a.localeCompare(b))
    : project.stack;
  const organize = () => {
    if (sorted || reduceMotion) return setSorted(!sorted);
    setMessy(true);
    setTimeout(() => {
      setMessy(false);
      setSorted(true);
    }, 380);
  };

  return (
    <article
      className={`flex flex-col border border-line transition-colors duration-300 hover:border-ink ${className}`}
    >
      {project.image && (
        <div className="relative h-[min(14rem,22vh)] shrink-0 overflow-hidden border-b border-line bg-paper max-lg:h-56">
          <ProjectImage image={project.image} />
          {project.id === "linkwell" && <SaveRibbon />}
          {project.id === "netguard" && <NewDeviceAlert />}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 lg:p-[min(1.75rem,3vh)] xl:px-5">
        <div className="flex items-center gap-3">
          {project.icon &&
            (project.id === "file-organizer" ? (
              // Easter egg (ADR 0021): the app tidies its own stack.
              <button
                type="button"
                onClick={organize}
                aria-pressed={sorted}
                aria-label={
                  sorted
                    ? `${project.name} stack: ${projectEggs.organized}`
                    : `${projectEggs.organize} the ${project.name} stack`
                }
                title={projectEggs.organize}
                className="relative shrink-0 transition-transform duration-300 hover:-rotate-6 active:scale-90"
              >
                <Image
                  src={project.icon}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10"
                />
                {/* Done: a small check on the icon, so nothing moves. */}
                <AnimatePresence>
                  {sorted && !messy && (
                    <motion.span
                      aria-hidden="true"
                      title={projectEggs.organized}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -right-1 -bottom-1 grid size-4 place-items-center rounded-full bg-emerald-500 text-[10px] leading-none font-bold text-white ring-2 ring-bg"
                    >
                      ✓
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            ) : (
              <Image
                src={project.icon}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 shrink-0"
              />
            ))}
          <div className="min-w-0 flex-1">
            <h3 className="text-[clamp(1.5rem,min(2.2vw,3.8vh),2rem)] leading-tight font-semibold tracking-[-0.035em]">
              {project.name}
            </h3>
            <p className="font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">
              {project.kind}
            </p>
          </div>
          {featured && (
            <span className="self-start border border-ink px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase">
              Featured
            </span>
          )}
        </div>

        <p className="mt-3 text-[17px] leading-snug font-medium tracking-tight">
          {project.summary}
        </p>

        <ul className="mt-2.5 space-y-1 text-[14px] text-muted">
          {project.highlights.map((highlight) => (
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

        <ul aria-label="Built with" className="mt-3.5 flex flex-wrap gap-1.5">
          {stack.map((tool, i) => (
            <motion.li
              key={tool}
              layout={!reduceMotion}
              animate={
                messy
                  ? { rotate: ((i * 37) % 17) - 8, y: ((i * 23) % 9) - 4 }
                  : { rotate: 0, y: 0 }
              }
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="border border-line bg-paper px-2 py-0.5 text-xs leading-5"
            >
              {tool}
            </motion.li>
          ))}
        </ul>

        <ul className="mt-auto flex flex-wrap items-center gap-2 pt-[min(1.25rem,2.2vh)]">
          {links.map(({ key, label }, i) => (
            <li key={key}>
              <a
                href={project.links[key]}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium tracking-tight transition-colors duration-300 ${
                  i === 0
                    ? "bg-ink text-bg hover:bg-ink/80"
                    : "border border-line hover:border-ink"
                }`}
              >
                {key === "code" && <GitHubIcon className="h-4 w-4" />}
                {label}
                {key !== "code" && <span aria-hidden="true">↗</span>}
                <span className="sr-only">
                  {" "}
                  for {project.name} (opens in a new tab)
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/**
 * Section 03, one screen (ADR 0016): the featured project first, the others
 * beside it. Each card has a picture, what it does, the results that
 * matter in bold, the stack, and links. Same Swiss style as About and Experience.
 */
export default function Projects() {
  const { items } = projects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="screen border-t border-line"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-12 md:px-12 lg:py-[min(1.5rem,2.5vh)]">
        {/* Section label */}
        <p className="flex justify-between gap-4 font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
          <span>
            <span className="text-ink">03</span> / Projects
          </span>
          <a
            href={projects.more}
            target="_blank"
            rel="noopener noreferrer"
            className="-my-3.5 inline-flex items-center gap-1.5 py-3.5 text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-ink lg:my-0 lg:py-0"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            More on GitHub ↗
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>

        {/* Title and introduction */}
        <div className="mt-[min(1.5rem,2.8vh)] grid items-end gap-x-12 gap-y-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2
              id="projects-title"
              className="text-[clamp(2.5rem,min(3.8vw,7vh),3.75rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
            >
              {projects.title.map((line, i) => (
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
              {projects.intro}
            </p>
          </Reveal>
        </div>

        {/* The projects: three across on wide screens; on smaller ones the featured one spans the row. */}
        <div className="mt-[min(1.5rem,2.5vh)] grid gap-4 lg:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {items.map((project, i) => (
            <Reveal
              key={project.id}
              delay={0.1 + i * 0.08}
              className={`flex ${i === 0 ? "lg:col-span-2 xl:col-span-1" : ""}`}
            >
              <ProjectCard
                project={project}
                featured={i === 0}
                className="w-full"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
