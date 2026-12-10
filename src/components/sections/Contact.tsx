import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { contact } from "@/content/work";
import { contactLinks, links } from "@/content/site";
import Footer from "@/components/Footer";
import CopyEmail from "./CopyEmail";

/** Section 04, the last screen: the email address set large, every other way to reach me, and the footer. */
export default function Contact() {
  const others = contactLinks.filter((link) => link.label !== "Email");

  return (
    <section id="contact" aria-labelledby="contact-title" className="screen border-t border-ink">
      <div className="mx-auto grid w-full max-w-7xl flex-1 content-center gap-x-12 gap-y-12 px-6 py-12 md:px-12 lg:grid-cols-12 lg:py-8">
        <div className="lg:col-span-7">
          <SectionLabel index="04">Contact</SectionLabel>
          <Reveal>
            <h2
              id="contact-title"
              className="mt-8 font-serif text-[clamp(3rem,min(7.5vw,11vh),7rem)] leading-[0.92] tracking-[-0.025em]"
            >
              {contact.title.map((line, i) => (
                <span key={line} className={`block ${i === contact.title.length - 1 ? "text-accent italic" : ""}`}>
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-muted">{contact.text}</p>
          </Reveal>
        </div>

        <div className="self-end lg:col-span-5">
          <div className="border-t border-ink pt-4">
            <p className="font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">Email</p>
            <a
              href={`mailto:${links.email}`}
              className="mt-2 block font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-tight tracking-tight break-all transition-colors hover:text-accent-ink"
            >
              {links.email}
            </a>
            <div className="mt-3">
              <CopyEmail email={links.email} />
            </div>
          </div>

          <ul className="mt-10 border-t border-ink">
            {others.map((link, i) => (
              <li key={link.label} className="border-b border-line">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline py-4 transition-colors hover:text-accent-ink"
                >
                  <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-accent-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg tracking-tight md:text-xl">
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Inside the last screen, so scrolling to the end shows it without an extra stop. */}
      <Footer />
    </section>
  );
}
