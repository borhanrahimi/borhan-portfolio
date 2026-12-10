"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";
import { flight } from "@/content/site";

const SECTIONS = ["about", "experience", "projects", "contact"];
const PLANE =
  "M22 12c0-.8-.7-1.2-1.6-1.2H15L9.2 3H7.2l2.9 7.8H5L3.3 8.2H2l.9 3.8-.9 3.8h1.3L5 13.2h5.1L7.2 21h2L15 13.2h5.4c.9 0 1.6-.4 1.6-1.2z";

/**
 * Easter egg (ADR 0019): scrolling is a flight. A small plane travels down a
 * dotted path on the right edge, turns around when you scroll back up, passes a
 * stop for each section, and lands in San Antonio at the bottom of the page.
 */
export default function FlightPath() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });
  const progress = reduceMotion ? scrollYProgress : smooth;
  const top = useTransform(progress, (p) => `${p * 100}%`);

  const [stops, setStops] = useState<number[]>([]);
  const [passed, setPassed] = useState(0);
  const [heading, setHeading] = useState<"down" | "up">("down");
  const [landed, setLanded] = useState(false);
  const [hasLanded, setHasLanded] = useState(false);

  // Where each section starts, as a share of the whole scroll.
  useEffect(() => {
    const measure = () => {
      const range = document.documentElement.scrollHeight - innerHeight;
      const sections = SECTIONS.map((id) => document.getElementById(id)).filter(
        (section) => section !== null,
      );
      // A section is reached when it meets the navigation, so count from the first one.
      const start = sections[0]?.offsetTop ?? 0;
      setStops(
        sections.map((section) =>
          range > 0 ? Math.min(1, (section.offsetTop - start) / range) : 0,
        ),
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const previous = scrollYProgress.getPrevious() ?? p;
    if (p !== previous) setHeading(p > previous ? "down" : "up");
    setPassed(stops.filter((stop) => p >= stop - 0.01).length);
    // Land once per visit; the card goes when you take off again.
    if (p > 0.995 && !hasLanded) {
      setLanded(true);
      setHasLanded(true);
    } else if (p < 0.9) {
      setLanded(false);
    }
  });

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[calc(var(--nav-h)+2.5rem)] right-5 bottom-10 z-30 hidden w-5 xl:block 2xl:right-8"
      >
        {/* The route still ahead, dotted. */}
        <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-line" />
        {/* The route already flown, solid. */}
        <motion.span
          style={{ scaleY: progress }}
          className="absolute inset-y-0 left-1/2 w-px origin-top -translate-x-1/2 bg-ink/40"
        />
        {stops.map((stop, i) => (
          <span
            key={SECTIONS[i]}
            style={{ top: `${stop * 100}%` }}
            className={`absolute left-1/2 size-[7px] -translate-1/2 rounded-full border transition-colors duration-300 ${
              i < passed ? "border-ink bg-ink" : "border-muted bg-bg"
            }`}
          />
        ))}
        <motion.div
          style={{ top }}
          className="absolute left-1/2 -translate-1/2 text-ink"
        >
          <motion.svg
            viewBox="0 0 24 24"
            className="size-5 drop-shadow-sm"
            fill="currentColor"
            animate={{ rotate: heading === "down" ? 90 : -90 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          >
            <path d={PLANE} />
          </motion.svg>
        </motion.div>
      </div>

      <div role="status" aria-live="polite" className="contents">
        <AnimatePresence>
          {landed && <Landing onClose={() => setLanded(false)} />}
        </AnimatePresence>
      </div>
    </>
  );
}

function Landing({ onClose }: { onClose: () => void }) {
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: flight.timeZone,
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="fixed right-5 bottom-5 z-40 flex max-w-[calc(100vw-2.5rem)] items-start gap-3 border border-ink bg-bg px-4 py-3 shadow-[4px_4px_0_0_var(--ink)] xl:right-14"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="mt-0.5 size-4 shrink-0 rotate-[20deg] text-ink"
      >
        <path d={PLANE} />
      </svg>
      <div>
        <p className="text-sm font-medium text-ink">{flight.landing}</p>
        <p className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
          Local time {time} · {flight.note}
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="-mt-1 -mr-1 ml-1 p-1 text-muted transition-colors hover:text-ink"
      >
        ×
      </button>
    </motion.div>
  );
}
