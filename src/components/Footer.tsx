import { contactLinks, links } from "@/content/site";

/** The colophon: name, quiet links, and a way back to the top. */
export default function Footer() {
  return (
    <footer className="border-t border-ink">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 font-mono text-[11px] tracking-[0.12em] text-muted uppercase md:grid-cols-3 md:items-center md:px-12">
        <p>
          <span className="text-ink">Borhan Rahimi</span> · © {new Date().getFullYear()}
        </p>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="transition-colors hover:text-accent-ink"
              >
                {link.label}
                {link.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>

        <p className="flex gap-5 md:justify-end">
          <a href={links.source} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent-ink">
            Source ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href="#about" className="transition-colors hover:text-accent-ink">
            Back to top ↑
          </a>
        </p>
      </div>
    </footer>
  );
}
