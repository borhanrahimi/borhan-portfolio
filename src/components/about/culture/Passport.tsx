"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { MailIcon } from "@/components/ui/icons";
import { passport } from "@/content/about";
import { countries, countryVars, type Country } from "@/content/countries";
import { links } from "@/content/site";

/** Each stamp's shape and tilt, so the page looks hand-stamped rather than printed. */
const STAMP_STYLE: Record<
  Country["id"],
  { shape: "circle" | "octagon" | "rect"; tilt: number }
> = {
  kuwait: { shape: "circle", tilt: -9 },
  iran: { shape: "octagon", tilt: 6 },
  uae: { shape: "rect", tilt: -4 },
  china: { shape: "circle", tilt: 10 },
  us: { shape: "rect", tilt: -7 },
};

const octagon = (cx: number, cy: number, r: number) =>
  Array.from({ length: 8 }, (_, i) => {
    const angle = Math.PI / 8 + (i * Math.PI) / 4;
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");

/** One entry stamp, drawn in the country's text-safe color for the current theme. */
function Stamp({ country }: { country: Country }) {
  const { shape } = STAMP_STYLE[country.id];
  return (
    <svg
      viewBox="0 0 140 140"
      role="img"
      aria-label={`${country.name} stamp, ${country.years}`}
      className="h-full w-full"
    >
      <g fill="none" stroke="currentColor">
        {shape === "circle" && (
          <>
            <circle cx="70" cy="70" r="64" strokeWidth="3.5" />
            <circle
              cx="70"
              cy="70"
              r="55"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          </>
        )}
        {shape === "octagon" && (
          <>
            <polygon points={octagon(70, 70, 66)} strokeWidth="3.5" />
            <polygon points={octagon(70, 70, 56)} strokeWidth="1.2" />
          </>
        )}
        {shape === "rect" && (
          <>
            <rect
              x="8"
              y="22"
              width="124"
              height="96"
              rx="6"
              strokeWidth="3.5"
            />
            <rect
              x="15"
              y="29"
              width="110"
              height="82"
              rx="3"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          </>
        )}
      </g>
      <g fill="currentColor" textAnchor="middle" fontFamily="inherit">
        <text x="70" y="50" fontSize="9" letterSpacing="2" fontWeight="600">
          {country.name.toUpperCase()}
        </text>
        <text x="70" y="84" fontSize="34" fontWeight="800" letterSpacing="1">
          {country.code}
        </text>
        <text x="70" y="102" fontSize="8.5" letterSpacing="1">
          {country.years.toUpperCase()}
        </text>
      </g>
    </svg>
  );
}

/**
 * The passport Easter egg (ADR 0017). A modal <dialog>: Escape closes it and focus
 * stays inside while it is open. The stamps land one by one, unless reduced motion
 * is preferred.
 */
export default function Passport({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      // A click on the backdrop (the dialog element itself, outside the page) closes it.
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
      aria-labelledby="passport-title"
      className="m-auto w-[min(40rem,calc(100%-2rem))] max-w-none bg-transparent p-0 text-ink backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.5, ease: [0.2, 0.7, 0.1, 1] }
          }
          className="border border-line bg-paper p-6 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.5)] sm:p-8"
        >
          {/* The passport's data page header, in English and Persian. */}
          <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.18em] text-muted uppercase">
                {passport.title} · <span lang="fa">{passport.titleNative}</span>
              </p>
              <h2
                id="passport-title"
                className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl"
              >
                {passport.name}
              </h2>
              <p
                lang="fa"
                dir="rtl"
                className="mt-0.5 text-left text-lg text-muted"
              >
                {passport.nameNative}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close passport"
              className="-mt-1 -mr-2 flex h-10 w-10 items-center justify-center text-muted transition-colors hover:text-ink"
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                ×
              </span>
            </button>
          </div>

          {/* The five stamps, landing one after another. */}
          <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {countries.map((country, i) => (
              <motion.li
                key={country.id}
                style={countryVars(country)}
                className="country-scope aspect-square text-country"
                initial={{ opacity: 0, scale: 1.8, rotate: 0 }}
                animate={{
                  opacity: 0.92,
                  scale: 1,
                  rotate: STAMP_STYLE[country.id].tilt,
                }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : {
                        delay: 0.35 + i * 0.22,
                        type: "spring",
                        stiffness: 420,
                        damping: 18,
                        mass: 0.7,
                      }
                }
              >
                <Stamp country={country} />
              </motion.li>
            ))}
          </ul>

          <div className="mt-6 border-t border-line pt-5">
            <p className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.16em] uppercase">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-500"
              />
              {passport.complete} · {countries.length} / {countries.length}
            </p>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-muted">
              {passport.message}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={`mailto:${links.email}`}
                className="inline-flex items-center gap-2.5 bg-ink px-4 py-3 text-[15px] font-medium tracking-tight text-bg transition-colors hover:bg-ink/80"
              >
                <MailIcon className="h-4 w-4" />
                {passport.cta}
              </a>
              <button
                type="button"
                onClick={onClose}
                className="border border-line px-4 py-3 text-[15px] font-medium tracking-tight transition-colors hover:border-ink"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
