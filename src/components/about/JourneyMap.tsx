"use client";

import { animate, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Coordinates } from "@/content/about";
import { PLANE } from "@/components/plane";
import type { JourneyMapData, ProjectedStop } from "./worldMap";

type Props = JourneyMapData & {
  title: string;
  description: string;
  pass: { flight: string; passenger: string; arrived: string };
};
type Flight = "parked" | "flying" | "landed";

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
  pass,
}: Props) {
  const reduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [flight, setFlight] = useState<Flight>("parked");
  const routeRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);

  const selected = [...homes, ...travels].find((stop) => stop.id === selectedId) ?? null;
  const origin = homes[0];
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
    <figure className="w-full bg-night text-white shadow-[0_30px_60px_-30px_rgba(14,16,20,0.6)]">
      <figcaption className="sr-only">{description}</figcaption>

      {/* Header band */}
      <div className="flex items-center justify-between bg-persian-blue px-5 py-2.5 font-mono text-[11px] tracking-wider uppercase">
        <span>
          Boarding pass<span className="hidden sm:inline"> · {title}</span>
        </span>
        <span>Flight {pass.flight}</span>
      </div>

      {/* Route and passenger details */}
      <div className="grid gap-4 px-5 pt-4 pb-3 sm:grid-cols-[auto_1fr] sm:items-end">
        <div className="flex items-end gap-4">
          <Airport label="From" code={origin.airport} city={origin.place} />
          <div aria-hidden="true" className="mb-5 flex w-20 items-center text-orange">
            <span className="flex-1 border-t border-dashed border-night-muted" />
            <svg viewBox="-12 -12 24 24" className="h-4 w-4 shrink-0">
              <path d={PLANE} fill="currentColor" />
            </svg>
          </div>
          <Airport label="To" code={destination.airport} city={destination.place.split(",")[0]} />
        </div>
        <dl className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-self-end">
          <Field label="Passenger" value={pass.passenger} />
          <Field label="Stops" value={pad(homes.length - 2)} />
          <Field label="Arrived" value={pass.arrived} />
          <Field label="Status" value="Landed" highlight />
        </dl>
      </div>

      {/* Map */}
      <div className="relative border-y border-night-line">
        {/* Hidden from screen readers; the itinerary buttons below are the accessible controls. */}
        <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" aria-hidden="true">
          <path d={landPath} fill="var(--map-land)" stroke="var(--night)" strokeWidth={0.6} />
          <path d={livedPath} fill="var(--map-lived)" stroke="var(--night)" strokeWidth={0.6} />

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
              x={selected.x - 13}
              y={selected.y - 13}
              width={26}
              height={26}
              fill="none"
              stroke="var(--orange)"
              strokeWidth={2}
            />
          )}

          <g ref={planeRef} style={{ visibility: flight === "flying" ? "visible" : "hidden" }}>
            <path d={PLANE} fill="var(--orange)" stroke="var(--night)" strokeWidth={1} transform="scale(1.4)" />
          </g>
        </svg>

        {/* The plane parked off the Pacific coast, near Texas, is the Easter egg's trigger. */}
        {flight !== "flying" && (
          <button
            type="button"
            onClick={fly}
            aria-label="Easter egg: fly the whole journey"
            title="✈"
            className="absolute -translate-x-1/2 -translate-y-1/2 p-1.5 text-orange opacity-80 transition hover:scale-125 hover:opacity-100 focus-visible:opacity-100"
            style={{
              left: `${((destination.x - 60) / width) * 100}%`,
              top: `${((destination.y + 34) / height) * 100}%`,
            }}
          >
            <svg viewBox="-12 -12 24 24" className="h-5 w-5 -rotate-20" aria-hidden="true">
              <path d={PLANE} fill="currentColor" />
            </svg>
          </button>
        )}
      </div>

      {/* Details strip: the selected place, the Easter egg message, or a hint. Fixed height, so nothing jumps. */}
      <div aria-live="polite" className="flex min-h-16 items-center px-5 py-3">
        {selected ? (
          <PlaceDetails stop={selected} />
        ) : flight === "landed" ? (
          <p className="text-sm leading-snug">
            <span className="font-semibold text-orange">✈ You found the Easter egg.</span>{" "}
            <span className="text-night-muted">
              Kuwait → China → Iran → Dubai → Texas: about{" "}
              <span className="font-mono text-white">{totalKm.toLocaleString("en-US")} km</span> of moving to get
              here.
            </span>
          </p>
        ) : (
          <p className="font-mono text-[11px] tracking-wider text-night-muted uppercase">
            Select a stop to see where I&apos;ve been
          </p>
        )}
      </div>

      {/* Itinerary: the places I've lived, in order. */}
      <ol className="grid grid-cols-2 border-t border-night-line sm:grid-cols-5">
        {homes.map((stop, i) => {
          const active = stop.id === selectedId;
          return (
            <li
              key={stop.id}
              className="border-night-line not-last:border-r max-sm:border-b max-sm:last:col-span-2"
            >
              <button
                type="button"
                aria-pressed={active}
                onClick={() => select(stop.id)}
                className={`h-full w-full px-4 py-3 text-left transition-colors ${
                  active ? "bg-white text-night" : "hover:bg-white/5"
                }`}
              >
                <span className="flex items-baseline justify-between font-mono">
                  <span className={`text-[11px] ${active ? "text-persian-blue" : "text-sky"}`}>{pad(i + 1)}</span>
                  <span className="text-base font-bold">{stop.airport}</span>
                </span>
                <span className="block text-sm leading-tight font-semibold">{stop.place.split(",")[0]}</span>
                <span className={`block font-mono text-[10px] ${active ? "text-muted" : "text-night-muted"}`}>
                  {stop.years}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Tear-off stub */}
      <div className="flex items-center gap-5 border-t border-dashed border-night-muted px-5 py-3">
        <p className="flex flex-1 flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
          <span className="mr-1 font-mono text-[11px] tracking-wider text-night-muted uppercase">Also visited</span>
          {travels.map((stop) => {
            const active = stop.id === selectedId;
            return (
              <button
                key={stop.id}
                type="button"
                aria-pressed={active}
                onClick={() => select(stop.id)}
                className={`underline-offset-4 transition-colors hover:text-white hover:underline ${
                  active ? "text-orange underline" : "text-night-muted"
                }`}
              >
                {stop.place}
              </button>
            );
          })}
        </p>
        <Barcode value={`${pass.flight}${origin.airport}${destination.airport}`} />
      </div>
    </figure>
  );
}

function Airport({ label, code, city }: { label: string; code?: string; city: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-wider text-night-muted uppercase">{label}</p>
      <p className="text-4xl leading-none font-bold tracking-tight">{code}</p>
      <p className="mt-1 text-xs text-night-muted">{city}</p>
    </div>
  );
}

function Field({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <dt className="font-mono text-[10px] tracking-wider text-night-muted uppercase">{label}</dt>
      <dd className={`font-mono text-xs font-semibold whitespace-nowrap uppercase ${highlight ? "text-orange" : ""}`}>
        {value}
      </dd>
    </div>
  );
}

/** Decorative barcode; bar widths are derived from the text so it never changes between renders. */
function Barcode({ value }: { value: string }) {
  const bars = [...value].flatMap((char) => {
    const code = char.charCodeAt(0);
    return [1 + (code % 3), 1 + ((code >> 2) % 2)];
  });
  return (
    <div aria-hidden="true" className="hidden h-9 shrink-0 items-stretch sm:flex">
      {bars.map((width, i) => (
        <span key={i} className={i % 2 === 0 ? "bg-white" : ""} style={{ width: width * 1.5 }} />
      ))}
    </div>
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
        stroke="var(--night)"
        strokeWidth={1.5}
      />
    </g>
  );
}

function PlaceDetails({ stop }: { stop: ProjectedStop }) {
  return (
    <div className="flex w-full items-center gap-4">
      {stop.photo ? (
        <Image
          src={stop.photo.src}
          alt={stop.photo.alt}
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-14 w-14 shrink-0 items-center justify-center border border-night-line font-mono text-lg font-bold text-sky"
        >
          {stop.countryCode}
        </div>
      )}
      <div className="min-w-0">
        <p className="leading-tight font-semibold">
          {stop.place}
          <span className="ml-2 font-mono text-[10px] font-normal tracking-wider text-night-muted uppercase">
            {stop.kind === "home" ? stop.years : "Visited"} · {formatCoordinates(stop.coordinates)}
          </span>
        </p>
        {stop.caption && <p className="mt-0.5 text-sm leading-snug text-night-muted">{stop.caption}</p>}
      </div>
    </div>
  );
}
