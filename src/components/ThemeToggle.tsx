"use client";

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

// The theme lives on <html data-theme>, set before paint by the script in
// layout.tsx. This reads it from there, so there is no hydration mismatch.
const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const getTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light") as Theme;
const getServerTheme = () => null;

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  // The visible word; the accessible name starts with it (WCAG 2.5.3, label in name).
  const label = theme === "dark" ? "Dark" : theme === "light" ? "Light" : "Theme";

  const toggle = () => {
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Private mode: the choice lasts for this visit only.
      }
    };
    // A short cross-fade where supported, unless reduced motion is preferred.
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduceMotion) document.startViewTransition(apply);
    else apply();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme ? `${label} mode, switch to ${next}` : "Theme, switch color theme"}
      className="group my-auto flex items-center gap-2 px-1 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors hover:text-muted"
    >
      {/* Half-filled square: the filled half shows the current theme. */}
      <span aria-hidden="true" className="relative h-3 w-3 border border-current">
        <span
          className={`absolute inset-y-0 left-0 w-1/2 bg-current transition-transform duration-500 ease-editorial ${
            theme === "dark" ? "translate-x-full" : ""
          }`}
        />
      </span>
      <span className="hidden sm:inline md:hidden xl:inline" suppressHydrationWarning>
        {label}
      </span>
    </button>
  );
}
