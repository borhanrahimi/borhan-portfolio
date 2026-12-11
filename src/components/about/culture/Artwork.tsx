"use client";

import { motion, type Variants } from "framer-motion";
import { useId } from "react";
import type { CountryId } from "@/content/countries";

/*
 * Custom illustrations for the cultural journey (ADR 0011). Every drawing is
 * 400 × 480 and uses only theme colors:
 *   ART  the selected country's color (--country-art)
 *   INK  the page's text color, for fine outlines
 *   tint(n) the country color mixed into the background, n percent
 * so each one works in light and dark mode without separate artwork.
 */

const ART = "var(--country-art)";
const INK = "var(--ink)";
const BG = "var(--bg)";
const tint = (percent: number) =>
  `color-mix(in oklab, var(--country-art) ${percent}%, var(--bg))`;

/** Each layer rises into place a moment after the one behind it. */
const layer: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.2, 0.7, 0.1, 1] },
  },
};
const Layer = ({ children }: { children: React.ReactNode }) => (
  <motion.g variants={layer}>{children}</motion.g>
);

export const artworkVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

/** An eight-point star (two overlapping squares), the basic unit of Persian tile work. */
function star(cx: number, cy: number, r: number) {
  const square = (rotation: number) =>
    Array.from({ length: 4 }, (_, i) => {
      const angle = rotation + (i * Math.PI) / 2;
      return `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`;
    }).join(" ");
  return [square(Math.PI / 4), square(0)];
}

// ------------------------------------------------------------------ Kuwait

function Kuwait({ id }: { id: string }) {
  return (
    <>
      <defs>
        {/* The towers' spheres are covered in small discs. */}
        <pattern
          id={`${id}-discs`}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <rect width="9" height="9" fill={tint(22)} />
          <circle cx="4.5" cy="4.5" r="1.9" fill={ART} />
        </pattern>
      </defs>
      <Layer>
        <circle cx="282" cy="168" r="74" fill={tint(16)} />
      </Layer>
      <Layer>
        {/* Kuwait Towers: two towers with spheres, and a needle. */}
        <line
          x1="196"
          y1="58"
          x2="196"
          y2="380"
          stroke={INK}
          strokeWidth="2.5"
        />
        <circle
          cx="196"
          cy="196"
          r="44"
          fill={`url(#${id}-discs)`}
          stroke={ART}
          strokeWidth="2"
        />
        <circle cx="196" cy="114" r="19" fill={ART} />
        <line
          x1="134"
          y1="214"
          x2="134"
          y2="380"
          stroke={INK}
          strokeWidth="2.5"
        />
        <circle
          cx="134"
          cy="262"
          r="30"
          fill={`url(#${id}-discs)`}
          stroke={ART}
          strokeWidth="2"
        />
        <line
          x1="246"
          y1="238"
          x2="246"
          y2="380"
          stroke={INK}
          strokeWidth="1.5"
        />
      </Layer>
      <Layer>
        <path
          d="M0 362 C80 334 142 346 204 358 S322 332 400 348 V480 H0Z"
          fill={tint(28)}
        />
      </Layer>
      <Layer>
        <path
          d="M0 404 C92 382 162 398 242 388 S352 372 400 392 V480 H0Z"
          fill={tint(55)}
        />
      </Layer>
      <Layer>
        <path
          d="M0 442 C102 420 198 446 282 432 S372 426 400 436 V480 H0Z"
          fill={ART}
        />
      </Layer>
    </>
  );
}

// -------------------------------------------------------------------- Iran

const outerArch =
  "M88 444 V232 C88 152 148 112 200 68 C252 112 312 152 312 232 V444 Z";
const innerArch =
  "M126 444 V248 C126 184 170 152 200 120 C230 152 274 184 274 248 V444 Z";

