"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FLIGHT_DEPARTED, FLIGHT_LANDED } from "@/components/FlightPath";
import Availability from "@/components/ui/Availability";
import Reveal from "@/components/ui/Reveal";
import {
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  ResumeIcon,
} from "@/components/ui/icons";
import { links } from "@/content/site";
import { contact } from "@/content/work";

const PLANE =
  "M22 12c0-.8-.7-1.2-1.6-1.2H15L9.2 3H7.2l2.9 7.8H5L3.3 8.2H2l.9 3.8-.9 3.8h1.3L5 13.2h5.1L7.2 21h2L15 13.2h5.4c.9 0 1.6-.4 1.6-1.2z";
const TIME_ZONE = "America/Chicago";

/**
 * Section 04, the last screen (ADR 0020): the end of the flight. A boarding pass
 * holds the email, a live clock shows what time it is in San Antonio, then the
 * other ways to reach me and a small footer.
 */
export default function Contact() {
  const year = new Date().getFullYear();
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="screen border-t border-line"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pt-12 md:px-12 lg:pt-[min(1.5rem,2.5vh)]">
        <div className="flex flex-1 flex-col justify-center">
          {/* Section label */}
          <p className="flex justify-between gap-4 font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
            <span>
              <span className="text-ink">04</span> / Contact
            </span>
            <Availability className="font-sans tracking-tight normal-case" />
          </p>

          <div className="mt-[min(1.5rem,2.8vh)] grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <h2
                  id="contact-title"
                  className="text-[clamp(2.5rem,min(3.8vw,7vh),3.75rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
                >
                  {contact.title.map((line, i) => (
                    <span
                      key={line}
                      className={`block ${i === 1 ? "text-muted" : ""}`}
                    >
                      {line}
                    </span>
                  ))}
                </h2>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-3 max-w-[52ch] text-[17px] leading-relaxed text-muted">
                  {contact.text}
                </p>
              </Reveal>
              <Reveal delay={0.1} className="mt-[min(1.75rem,3.2vh)]">
                <BoardingPass />
              </Reveal>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5 lg:justify-end">
              <Reveal delay={0.15}>
                <LocalTime />
              </Reveal>
              <Reveal delay={0.2}>
                <OtherLinks />
              </Reveal>
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-[min(1.25rem,2.4vh)] font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">
          <p>
            <span className="text-ink">Borhan Rahimi</span> · © {year} ·{" "}
            {contact.footer}
          </p>
          <p className="flex gap-5">
            <a
              href={links.source}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-3.5 inline-flex py-3.5 transition-colors hover:text-ink lg:my-0 lg:py-0"
            >
              Source ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
            {/* Back to the top: the plane on the flight path flies home with you. */}
            <a
              href="#home"
              className="group -my-3.5 inline-flex items-center gap-1.5 py-3.5 transition-colors hover:text-ink lg:my-0 lg:py-0"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-3.5 -rotate-90 transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                <path d={PLANE} />
              </svg>
              Take off
            </a>
          </p>
        </footer>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Boarding pass */

/** The email, printed on a boarding pass from wherever you are to San Antonio. */
function BoardingPass() {
  const { pass } = contact;
  const [copied, setCopied] = useState(false);
  const [checkedIn, setCheckedIn] = useState(false);
  const [landed, setLanded] = useState(false);
  const [scanned, setScanned] = useState(false);

  // The scroll flight path (ADR 0019) tells the pass when the plane lands.
  useEffect(() => {
    const land = () => setLanded(true);
    const depart = () => setLanded(false);
    window.addEventListener(FLIGHT_LANDED, land);
    window.addEventListener(FLIGHT_DEPARTED, depart);
    return () => {
      window.removeEventListener(FLIGHT_LANDED, land);
      window.removeEventListener(FLIGHT_DEPARTED, depart);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setCheckedIn(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still on the pass to select.
    }
  };

  return (
    <article
      aria-label={`Boarding pass, flight ${pass.flight}`}
      className="relative grid border border-ink bg-bg sm:grid-cols-[1fr_10.5rem]"
    >
      {/* Main part */}
      <div className="relative min-w-0">
        <div className="flex items-center justify-between gap-4 bg-ink px-4 py-2 text-bg">
          <SplitFlap
            text={pass.board}
            className="truncate font-mono text-[10.5px] tracking-[0.1em]"
          />
          <span
            className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase"
            aria-live="polite"
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${landed ? "bg-emerald-400" : "animate-pulse bg-amber-400"}`}
            />
            {landed ? "Landed" : "On time"}
          </span>
        </div>

        <div className="px-5 pt-[min(1.25rem,2.4vh)] pb-[min(1.25rem,2.4vh)]">
          {/* The email first: the one thing a visitor needs from this screen. */}
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
            {pass.emailLabel}
          </p>
          <a
            href={`mailto:${links.email}`}
            onClick={() => setCheckedIn(true)}
            className="mt-1 block text-[clamp(1.35rem,min(2.3vw,4.2vh),2rem)] leading-tight font-semibold tracking-[-0.03em] [overflow-wrap:anywhere] max-sm:text-[clamp(1rem,5vw,1.35rem)] underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-ink"
          >
            {links.email}
          </a>
          <div className="mt-[min(1rem,2vh)] flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${links.email}`}
              onClick={() => setCheckedIn(true)}
              className="inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-sm font-medium tracking-tight text-bg transition-colors duration-300 hover:bg-ink/80"
            >
              <MailIcon className="h-4 w-4" />
              Email me
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-2 border border-line px-4 py-2.5 text-sm font-medium tracking-tight transition-colors duration-300 hover:border-ink"
            >
              <CopyIcon className="h-4 w-4" />
              <span aria-live="polite">
                {copied ? "Copied ✓" : "Copy email"}
              </span>
            </button>
          </div>

          {/* The rest of the ticket */}
          <div className="mt-[min(1.25rem,2.4vh)] flex flex-wrap items-end gap-x-6 gap-y-3 border-t border-line pt-[min(1rem,2vh)]">
            <div
              aria-label={`From ${pass.from.label} to ${pass.to.label}`}
              className="flex items-center gap-2 text-lg leading-none font-semibold tracking-[-0.03em]"
            >
              <span>{pass.from.code}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-4 text-muted"
              >
                <path d={PLANE} />
              </svg>
              <span>{pass.to.code}</span>
            </div>
            <dl className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                ["Passenger", pass.passenger],
                ["Seat", pass.seat],
                ["Boarding", pass.boarding],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="font-mono text-[9.5px] tracking-[0.14em] text-muted uppercase">
                    {label}
                  </dt>
                  <dd className="text-sm font-medium tracking-tight">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Copying or writing an email checks you in. */}
        {checkedIn && <Stamp text={pass.checkedIn} />}
      </div>

      {/* Stub, torn off along the dashed line */}
      <div className="relative flex flex-col justify-between gap-4 border-dashed border-ink p-4 max-sm:border-t sm:border-l">
        <span
          aria-hidden="true"
          className="absolute -top-2 -left-2 hidden size-4 rounded-full border border-ink bg-bg [clip-path:inset(50%_0_0_0)] sm:block"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-2 -left-2 hidden size-4 rounded-full border border-ink bg-bg [clip-path:inset(0_0_50%_0)] sm:block"
        />
        <div className="flex items-baseline justify-between font-mono text-[10px] tracking-[0.12em] uppercase">
          <span className="text-muted">Flight</span>
          <span>{pass.flight}</span>
        </div>
        <Barcode onScan={() => setScanned(true)} scanned={scanned} />
        <p
          aria-live="polite"
          className="min-h-[2.6em] font-mono text-[9.5px] leading-snug tracking-[0.08em] text-muted uppercase"
        >
          {scanned ? pass.scanned : `${pass.from.code} → ${pass.to.code}`}
        </p>
      </div>
    </article>
  );
}

/** A rubber stamp that lands on the pass, like the ones in the passport. */
function Stamp({ text }: { text: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      initial={reduceMotion ? false : { scale: 1.8, opacity: 0, rotate: -24 }}
      animate={{ scale: 1, opacity: 1, rotate: -9 }}
      transition={{ type: "spring", stiffness: 260, damping: 15 }}
      className="pointer-events-none absolute top-[46%] right-6 max-sm:top-auto max-sm:right-3 max-sm:bottom-[5.5rem] border-2 border-emerald-600 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.16em] text-emerald-600 uppercase opacity-90 mix-blend-multiply dark:border-emerald-400 dark:text-emerald-400 dark:mix-blend-screen"
    >
      {text} ✓
    </motion.span>
  );
}

/** Bars drawn from my name, so the barcode is mine. Pressing it scans the pass. */
const BARS = Array.from("BORHANRAHIMIBR2026").flatMap((char, i) => {
  const code = char.charCodeAt(0) + i;
  return [(code % 3) + 1, ((code >> 2) % 2) + 1];
});
// Even entries are bars, odd entries are the gaps between them.
const BAR_RECTS = BARS.flatMap((width, i) => {
  const x = BARS.slice(0, i).reduce((sum, w) => sum + w, 0);
  return i % 2 === 0 ? [{ x, width }] : [];
});
const BAR_WIDTH = BARS.reduce((sum, w) => sum + w, 0);

function Barcode({
  onScan,
  scanned,
}: {
  onScan: () => void;
  scanned: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [scanning, setScanning] = useState(false);

  const scan = () => {
    if (scanning) return;
    if (reduceMotion) return onScan();
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      onScan();
    }, 900);
  };

  return (
    <button
      type="button"
      onClick={scan}
      aria-label={scanned ? "Boarding pass scanned" : "Scan boarding pass"}
      className="group relative block w-full overflow-hidden py-1 focus-visible:outline-offset-2"
    >
      <svg
        viewBox={`0 0 ${BAR_WIDTH} 40`}
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`h-[min(3.5rem,7vh)] w-full max-sm:h-10 transition-opacity ${scanned ? "opacity-100" : "opacity-80 group-hover:opacity-100"}`}
      >
        {BAR_RECTS.map((rect) => (
          <rect
            key={rect.x}
            x={rect.x}
            width={rect.width}
            height={40}
            fill="currentColor"
          />
        ))}
      </svg>
      {scanning && (
        <motion.span
          aria-hidden="true"
          initial={{ top: "0%" }}
          animate={{ top: ["0%", "100%", "0%", "100%"] }}
          transition={{ duration: 0.9, ease: "linear" }}
          className="absolute inset-x-0 h-0.5 bg-red-500 shadow-[0_0_8px_2px_rgba(239,68,68,0.6)]"
        />
      )}
    </button>
  );
}

