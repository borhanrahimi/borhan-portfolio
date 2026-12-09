// Projects the world map and journey stops to SVG coordinates.
// Runs only on the server (at build time), so d3-geo and the map data are
// never sent to the browser. Only the finished path strings are.
import { geoDistance, geoNaturalEarth1, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import type { Coordinates, JourneyStop } from "@/content/about";

export type ProjectedStop = JourneyStop & { x: number; y: number };

export type JourneyMapData = {
  width: number;
  height: number;
  landPath: string;
  livedPath: string;
  arcs: string[];
  /** All arcs joined into one path, for the airplane to follow. */
  routePath: string;
  /** Great-circle distance of the whole journey, rounded to the nearest 1,000 km. */
  totalKm: number;
  homes: ProjectedStop[];
  travels: ProjectedStop[];
};

const WIDTH = 960;
const EARTH_RADIUS_KM = 6371;

/** Country names as they appear in world-atlas. */
const LIVED_COUNTRIES = new Set([
  "Kuwait",
  "China",
  "Iran",
  "United Arab Emirates",
  "United States of America",
]);

type CountryFeature = Feature<Geometry, { name: string }>;

const round = (n: number) => Math.round(n * 10) / 10;

/**
 * A curved line from a to b, like a flight path. Long trips and eastward
 * trips bow upward; short westward trips bow downward, so a there-and-back
 * pair (Kuwait → China → Iran) doesn't draw on top of itself.
 */
function arcBetween(a: ProjectedStop, b: ProjectedStop): string {
  const distance = Math.hypot(b.x - a.x, b.y - a.y);
  const bowUp = distance > 300 || b.x >= a.x;
  const midX = (a.x + b.x) / 2;
  const midY = (a.y + b.y) / 2 + (bowUp ? -1 : 1) * distance * 0.35;
  return `M${a.x},${a.y} Q${round(midX)},${round(midY)} ${b.x},${b.y}`;
}

export function getJourneyMap(homeStops: JourneyStop[], travelStops: JourneyStop[]): JourneyMapData {
  const topology = world as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
  const all = feature(topology, topology.objects.countries) as FeatureCollection<Geometry, { name: string }>;

  const countries: CountryFeature[] = all.features.filter((f) => f.properties.name !== "Antarctica");
  const visible: FeatureCollection<Geometry, { name: string }> = { type: "FeatureCollection", features: countries };

  const projection = geoNaturalEarth1().fitWidth(WIDTH, visible);
  const path = geoPath(projection).digits(1);
  const [, [, bottom]] = path.bounds(visible);

  const lived: FeatureCollection<Geometry, { name: string }> = {
    type: "FeatureCollection",
    features: countries.filter((f) => LIVED_COUNTRIES.has(f.properties.name)),
  };

  const project = (stop: JourneyStop): ProjectedStop => {
    const point = projection(stop.coordinates as Coordinates);
    if (!point) throw new Error(`Cannot project journey stop "${stop.id}"`);
    return { ...stop, x: round(point[0]), y: round(point[1]) };
  };

  const homes = homeStops.map(project);
  const travels = travelStops.map(project);

  const arcs = homes.slice(1).map((stop, i) => arcBetween(homes[i], stop));
  const routePath = arcs.map((arc, i) => (i === 0 ? arc : arc.replace(/^M[^Q]+/, ""))).join(" ");

  const radians = homeStops
    .slice(1)
    .reduce((sum, stop, i) => sum + geoDistance(homeStops[i].coordinates, stop.coordinates), 0);
  const totalKm = Math.round((radians * EARTH_RADIUS_KM) / 1000) * 1000;

  return {
    width: WIDTH,
    height: Math.ceil(bottom),
    landPath: path(visible) ?? "",
    livedPath: path(lived) ?? "",
    arcs,
    routePath,
    totalKm,
    homes,
    travels,
  };
}