function Iran({ id }: { id: string }) {
  const [a, b] = star(20, 20, 13);
  return (
    <>
      <defs>
        {/* Eight-point stars, joined at their tips like a girih tile field. */}
        <pattern
          id={`${id}-tiles`}
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <rect width="40" height="40" fill={tint(12)} />
          <polygon points={a} fill="none" stroke={ART} strokeWidth="1.1" />
          <polygon points={b} fill="none" stroke={ART} strokeWidth="1.1" />
          <circle cx="20" cy="20" r="3" fill={ART} />
          <path
            d="M0 0 L7 7 M40 0 L33 7 M0 40 L7 33 M40 40 L33 33"
            stroke={ART}
            strokeWidth="1.1"
          />
        </pattern>
      </defs>
      <Layer>
        {/* The iwan: a rectangular frame around the arch. */}
        <rect
          x="52"
          y="36"
          width="296"
          height="408"
          fill="none"
          stroke={INK}
          strokeOpacity="0.35"
        />
        <rect
          x="64"
          y="48"
          width="272"
          height="396"
          fill="none"
          stroke={ART}
          strokeWidth="1"
        />
      </Layer>
      <Layer>
        <path d={outerArch} fill={tint(10)} stroke={ART} strokeWidth="2" />
        {/* Stars in the spandrels, between the arch and the frame. */}
        {[
          [96, 88],
          [304, 88],
        ].map(([x, y]) => {
          const [p, q] = star(x, y, 14);
          return (
            <g key={x}>
              <polygon points={p} fill={ART} />
              <polygon points={q} fill={ART} />
            </g>
          );
        })}
      </Layer>
      <Layer>
        <path
          d={innerArch}
          fill={`url(#${id}-tiles)`}
          stroke={ART}
          strokeWidth="2.5"
        />
        <circle cx="200" cy="96" r="4" fill={ART} />
      </Layer>
      <Layer>
        <line
          x1="40"
          y1="444"
          x2="360"
          y2="444"
          stroke={INK}
          strokeWidth="1.5"
        />
        <line
          x1="64"
          y1="456"
          x2="336"
          y2="456"
          stroke={INK}
          strokeOpacity="0.35"
        />
      </Layer>
    </>
  );
}

// --------------------------------------------------------------------- UAE

const towers = [
  [36, 44, 262],
  [84, 30, 312],
  [118, 46, 214],
  [236, 40, 236],
  [280, 54, 280],
  [338, 30, 326],
];
const spire =
  "M172 440 V340 H180 V262 H187 V192 H193 V132 H197.5 L200 36 L202.5 132 H207 V192 H213 V262 H220 V340 H228 V440 Z";

function Uae({ id }: { id: string }) {
  return (
    <>
      <defs>
        {/* Floor lines on the glass towers. */}
        <pattern
          id={`${id}-floors`}
          width="8"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <rect width="8" height="9" fill={tint(12)} />
          <line
            x1="0"
            y1="8.5"
            x2="8"
            y2="8.5"
            stroke={ART}
            strokeOpacity="0.45"
          />
        </pattern>
      </defs>
      <Layer>
        <circle cx="112" cy="146" r="56" fill={tint(16)} />
      </Layer>
      <Layer>
        {towers.map(([x, w, top]) => (
          <rect
            key={x}
            x={x}
            y={top}
            width={w}
            height={440 - top}
            fill={`url(#${id}-floors)`}
            stroke={INK}
            strokeOpacity="0.4"
          />
        ))}
      </Layer>
      <Layer>
        <path d={spire} fill={ART} />
        <line
          x1="200"
          y1="36"
          x2="200"
          y2="14"
          stroke={ART}
          strokeWidth="1.5"
        />
      </Layer>
      <Layer>
        <line
          x1="20"
          y1="440"
          x2="380"
          y2="440"
          stroke={INK}
          strokeWidth="1.5"
        />
        {[452, 462, 472].map((y, i) => (
          <line
            key={y}
            x1={60 + i * 24}
            y1={y}
            x2={340 - i * 24}
            y2={y}
            stroke={ART}
            strokeOpacity={0.5 - i * 0.12}
          />
        ))}
      </Layer>
    </>
  );
}

// ------------------------------------------------------------------- China

/** One pagoda roof: a flat ridge with eaves that sweep up at both ends. */
function roof(y: number, w: number) {
  const l = 200 - w / 2;
  const r = 200 + w / 2;
  return `M${l - 12} ${y - 10} Q${l + 2} ${y + 2} ${l + 18} ${y} H${r - 18} Q${r - 2} ${y + 2} ${r + 12} ${y - 10} L${r - 16} ${y - 24} H${l + 16} Z`;
}
const tiers = [
  [352, 168],
  [296, 134],
  [244, 104],
  [196, 78],
];