/**
 * A departures-board line: every letter flips through the alphabet, then
 * settles from left to right, when the pass first comes into view.
 */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789>";

function SplitFlap({ text, className }: { text: string; className: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const settled = text.length + 12;
  // Starts settled, so the server and the first client render show the same
  // real text (reduced motion is only known in the browser); the flip runs
  // once the line comes into view.
  const [frame, setFrame] = useState(settled);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let current = 0;
    const timer = setInterval(() => {
      setFrame(current);
      current += 1;
      if (current > settled) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [inView, reduceMotion, settled]);

  const shown =
    reduceMotion || frame >= settled
      ? text
      : Array.from(text, (char, i) =>
          char === " " || frame >= i + 12
            ? char
            : GLYPHS[(i * 7 + frame * 13) % GLYPHS.length],
        ).join("");

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="whitespace-pre">
        {shown}
      </span>
    </span>
  );
}

/* -------------------------------------------------------------- Local time */

// The clock ticks once a minute; on the server there is no time to show yet.
const subscribe = (tick: () => void) => {
  const timer = setInterval(tick, 10_000);
  return () => clearInterval(timer);
};
const currentMinute = () => Math.floor(Date.now() / 60_000);
const noMinute = () => null;

/** What time it is in San Antonio right now, and what I'm probably doing. */
function LocalTime() {
  const minute = useSyncExternalStore(subscribe, currentMinute, noMinute);
  const date = minute === null ? null : new Date(minute * 60_000);

  const time = date
    ? new Intl.DateTimeFormat("en-US", {
        timeZone: TIME_ZONE,
        hour: "numeric",
        minute: "2-digit",
      }).format(date)
    : "--:--";
  const hour = date
    ? Number(
        new Intl.DateTimeFormat("en-US", {
          timeZone: TIME_ZONE,
          hour: "numeric",
          hourCycle: "h23",
        }).format(date),
      )
    : 12;
  const status = [...contact.status].reverse().find((s) => hour >= s.from);
  const night = hour < 7 || hour >= 20;

  return (
    <div className="border border-line p-5">
      <p className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
        <span>Local time · San Antonio, TX</span>
        <span aria-hidden="true" className="text-sm leading-none text-ink">
          {night ? "☾" : "☀"}
        </span>
      </p>
      <p className="mt-2 text-[clamp(2.25rem,min(3.6vw,6.5vh),3.25rem)] leading-none font-semibold tracking-[-0.04em] tabular-nums">
        {time}
      </p>
      <p className="mt-2 text-sm text-muted">{date ? status?.text : " "}</p>
    </div>
  );
}

/* ------------------------------------------------------------- Other links */

const OTHERS = [
  {
    label: "LinkedIn",
    detail: links.linkedin.replace(/^https:\/\/(www\.)?/, ""),
    href: links.linkedin,
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    detail: links.github.replace(/^https:\/\//, ""),
    href: links.github,
    Icon: GitHubIcon,
  },
  { label: "Résumé", detail: "PDF", href: links.resume, Icon: ResumeIcon },
];

function OtherLinks() {
  return (
    <ul className="border-t border-ink">
      {OTHERS.map(({ label, detail, href, Icon }) => (
        <li key={label} className="border-b border-line">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 py-[min(0.9rem,1.7vh)]"
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="font-medium tracking-tight">{label}</span>
            <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-muted">
              {detail}
            </span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
