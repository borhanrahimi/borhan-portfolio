import type { Metadata } from "next";
import SiteLink from "@/components/ui/SiteLink";
import { notFound } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found | Borhan Rahimi",
  robots: { index: false },
};

/** Shown for any address that doesn't exist (ADR 0024). Same look as the Home hero. */
export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="screen">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-16 md:px-12">
        <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
          {notFound.code} · {notFound.label}
        </p>
        <h1
          id="not-found-title"
          className="mt-4 text-[clamp(2.75rem,min(6vw,9vh),5.5rem)] leading-[0.95] font-semibold tracking-[-0.05em]"
        >
          {notFound.title.map((line, i) => (
            <span
              key={line}
              className={`block ${i === 1 ? "text-accent" : ""}`}
            >
              {line}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted lg:text-[17px]">
          {notFound.text}
        </p>
        <ul className="mt-8 flex flex-wrap gap-2">
          <li>
            <SiteLink
              href={notFound.home.href}
              className="group flex items-center gap-2 bg-accent px-5 py-3 text-[15px] font-medium tracking-tight text-bg transition-opacity duration-300 hover:opacity-90"
            >
              {notFound.home.label}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                →
              </span>
            </SiteLink>
          </li>
          <li>
            <SiteLink
              href={notFound.work.href}
              className="flex items-center border border-line px-4 py-3 text-[15px] font-medium tracking-tight transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              {notFound.work.label}
            </SiteLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
