"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { countries, countryVars, type CountryId } from "@/content/countries";

/**
 * Kuwait — Iran — UAE — China — United States, as tabs. Arrow keys, Home, and
 * End move between countries (the WAI-ARIA tabs pattern, selection follows focus).
 */
export default function CountrySelector({
  selected,
  onSelect,
  panelId,
  visited,
}: {
  selected: CountryId;
  onSelect: (id: CountryId) => void;
  panelId: string;
  /** Countries already opened: each gets a small stamp mark (the passport Easter egg). */
  visited: CountryId[];
}) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  // Easter egg: a small plane flies from the country you leave to the one you open.
  const [flight, setFlight] = useState<FlightPlan | null>(null);

  const go = (next: number) => {
    const from = countries.findIndex((country) => country.id === selected);
    const center = (i: number) => {
      const tab = tabs.current[i];
      return tab ? tab.offsetLeft + tab.offsetWidth / 2 : 0;
    };
    if (next !== from && !reduceMotion) {
      setFlight((last) => ({
        id: (last?.id ?? 0) + 1,
        from: center(from),
        to: center(next),
        country: next,
      }));
    }
    onSelect(countries[next].id);
  };

  const move = (index: number) => {
    const next = (index + countries.length) % countries.length;
    go(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: countries.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      move(keys[event.key]);
    }
  };

  return (
    <div className="relative">
      {flight && <Flight key={flight.id} plan={flight} onLanded={setFlight} />}
      <div
        role="tablist"
        aria-label="Countries that shaped me"
        // Five columns, each topped by a line in its country's color.
        className="grid grid-cols-5 gap-2 sm:gap-6"
      >
        {countries.map((country, i) => {
          const isSelected = country.id === selected;
          return (
            <button
              key={country.id}
              ref={(element) => {
                tabs.current[i] = element;
              }}
              type="button"
              role="tab"
              id={`country-tab-${country.id}`}
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => go(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
              style={countryVars(country)}
              className="country-scope group relative min-w-0 pt-3 pb-4 text-left focus-visible:outline-offset-2 sm:pt-3.5"
            >
              {/* Every country's line; the selected one is drawn thicker. */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-country-art"
              />
              {isSelected && (
                <motion.span
                  aria-hidden="true"
                  layoutId="country-marker"
                  transition={{ type: "spring", stiffness: 320, damping: 34 }}
                  className="absolute inset-x-0 -top-px h-1 bg-country-art"
                />
              )}
              <span
                className={`block truncate text-[13px] font-medium tracking-tight transition-colors duration-300 sm:text-[15px] ${
                  isSelected ? "text-country" : "text-ink"
                }`}
              >
                <span className="sm:hidden">{country.shortName}</span>
                <span className="max-sm:hidden">{country.name}</span>
                {/* A tiny stamp once this country is in the passport. */}
                {visited.includes(country.id) && (
                  <span
                    aria-hidden="true"
                    className="ml-1.5 inline-block size-1.5 rounded-full bg-country-art align-middle ring-2 ring-country-art/25"
                  />
                )}
              </span>
              <span className="mt-0.5 hidden truncate text-xs text-muted sm:block">
                {country.role}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

type FlightPlan = { id: number; from: number; to: number; country: number };

/**
 * One flight along an arc over the country lines, leaving a contrail that fades
 * once the plane lands. Positions are pixels from the left of the selector.
 */
function Flight({
  plan,
  onLanded,
}: {
  plan: FlightPlan;
  /** The state setter: stable, so the flight never restarts on a re-render. */
  onLanded: (plan: null) => void;
}) {
  const { from, to } = plan;
  const distance = Math.abs(to - from);
  const direction = to > from ? 1 : -1;
  const lift = Math.min(44, 16 + distance * 0.05);

  const progress = useMotionValue(0);
  const fade = useMotionValue(1);
  const x = useTransform(progress, (p) => from + (to - from) * p);
  const y = useTransform(progress, (p) => -4 * lift * p * (1 - p));
  // Nose up on take-off, level at the top, nose down on landing.
  const rotate = useTransform(
    progress,
    (p) =>
      (direction * Math.atan2(-4 * lift * (1 - 2 * p), distance || 1) * 180) /
      Math.PI,
  );

  useEffect(() => {
    let landing: ReturnType<typeof animate> | undefined;
    const flying = animate(progress, 1, {
      duration: 0.6 + distance / 1500,
      ease: "easeInOut",
      onComplete: () => {
        landing = animate(fade, 0, {
          duration: 0.6,
          onComplete: () => onLanded(null),
        });
      },
    });
    return () => {
      flying.stop();
      landing?.stop();
    };
  }, [progress, fade, distance, onLanded]);

  const country = countries[plan.country];
  return (
    <motion.div
      aria-hidden="true"
      style={{ ...countryVars(country), opacity: fade }}
      className="country-scope pointer-events-none absolute inset-x-0 top-0 z-10 text-country"
    >
      <svg className="absolute top-0 left-0 h-px w-full overflow-visible">
        <motion.path
          d={`M ${from} 0 Q ${(from + to) / 2} ${-2 * lift} ${to} 0`}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.25}
          strokeLinecap="round"
          opacity={0.45}
          style={{ pathLength: progress }}
        />
      </svg>
      <motion.div
        style={{ x, y, rotate }}
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
      >
        <svg
          viewBox="0 0 24 24"
          className={`size-5 ${direction < 0 ? "-scale-x-100" : ""}`}
          fill="currentColor"
        >
          <path d="M22 12c0-.8-.7-1.2-1.6-1.2H15L9.2 3H7.2l2.9 7.8H5L3.3 8.2H2l.9 3.8-.9 3.8h1.3L5 13.2h5.1L7.2 21h2L15 13.2h5.4c.9 0 1.6-.4 1.6-1.2z" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