function China({ id }: { id: string }) {
  return (
    <>
      <defs>
        {/* A window lattice: squares inside squares. */}
        <pattern
          id={`${id}-lattice`}
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="26"
            height="26"
            fill="none"
            stroke={ART}
            strokeOpacity="0.35"
          />
          <rect
            x="7"
            y="7"
            width="12"
            height="12"
            fill="none"
            stroke={ART}
            strokeOpacity="0.35"
          />
          <path
            d="M0 13 H7 M19 13 H26 M13 0 V7 M13 19 V26"
            stroke={ART}
            strokeOpacity="0.35"
          />
        </pattern>
      </defs>
      <Layer>
        <rect
          x="40"
          y="40"
          width="320"
          height="400"
          fill={`url(#${id}-lattice)`}
        />
      </Layer>
      <Layer>
        {/* The moon gate: a round opening in the lattice wall. */}
        <circle
          cx="200"
          cy="250"
          r="138"
          fill={BG}
          stroke={ART}
          strokeWidth="2.5"
        />
        <circle cx="200" cy="250" r="126" fill={tint(8)} />
      </Layer>
      <Layer>
        <rect
          x="150"
          y="352"
          width="100"
          height="22"
          fill={BG}
          stroke={INK}
          strokeOpacity="0.6"
        />
        {tiers.map(([y, w], i) => (
          <g key={y}>
            {i > 0 && (
              <rect
                x={200 - w * 0.3}
                y={y}
                width={w * 0.6}
                height={tiers[i - 1][0] - y - 24}
                fill={BG}
                stroke={INK}
                strokeOpacity="0.6"
              />
            )}
            <path d={roof(y, w)} fill={ART} />
          </g>
        ))}
        <line
          x1="200"
          y1="172"
          x2="200"
          y2="134"
          stroke={ART}
          strokeWidth="2"
        />
        <circle cx="200" cy="150" r="4" fill={ART} />
        <circle cx="200" cy="138" r="3" fill={ART} />
      </Layer>
      <Layer>
        <line
          x1="40"
          y1="440"
          x2="360"
          y2="440"
          stroke={INK}
          strokeWidth="1.5"
        />
      </Layer>
    </>
  );
}

// ----------------------------------------------------------- United States

const pod = "M174 116 H226 L236 132 L226 150 H174 L164 132 Z";

function UnitedStates({ id }: { id: string }) {
  return (
    <>
      <defs>
        {/* A modernist curtain wall: mullions and floor lines. */}
        <pattern
          id={`${id}-facade`}
          width="18"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <rect width="18" height="26" fill={tint(10)} />
          <path d="M17.5 0 V26 M0 25.5 H18" stroke={ART} strokeOpacity="0.4" />
        </pattern>
      </defs>
      <Layer>
        <circle
          cx="200"
          cy="212"
          r="118"
          fill="none"
          stroke={tint(35)}
          strokeWidth="1.5"
        />
        <circle cx="200" cy="212" r="84" fill="none" stroke={tint(22)} />
      </Layer>
      <Layer>
        <rect
          x="36"
          y="186"
          width="126"
          height="254"
          fill={`url(#${id}-facade)`}
          stroke={INK}
          strokeOpacity="0.4"
        />
        <rect
          x="252"
          y="140"
          width="112"
          height="300"
          fill={`url(#${id}-facade)`}
          stroke={INK}
          strokeOpacity="0.4"
        />
        <rect x="252" y="140" width="112" height="20" fill={tint(30)} />
      </Layer>
      <Layer>
        {/* A slender observation tower, after San Antonio's skyline. */}
        <path d="M191 440 L196 150 H204 L209 440 Z" fill={ART} />
        <path d={pod} fill={ART} />
        <line
          x1="166"
          y1="132"
          x2="234"
          y2="132"
          stroke={BG}
          strokeWidth="1.5"
        />
        <line x1="200" y1="116" x2="200" y2="52" stroke={ART} strokeWidth="2" />
      </Layer>
      <Layer>
        <line
          x1="20"
          y1="440"
          x2="380"
          y2="440"
          stroke={INK}
          strokeWidth="1.5"
        />
      </Layer>
    </>
  );
}

const DRAWINGS: Record<CountryId, (props: { id: string }) => React.ReactNode> =
  {
    kuwait: Kuwait,
    iran: Iran,
    uae: Uae,
    china: China,
    us: UnitedStates,
  };

/** The illustration for one country, drawn layer by layer when it appears. */
export default function Artwork({
  country,
  label,
}: {
  country: CountryId;
  label: string;
}) {
  // Pattern ids must be unique on the page.
  const id = useId().replace(/:/g, "");
  const Drawing = DRAWINGS[country];
  return (
    <motion.svg
      viewBox="0 0 400 480"
      role="img"
      aria-label={label}
      className="block h-full w-full"
      variants={artworkVariants}
      initial="hidden"
      animate="show"
    >
      <Drawing id={`${id}-${country}`} />
    </motion.svg>
  );
}
