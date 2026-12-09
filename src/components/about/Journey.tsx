"use client";

import { animate, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Chapter, MapView } from "@/content/about";
import { PLANE } from "@/components/plane";
import { formatCoordinates } from "./format";
import type { JourneyMapData, ProjectedPlace, ViewBox } from "./worldMap";

type Props = { map: JourneyMapData; chapters: Chapter[] };
type Flight = "idle" | "flying" | "landed";

const VIEW_LABEL: Record<MapView, string> = { world: "World", asia: "Asia", gulf: "The Gulf" };
/** Places closer than this (in map units) share one label in the world view. */
const CLUSTER_DISTANCE = 30;

const pad = (n: number) => String(n).padStart(2, "0");

/** Zooms like a camera: the center moves linearly, the scale geometrically. */
function interpolateView(from: ViewBox, to: ViewBox, t: number): ViewBox {
  const w = from[2] * Math.pow(to[2] / from[2], t);
  const h = from[3] * Math.pow(to[3] / from[3], t);
  const cx = from[0] + from[2] / 2 + (to[0] + to[2] / 2 - (from[0] + from[2] / 2)) * t;
  const cy = from[1] + from[3] / 2 + (to[1] + to[3] / 2 - (from[1] + from[3] / 2)) * t;
  return [cx - w / 2, cy - h / 2, w, h];
}

