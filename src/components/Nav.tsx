"use client";

import { MotionConfig, motion } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";
import { PLANE } from "@/components/plane";
import { links } from "@/content/site";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// Live San Antonio time, like a departures board. Rendered only in the
// browser (the server snapshot is null), so there is no hydration mismatch.
const clock = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "America/Chicago",
});
const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
};
const getTime = () => clock.format(new Date());
const getServerTime = () => null;

/** Tracks which section is crossing the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      // A thin band across the middle of the viewport.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Nav() {
  const active = useActiveSection();
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-50 border-b border-ink bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-stretch justify-between px-6 md:flex-nowrap md:justify-start md:gap-10 md:px-12">
          <a href="#about" className="flex flex-col justify-center py-3">
            <span className="font-mono text-xs font-bold tracking-wider uppercase">Borhan Rahimi</span>
            <span className="font-mono text-[10px] tracking-wider text-muted uppercase">Software Engineer</span>
          </a>

          <a
            href={links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="my-auto border border-ink px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase transition-colors hover:bg-ink hover:text-bg md:order-last md:ml-auto lg:ml-0"
          >
            Résumé ↗
          </a>

          <nav
            aria-label="Sections"
            className="order-last -mx-6 w-[calc(100%+3rem)] border-t border-line md:order-none md:mx-0 md:w-auto md:border-t-0"
          >
            <ol className="flex h-full">
              {SECTIONS.map((section, i) => {
                const isActive = active === section.id;
                return (
                  <li key={section.id} className="relative flex-1 border-line md:flex-none md:border-l md:last:border-r">
                    {isActive && (
                      // The black block and the plane under it slide to the section in view.
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute inset-0 bg-ink"
                      >
                        <svg
                          viewBox="-12 -12 24 24"
                          aria-hidden="true"
                          className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 text-orange"
                        >
                          <path d={PLANE} fill="currentColor" stroke="var(--bg)" strokeWidth={1.5} />
                        </svg>
                      </motion.span>
                    )}
                    <a
                      href={`#${section.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative flex h-full items-center justify-center gap-2 px-2 py-3 font-mono text-[11px] tracking-wider whitespace-nowrap uppercase transition-colors sm:px-4 ${
                        isActive ? "text-bg" : "hover:bg-paper"
                      }`}
                    >
                      <span className={`hidden sm:inline ${isActive ? "text-bg/60" : "text-persian-blue"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.label}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          <p className="my-auto hidden font-mono text-[11px] tracking-wider text-muted uppercase lg:ml-auto lg:block">
            San Antonio · <span className="text-ink">{time ?? "--:--"}</span> CT
          </p>
        </div>
      </header>
    </MotionConfig>
  );
}
