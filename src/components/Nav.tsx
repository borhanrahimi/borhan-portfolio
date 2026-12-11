"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import SiteLink from "@/components/ui/SiteLink";
import { useCallback, useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  ResumeIcon,
} from "@/components/ui/icons";
import { availability, links } from "@/content/site";

/** Every item is a section of the one page (ADR 0023). */
const SECTIONS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

/** "Get in touch" goes to the Contact screen, where the boarding pass holds the email. */
const CONTACT_HREF = "/#contact";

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
      document.documentElement.style.setProperty(
        "--nav-h",
        `${entry.borderBoxSize[0].blockSize}px`,
      );
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/** True once the page has scrolled, so the bar can show its bottom rule only then. */
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return scrolled;
}

/** Availability, as a green dot next to the name. */
function AvailableDot() {
  return (
    <span className="relative flex h-2 w-2" title={availability}>
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none"
      />
      <span
        aria-hidden="true"
        className="relative h-2 w-2 rounded-full bg-emerald-500"
      />
      <span className="sr-only">{availability}</span>
    </span>
  );
}

/** The full-screen menu on phones and small tablets. */
function MobileMenu({
  active,
  onClose,
}: {
  active: string;
  onClose: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Keep the page behind the menu still, move focus into the menu, and close on Escape.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const profiles = [
    { label: "Résumé", href: links.resume, Icon: ResumeIcon },
    { label: "GitHub", href: links.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: links.linkedin, Icon: LinkedInIcon },
  ];

  return (
    <motion.div
      ref={panel}
      id="mobile-menu"
      // Starts under the top row and covers the section bar (it lists the same sections).
      className="fixed inset-x-0 top-[calc(4rem+1px)] bottom-0 z-50 flex flex-col overflow-y-auto bg-bg px-6 pt-6 pb-10 lg:hidden"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.2, 0.7, 0.1, 1] }}
    >
      <nav aria-label="Sections">
        <ol className="border-t border-line">
          {SECTIONS.map((section, i) => (
            <li key={section.id} className="border-b border-line">
              <SiteLink
                href={section.href}
                onClick={onClose}
                aria-current={active === section.id ? "location" : undefined}
                className="flex items-baseline gap-4 py-4 text-3xl font-semibold tracking-[-0.03em]"
              >
                <span className="font-mono text-[11px] font-normal tracking-[0.12em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={active === section.id ? "text-ink" : "text-muted"}
                >
                  {section.label}
                </span>
              </SiteLink>
            </li>
          ))}
        </ol>
      </nav>

      <SiteLink
        href={CONTACT_HREF}
        onClick={onClose}
        className="mt-8 flex items-center justify-center gap-2.5 bg-accent px-4 py-3.5 text-[15px] font-medium tracking-tight text-bg"
      >
        <MailIcon className="h-4 w-4" />
        Get in touch
      </SiteLink>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {profiles.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-line px-2 py-3 text-sm font-medium tracking-tight"
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between pt-10 font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
        <span className="flex items-center gap-2.5">
          <AvailableDot />
          {availability}
        </span>
        <ThemeToggle />
      </div>
    </motion.div>
  );
}

/**
 * Recruiter-first navigation (ADR 0014): the name with an availability dot, the
 * sections with a sliding underline, the theme switch, the résumé, and a solid
 * "Get in touch" button. Below large screens: the name, "Get in touch", a menu
 * button that opens a full-screen menu, and a section bar under them that stays
 * on screen, so every section is one tap away and the current one is marked.
 */
export default function Nav() {
  const active = useActiveSection();
  const headerRef = useNavHeight();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 border-b bg-bg/85 backdrop-blur-md transition-colors duration-300 ${
          scrolled || menuOpen ? "border-line" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-6 md:px-12">
          <SiteLink
            href="/"
            onClick={closeMenu}
            className="-my-2.5 flex items-center gap-2.5 py-2.5 text-[17px] font-semibold tracking-[-0.03em] whitespace-nowrap"
          >
            <span>
              Borhan<span className="text-muted">.</span>
            </span>
            <AvailableDot />
          </SiteLink>

          {/* Sections, on large screens */}
          <nav aria-label="Sections" className="hidden lg:block">
            <ol className="flex gap-8">
              {SECTIONS.map((section) => {
                const isActive = active === section.id;
                return (
                  <li key={section.id} className="relative">
                    <SiteLink
                      href={section.href}
                      aria-current={isActive ? "location" : undefined}
                      className={`block py-5 text-sm tracking-tight transition-colors duration-300 ${
                        isActive ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {section.label}
                    </SiteLink>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 34,
                        }}
                        className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-5">
            <span className="hidden lg:flex">
              <ThemeToggle />
            </span>
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 text-sm tracking-tight text-muted transition-colors hover:text-ink lg:flex"
            >
              <ResumeIcon className="h-4 w-4" />
              Résumé
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <SiteLink
              href={CONTACT_HREF}
              // While the phone menu is open, its own "Get in touch" takes over.
              className={`group items-center gap-2 bg-accent px-3.5 py-2 text-sm font-medium tracking-tight text-bg transition-opacity hover:opacity-90 sm:px-4 ${
                menuOpen ? "hidden lg:flex" : "flex"
              }`}
            >
              <MailIcon className="h-4 w-4 max-sm:hidden" />
              Get in touch
            </SiteLink>

            {/* Menu button, below large screens */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="-mr-2 flex h-10 w-10 items-center justify-center lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${
                    menuOpen
                      ? "top-1/2 -translate-y-1/2 -rotate-45"
                      : "bottom-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Section bar, below large screens: where you are, and one tap to anywhere. */}
        <nav aria-label="Sections" className="lg:hidden" inert={menuOpen}>
          <ol className="mx-auto flex h-11 max-w-7xl items-stretch justify-between gap-1 overflow-x-auto px-6 [scrollbar-width:none] md:px-12">
            {SECTIONS.map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id} className="relative flex">
                  <SiteLink
                    href={section.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center px-1 text-[13px] tracking-tight whitespace-nowrap transition-colors duration-300 ${
                      isActive ? "font-medium text-ink" : "text-muted"
                    }`}
                  >
                    {section.label}
                  </SiteLink>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      className="absolute inset-x-1 bottom-0 h-0.5 bg-accent"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && <MobileMenu active={active} onClose={closeMenu} />}
      </AnimatePresence>
    </MotionConfig>
  );
}