export default function Journey({ map, chapters }: Props) {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [flight, setFlight] = useState<Flight>("idle");

  const svgRef = useRef<SVGSVGElement>(null);
  const boxRef = useRef<ViewBox>(map.views.world);
  const flightRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  const activeIndex = chapters.findIndex((chapter) => chapter.id === activeId);
  const active = activeIndex >= 0 ? chapters[activeIndex] : null;
  const view: MapView = flight === "flying" ? "world" : (active?.view ?? "world");
  const highlighted = new Set(flight === "flying" ? [] : (active?.places ?? []));

  // A route appears once the timeline reaches its chapter, so the journey
  // draws itself in order as you scroll.
  const chapterIndex = (id: string) => chapters.findIndex((chapter) => chapter.id === id);
  const isDrawn = (chapterId: string) => flight !== "idle" || activeIndex >= chapterIndex(chapterId);

  // Places that sit too close together in the world view share one label.
  const clustered = new Set(
    map.places
      .filter((a) => map.places.some((b) => a !== b && Math.hypot(a.x - b.x, a.y - b.y) < CLUSTER_DISTANCE))
      .map((place) => place.id),
  );
  const cluster = map.places.filter((place) => clustered.has(place.id));

  // Keep strokes and markers the same size on screen at every zoom level:
  // --k is map units per screen pixel.
  const applyView = (box: ViewBox) => {
    const svg = svgRef.current;
    if (!svg) return;
    boxRef.current = box;
    svg.setAttribute("viewBox", box.join(" "));
    svg.style.setProperty("--k", String(box[2] / Math.max(svg.clientWidth, 1)));
  };

  // Zoom to the view of the active chapter.
  useEffect(() => {
    const from = boxRef.current;
    const to = map.views[view];
    if (reduceMotion) {
      applyView(to);
      return;
    }
    const controls = animate(0, 1, {
      duration: 1.2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (t) => applyView(interpolateView(from, to, t)),
    });
    return () => controls.stop();
  }, [view, reduceMotion, map.views]);

  // Recompute the on-screen scale when the map is resized.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const observer = new ResizeObserver(() => applyView(boxRef.current));
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  // Follow the chapter crossing a band just below the middle of the screen.
  // This only reads the scroll position; it never moves the page.
  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-chapter]");
    if (!items) return;
    const first = chapters[0].id;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.chapter ?? null;
          if (entry.isIntersecting) {
            setActiveId(id);
            setFlight((current) => (current === "landed" ? "idle" : current));
          } else if (id === first && entry.boundingClientRect.top > (entry.rootBounds?.bottom ?? Infinity)) {
            // Scrolled back above the timeline: show the overview again.
            setActiveId((current) => (current === first ? null : current));
          }
        }
      },
      { rootMargin: "-55% 0px -40% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [chapters]);

  const select = (id: string, element: HTMLElement) => {
    setActiveId(id);
    setFlight("idle");
    // Bring the chapter to the reading band, so the scroll tracking agrees with the click.
    element.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
  };

  // Easter egg: fly every dated move, Dubai (2007) to San Antonio (2020).
  const fly = () => {
    const route = flightRef.current;
    const plane = planeRef.current;
    if (!route || !plane || flight === "flying") return;
    setActiveId(null);
    if (reduceMotion) {
      setFlight("landed");
      return;
    }
    setFlight("flying");
    const total = route.getTotalLength();
    animate(0, 1, {
      duration: 7,
      delay: 0.6,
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

  const placeById = new Map(map.places.map((place) => [place.id, place]));
  const activePlaces = (active?.places ?? []).flatMap((id) => placeById.get(id) ?? []);
  const flightNames = [map.routes[0]?.from, ...map.routes.map((route) => route.to)]
    .map((id) => (id ? placeById.get(id)?.name : undefined))
    .filter(Boolean)
    .join(" → ");

  return (
    <div className="grid gap-x-12 lg:grid-cols-12">
      {/* Map: sticky, so it stays in view while the timeline scrolls past. */}
      <div className="sticky top-[var(--nav-h)] z-10 -mx-6 self-start border-b border-line bg-bg px-6 pt-3 pb-4 md:-mx-12 md:px-12 lg:top-[calc(var(--nav-h)+2.5rem)] lg:col-span-7 lg:mx-0 lg:border-b-0 lg:px-0 lg:pt-0">
        <figure>
          <div className="flex items-baseline justify-between border-t border-ink pt-2 font-mono text-[10.5px] tracking-[0.12em] text-muted uppercase">
            <span>Fig. 02 — The journey</span>
            <span>
              View <span className="text-ocean">{VIEW_LABEL[view]}</span>
            </span>
          </div>

          <div className="relative mt-3">
            {/* Hidden from screen readers: the timeline is the accessible version of this map. */}
            <svg
              ref={svgRef}
              viewBox={map.views.world.join(" ")}
              preserveAspectRatio="xMidYMid slice"
              className="block aspect-[2/1] w-full"
              style={{ "--k": 1 } as React.CSSProperties}
              aria-hidden="true"
            >
              <path d={map.landPath} fill="var(--map-land)" style={{ stroke: "var(--bg)", strokeWidth: "calc(0.6px * var(--k))" }} />

              {/* Sharper coastlines around the Gulf for the zoomed-in views. */}
              <rect x={map.detail.box[0]} y={map.detail.box[1]} width={map.detail.box[2]} height={map.detail.box[3]} fill="var(--bg)" />
              <path d={map.detail.d} fill="var(--map-land)" style={{ stroke: "var(--bg)", strokeWidth: "calc(0.6px * var(--k))" }} />

              {map.countries.map((country) => (
                <path
                  key={country.placeId}
                  d={country.d}
                  style={{
                    fill: highlighted.has(country.placeId) ? "var(--map-active)" : "var(--map-lived)",
                    stroke: "var(--bg)",
                    strokeWidth: "calc(0.6px * var(--k))",
                    transition: "fill 0.6s ease",
                  }}
                />
              ))}

              {map.routes.map((route) => {
                const drawn = isDrawn(route.chapterId);
                const current = route.chapterId === activeId;
                return (
                  <g key={route.chapterId}>
                    <motion.path
                      d={route.d}
                      fill="none"
                      initial={false}
                      animate={{ pathLength: drawn ? 1 : 0, opacity: drawn ? 1 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 1.3, ease: [0.65, 0, 0.35, 1] }}
                      style={{
                        stroke: current ? "var(--accent)" : "var(--ocean)",
                        strokeWidth: `calc(${current ? 2 : 1.25}px * var(--k))`,
                        strokeLinecap: "round",
                        transition: "stroke 0.4s ease",
                      }}
                    />
                    {current && (
                      <g transform={`translate(${route.mid[0]} ${route.mid[1]})`}>
                        <g style={{ transform: "scale(var(--k))" }}>
                          <MapLabel x={0} y={-8} anchor="middle" color="var(--accent)">
                            {route.year}
                          </MapLabel>
                        </g>
                      </g>
                    )}
                  </g>
                );
              })}
              <path ref={flightRef} d={map.flightPath} fill="none" stroke="none" />

              {map.places.map((place) => (
                <Marker
                  key={place.id}
                  place={place}
                  active={highlighted.has(place.id)}
                  dimmed={highlighted.size > 0 && !highlighted.has(place.id)}
                  showLabel={view !== "world" || !clustered.has(place.id) || highlighted.has(place.id)}
                />
              ))}

              {/* One shared label for the places that overlap in the world view. */}
              {view === "world" && cluster.length > 0 && !cluster.some((place) => highlighted.has(place.id)) && (
                <g
                  transform={`translate(${Math.min(...cluster.map((p) => p.x))} ${Math.max(...cluster.map((p) => p.y))})`}
                >
                  <g style={{ transform: "scale(var(--k))" }}>
                    <MapLabel x={-10} y={16} anchor="end">
                      {cluster.map((place) => place.name).join(" · ")}
                    </MapLabel>
                  </g>
                </g>
              )}

              <g ref={planeRef} style={{ visibility: flight === "flying" ? "visible" : "hidden" }}>
                <g style={{ transform: "scale(var(--k))" }}>
                  <path d={PLANE} fill="var(--accent)" stroke="var(--bg)" strokeWidth={1} />
                </g>
              </g>
            </svg>

            {/* The small plane in the corner is an Easter egg. */}
            {flight !== "flying" && (
              <button
                type="button"
                onClick={fly}
                aria-label="Easter egg: fly every dated move on the map"
                title="Fly the route"
                className="absolute right-0 bottom-0 p-2 text-stone transition hover:text-accent focus-visible:text-accent"
              >
                <svg viewBox="-12 -12 24 24" className="h-4 w-4 -rotate-12" aria-hidden="true">
                  <path d={PLANE} fill="currentColor" />
                </svg>
              </button>
            )}
          </div>

          {/* Caption: what the map is showing right now. */}
          <figcaption className="mt-3 min-h-14 border-t border-line pt-3 lg:min-h-20">
            {flight === "landed" ? (
              <p className="text-sm leading-snug">
                <span className="font-mono text-[10.5px] tracking-[0.12em] text-accent-ink uppercase">You found it · </span>
                {flightNames}. Every dated move, 2007 to 2020.
              </p>
            ) : active ? (
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <p className="text-sm">
                  <span className="mr-3 font-mono text-[10.5px] tracking-[0.12em] text-accent-ink uppercase">
                    {active.period}
                  </span>
                  <span className="font-medium">{active.title}</span>
                </p>
                <p className="hidden font-mono text-[10.5px] tracking-[0.08em] text-ocean uppercase sm:block">
                  {activePlaces.map((place) => (place.precise ? formatCoordinates(place.coordinates) : `${place.name}: country`)).join(" · ")}
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted">Scroll the timeline, or select a chapter, to follow the journey.</p>
            )}
            <Legend />
          </figcaption>
        </figure>
      </div>

      {/* Timeline */}
      <ol ref={listRef} className="mt-6 lg:col-span-5 lg:mt-0 lg:pb-[30vh]">
        {chapters.map((chapter, i) => {
          const isActive = chapter.id === activeId;
          return (
            <li key={chapter.id} data-chapter={chapter.id} className="lg:flex lg:min-h-[42vh] lg:items-center">
              <button
                type="button"
                aria-pressed={isActive}
                onClick={(event) => select(chapter.id, event.currentTarget)}
                className="group relative grid w-full grid-cols-[2.75rem_1fr] border-t border-line py-7 pr-2 text-left md:grid-cols-[3.5rem_1fr]"
              >
                {/* The orange rule that marks the chapter in view. */}
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-editorial group-aria-pressed:scale-x-100"
                />
                <span
                  className={`pt-1 font-mono text-xs transition-colors ${isActive ? "text-accent-ink" : "text-muted"}`}
                >
                  {pad(i + 1)}
                </span>
                <span>
                  <span className="block font-mono text-[10.5px] tracking-[0.12em] text-ocean uppercase">
                    {chapter.period}
                  </span>
                  <span
                    className={`mt-2 block font-serif text-3xl leading-tight tracking-tight transition-colors duration-500 md:text-4xl ${
                      isActive ? "text-ink" : "text-muted group-hover:text-ink"
                    }`}
                  >
                    {chapter.title}
                  </span>
                  <span className="mt-3 block max-w-[42ch] text-[15px] leading-relaxed text-muted">{chapter.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function MapLabel({
  x,
  y,
  anchor,
  color = "var(--ink)",
  children,
}: {
  x: number;
  y: number;
  anchor: "start" | "middle" | "end";
  color?: string;
  children: React.ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="middle"
      style={{
        fill: color,
        stroke: "var(--bg)",
        strokeWidth: 3,
        strokeLinejoin: "round",
        paintOrder: "stroke",
        fontFamily: "var(--font-mono)",
        fontSize: 10.5,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
      }}
    >
      {children}
    </text>
  );
}

const LABEL_OFFSET = {
  left: { x: -10, y: 0, anchor: "end" },
  right: { x: 10, y: 0, anchor: "start" },
  top: { x: 0, y: -13, anchor: "middle" },
  bottom: { x: 0, y: 14, anchor: "middle" },
} as const;

/** A square marker: filled for a city, hollow for a country without a named city. */
function Marker({
  place,
  active,
  dimmed,
  showLabel,
}: {
  place: ProjectedPlace;
  active: boolean;
  dimmed: boolean;
  showLabel: boolean;
}) {
  const color = active ? "var(--accent)" : "var(--ocean)";
  const label = LABEL_OFFSET[place.label];
  return (
    <g
      transform={`translate(${place.x} ${place.y})`}
      style={{ opacity: dimmed ? 0.4 : 1, transition: "opacity 0.5s ease" }}
    >
      <g style={{ transform: "scale(var(--k))" }}>
        {active && (
          <rect className="marker-ping" x={-4.5} y={-4.5} width={9} height={9} fill="none" stroke="var(--accent)" strokeWidth={1} />
        )}
        <rect
          x={-4.5}
          y={-4.5}
          width={9}
          height={9}
          style={{ fill: place.precise ? color : "var(--bg)", stroke: color, strokeWidth: 1.75, transition: "fill 0.4s, stroke 0.4s" }}
        />
        {showLabel && (
          <MapLabel x={label.x} y={label.y} anchor={label.anchor} color={active ? "var(--ink)" : "var(--muted)"}>
            {place.name}
          </MapLabel>
        )}
      </g>
    </g>
  );
}

function Legend() {
  return (
    <ul className="mt-3 hidden flex-wrap gap-x-5 gap-y-1 font-mono text-[10px] tracking-[0.1em] text-muted uppercase lg:flex">
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="h-2 w-2 bg-ocean" /> City
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="h-2 w-2 border-[1.5px] border-ocean" /> Country, no city shown
      </li>
      <li className="flex items-center gap-2">
        <span aria-hidden="true" className="h-px w-4 bg-ocean" /> Move with known dates
      </li>
    </ul>
  );
}
