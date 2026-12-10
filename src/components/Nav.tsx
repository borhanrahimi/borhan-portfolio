"use client";

import { MotionConfig, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { links } from "@/content/site";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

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

/** Publishes the header's real height as --nav-h, so screens and sticky elements sit flush below it. */
function useNavHeight() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    const observer = new ResizeObserver(([entry]) => {
      document.documentElement.style.setProperty("--nav-h", `${entry.borderBoxSize[0].blockSize}px`);
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/** Minimal navigation (ADR 0011): wordmark, sections with a sliding underline, theme, and résumé. */
export default function Nav() {
  const active = useActiveSection();
  const headerRef = useNavHeight();

  return (
    <MotionConfig reducedMotion="user">
      <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 px-6 md:flex-nowrap md:px-12">
          <a href="#about" className="py-4 text-[15px] font-semibold tracking-[-0.02em] whitespace-nowrap">
            Borhan<span className="text-muted">.</span>
          </a>

          <nav
            aria-label="Sections"
            className="order-last -mx-6 w-[calc(100%+3rem)] border-t border-line px-6 md:order-none md:mx-0 md:mr-auto md:w-auto md:border-t-0 md:px-0"
          >
            <ol className="flex justify-between gap-6 md:justify-start md:gap-8">
              {SECTIONS.map((section) => {
                const isActive = active === section.id;
                return (
                  <li key={section.id} className="relative">
                    <a
                      href={`#${section.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`block py-3 text-sm tracking-tight transition-colors duration-300 md:py-4 ${
                        isActive ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {section.label}
                    </a>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute inset-x-0 -bottom-px h-0.5 bg-ink"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="flex items-center gap-5">
            <ThemeToggle />
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm tracking-tight text-muted transition-colors hover:text-ink"
            >
              Résumé ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </header>
    </MotionConfig>
  );
}
