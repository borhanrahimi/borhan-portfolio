"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Fired on window when the plane reaches the bottom of the page, and when it leaves again. */
export const FLIGHT_LANDED = "flight:landed";
export const FLIGHT_DEPARTED = "flight:departed";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
const PLANE =
  "M22 12c0-.8-.7-1.2-1.6-1.2H15L9.2 3H7.2l2.9 7.8H5L3.3 8.2H2l.9 3.8-.9 3.8h1.3L5 13.2h5.1L7.2 21h2L15 13.2h5.4c.9 0 1.6-.4 1.6-1.2z";

/**
 * Easter egg (ADR 0019): scrolling is a flight. A small plane travels down a
 * dotted path on the right edge, turns around when you scroll back up, passes a
 * stop for each section, and lands in San Antonio (Contact) at the bottom.
 * Each stop can be clicked to fly there, and the plane can be dragged.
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
  const [dragging, setDragging] = useState(false);
  const track = useRef<HTMLDivElement>(null);

  const range = () => document.documentElement.scrollHeight - innerHeight;

  /** Fly to a stop: the section's top meets the navigation. */
  const flyTo = (stop: number) =>
    window.scrollTo({
      top: stop * range(),
      behavior: reduceMotion ? "instant" : "smooth",
    });

  /** While the plane is held, the page follows it. */
  const follow = (event: React.PointerEvent) => {
    const rect = track.current?.getBoundingClientRect();
    if (!rect) return;
    const p = Math.min(
      1,
      Math.max(0, (event.clientY - rect.top) / rect.height),
    );
    window.scrollTo({ top: p * range(), behavior: "instant" });
  };

  // Where each section starts, as a share of the whole scroll.
  useEffect(() => {
    const measure = () => {
      const range = document.documentElement.scrollHeight - innerHeight;
      const sections = SECTIONS.map(({ id }) =>
        document.getElementById(id),
      ).filter((section) => section !== null);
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
    // Landing and taking off again are announced to the boarding pass in Contact.
    if (p > 0.995 && !landed) {
      setLanded(true);
      window.dispatchEvent(new Event(FLIGHT_LANDED));
    } else if (p < 0.9 && landed) {
      setLanded(false);
      window.dispatchEvent(new Event(FLIGHT_DEPARTED));
    }
  });

  return (
    <nav
      aria-label="Flight path"
      ref={track}
      className="pointer-events-none fixed top-[calc(var(--nav-h)+2.5rem)] right-5 bottom-10 z-30 hidden w-5 xl:block 2xl:right-8"
    >
      {/* The route still ahead, dotted. */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-line"
      />
      {/* The route already flown, solid. */}
      <motion.span
        aria-hidden="true"
        style={{ scaleY: progress }}
        className="absolute inset-y-0 left-1/2 w-px origin-top -translate-x-1/2 bg-ink/40"
      />

      {/* A stop for each section: click to fly there. */}
      <ol>
        {stops.map((stop, i) => (
          <li
            key={SECTIONS[i].id}
            style={{ top: `${stop * 100}%` }}
            className="absolute left-1/2 -translate-1/2"
          >
            <button
              type="button"
              onClick={() => flyTo(stop)}
              aria-label={`Fly to ${SECTIONS[i].label}`}
              className="group pointer-events-auto relative grid size-6 cursor-pointer place-items-center rounded-full"
            >
              <span
                className={`size-[7px] rounded-full border transition-all duration-300 group-hover:scale-150 ${
                  i < passed ? "border-ink bg-ink" : "border-muted bg-bg"
                }`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-full mr-1.5 border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap text-ink uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {SECTIONS[i].label}
              </span>
            </button>
          </li>
        ))}
      </ol>

      {/* The plane: grab it and fly the page up and down. */}
      <motion.div
        aria-hidden="true"
        style={{ top }}
        onPointerDown={(event) => {
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          setDragging(true);
          follow(event);
        }}
        onPointerMove={(event) => dragging && follow(event)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        title="Drag me"
        className={`pointer-events-auto absolute left-1/2 z-10 -translate-1/2 touch-none p-1.5 text-ink ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <motion.svg
          viewBox="0 0 24 24"
          className="size-5 drop-shadow-sm"
          fill="currentColor"
          animate={{
            rotate: heading === "down" ? 90 : -90,
            scale: dragging ? 1.3 : 1,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        >
          <path d={PLANE} />
        </motion.svg>
      </motion.div>
    </nav>
  );
}
