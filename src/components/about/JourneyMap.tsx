"use client";

import { animate, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Coordinates } from "@/content/about";
import type { JourneyMapData, ProjectedStop } from "./worldMap";

type Props = JourneyMapData & { title: string; description: string };
type Flight = "parked" | "flying" | "landed";

/** Airplane silhouette centered on 0,0 and pointing east (+x). */
const PLANE =
  "M11 0C11-1 10-1.5 9-1.5H3L-3-9h-2.5l4 7.5H-7l-2-3h-2l1.5 4.5L-11 4.5h2l2-3h5.5l-4 7.5H-3l6-7.5h6c1 0 2-.5 2-1.5Z";

const pad = (n: number) => String(n).padStart(2, "0");

/** [lon, lat] → "29.37°N 47.98°E" */
function formatCoordinates([lon, lat]: Coordinates) {
  return `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"} ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? "E" : "W"}`;
}

export default function JourneyMap({
  width,
  height,
  landPath,
  livedPath,
  arcs,
  routePath,
  totalKm,
  homes,
  travels,
  title,
  description,
}: Props) {
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [flight, setFlight] = useState<Flight>("parked");
  const routeRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);

  const selected = [...homes, ...travels].find((stop) => stop.id === selectedId) ?? null;
  const destination = homes[homes.length - 1];

  const select = (id: string) => {
    setFlight((current) => (current === "landed" ? "parked" : current));
    setSelectedId((current) => (current === id ? null : id));
  };

  // Easter egg: fly the plane along the whole journey, Kuwait to Texas.
  const fly = () => {
    const route = routeRef.current;
    const plane = planeRef.current;
    if (!route || !plane || flight === "flying") return;

    setSelectedId(null);
    if (reduceMotion) {
      setFlight("landed");
      return;
    }

    setFlight("flying");
    const total = route.getTotalLength();
    animate(0, 1, {
      duration: 7,
      ease: "easeInOut",
      onUpdate: (progress) => {
        const at = progress * total;
        const point = route.getPointAtLength(at);
        const behind = route.getPointAtLength(Math.max(at - 1, 0));
        const ahead = route.getPointAtLength(Math.min(at + 1, total));
        const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
        plane.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      },
      onComplete: () => setFlight("landed"),
    });
  };

  return (
    <figure className="w-full border border-ink bg-bg">
      <figcaption className="flex items-center justify-between border-b border-ink px-4 py-2 font-mono text-[11px] tracking-wider uppercase">
        <span>
          <span className="text-persian-red">Fig. 1</span> — {title}
        </span>
        <span className="text-muted">
          {homes.length} homes · {travels.length} trips
        </span>
        <span className="sr-only">{description}</span>
      </figcaption>

      <div className="relative px-2 pt-2">
        {/* Hidden from screen readers; the itinerary buttons below are the accessible controls. */}
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" aria-hidden="true">
          <path d={landPath} fill="var(--map-land)" stroke="var(--bg)" strokeWidth={0.6} />
          <path d={livedPath} fill="var(--map-lived)" stroke="var(--bg)" strokeWidth={0.6} />

          {arcs.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              fill="none"
              stroke="var(--map-route)"
              strokeWidth={2.5}
              initial={{ pathLength: reduceMotion ? 1 : 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.8, ease: "easeInOut" }}
            />
          ))}
          <path ref={routeRef} d={routePath} fill="none" stroke="none" />

          {travels.map((stop) => (
            <Pin key={stop.id} stop={stop} size={7} color="var(--map-visited)" onSelect={select} />
          ))}
          {homes.map((stop) => (
            <Pin key={stop.id} stop={stop} size={11} color="var(--map-home)" onSelect={select} />
          ))}

          {selected && (
            <rect
              x={selected.x - 12}
              y={selected.y - 12}
              width={24}
              height={24}
              fill="none"
              stroke="var(--ink)"
              strokeWidth={1.5}
            />
          )}

          <g ref={planeRef} style={{ visibility: flight === "flying" ? "visible" : "hidden" }}>
            <path d={PLANE} fill="var(--persian-red)" stroke="var(--bg)" strokeWidth={1} transform="scale(1.3)" />
          </g>
        </svg>

        {/* The plane parked off the Pacific coast, near Texas, is the Easter egg's trigger. */}
        {flight !== "flying" && (
          <button
            type="button"
            onClick={fly}
            aria-label="Easter egg: fly the whole journey"
            title="✈"
            className="absolute -translate-x-1/2 -translate-y-1/2 p-1 opacity-70 transition hover:scale-125 hover:opacity-100 focus-visible:opacity-100"
            style={{
              left: `${((destination.x - 48) / width) * 100}%`,
              top: `${((destination.y + 30) / height) * 100}%`,
            }}
          >
            <svg viewBox="-12 -12 24 24" className="h-4 w-4 -rotate-20" aria-hidden="true">
              <path d={PLANE} fill="var(--persian-red)" />
            </svg>
          </button>
        )}

        <div aria-live="polite" className="px-2 pb-2 md:absolute md:bottom-3 md:left-3 md:w-72 md:p-0">
          {selected ? (
            <PlaceCard stop={selected} />
          ) : flight === "landed" ? (
            <LandedCard totalKm={totalKm} />
          ) : (
            <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
              Select a stop to see where I&apos;ve been
            </p>
          )}
        </div>
      </div>

      {/* Itinerary: the places I've lived, in order. */}
      <ol className="grid grid-cols-2 border-t border-ink sm:grid-cols-5">
        {homes.map((stop, i) => {
          const active = stop.id === selectedId;
          return (
            <li key={stop.id} className="border-line not-last:border-r max-sm:border-b">
              <button
                type="button"
                aria-pressed={active}
                onClick={() => select(stop.id)}
                className={`h-full w-full px-3 py-2.5 text-left transition-colors ${
                  active ? "bg-ink text-bg" : "hover:bg-paper"
                }`}
              >
                <span className={`font-mono text-[11px] ${active ? "text-bg" : "text-persian-red"}`}>
                  {pad(i + 1)}
                </span>
                <span className="block text-sm leading-tight font-semibold">{stop.place.split(",")[0]}</span>
                <span className={`block font-mono text-[10px] ${active ? "text-bg/70" : "text-muted"}`}>
                  {stop.years}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-ink px-3 py-2.5">
        <span className="mr-2 font-mono text-[11px] tracking-wider text-muted uppercase">Also visited</span>
        {travels.map((stop) => {
          const active = stop.id === selectedId;
          return (
            <button
              key={stop.id}
              type="button"
              aria-pressed={active}
              onClick={() => select(stop.id)}
              className={`border px-2 py-0.5 text-xs transition-colors ${
                active ? "border-forest bg-forest text-bg" : "border-line hover:border-forest hover:text-forest"
              }`}
            >
              {stop.place}
            </button>
          );
        })}
      </div>
    </figure>
  );
}

function Pin({
  stop,
  size,
  color,
  onSelect,
}: {
  stop: ProjectedStop;
  size: number;
  color: string;
  onSelect: (id: string) => void;
}) {
  return (
    <g className="cursor-pointer" onClick={() => onSelect(stop.id)}>
      {/* Larger invisible square so small pins are easy to click. */}
      <rect x={stop.x - size} y={stop.y - size} width={size * 2} height={size * 2} fill="transparent" />
      <rect
        x={stop.x - size / 2}
        y={stop.y - size / 2}
        width={size}
        height={size}
        fill={color}
        stroke="var(--bg)"
        strokeWidth={1.5}
      />
    </g>
  );
}

function PlaceCard({ stop }: { stop: ProjectedStop }) {
  const accent = stop.kind === "home" ? "border-l-persian-blue" : "border-l-forest";
  return (
    <div className={`flex gap-3 border border-ink border-l-4 bg-bg p-3 ${accent}`}>
      {stop.photo ? (
        <Image
          src={stop.photo.src}
          alt={stop.photo.alt}
          width={64}
          height={64}
          className="h-16 w-16 shrink-0 object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-16 w-16 shrink-0 items-center justify-center bg-paper font-mono text-xl font-bold text-persian-blue"
        >
          {stop.countryCode}
        </div>
      )}
      <div className="min-w-0">
        <p className="leading-tight font-semibold">{stop.place}</p>
        <p className="font-mono text-[10px] text-muted uppercase">
          {stop.kind === "home" ? stop.years : "Visited"} · {formatCoordinates(stop.coordinates)}
        </p>
        {stop.caption && <p className="mt-1 text-sm leading-snug text-muted">{stop.caption}</p>}
      </div>
    </div>
  );
}

function LandedCard({ totalKm }: { totalKm: number }) {
  return (
    <div className="border border-ink border-l-4 border-l-orange bg-bg p-3">
      <p className="font-semibold">✈ You found the Easter egg.</p>
      <p className="mt-1 text-sm leading-snug text-muted">
        Kuwait → China → Iran → Dubai → Texas: about{" "}
        <span className="font-mono font-semibold text-persian-red">{totalKm.toLocaleString("en-US")} km</span> of
        moving to get here.
      </p>
    </div>
  );
}
