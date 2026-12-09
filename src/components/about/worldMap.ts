// Projects the world map, the places, and the routes to SVG coordinates.
// Runs only on the server (at build time), so d3-geo and the map data are
// never sent to the browser. Only the finished path strings are.
import { geoCentroid, geoNaturalEarth1, geoPath, type GeoProjection } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import world110 from "world-atlas/countries-110m.json";
import world50 from "world-atlas/countries-50m.json";
import type { Chapter, Coordinates, MapView, Place } from "@/content/about";

/** [x, y, width, height] in map units. */
export type ViewBox = [number, number, number, number];

export type ProjectedPlace = Place & {
  x: number;
  y: number;
  /** True for a city with exact coordinates; false for a country-level place. */
  precise: boolean;
  coordinates: Coordinates;
};

export type MapRoute = {
  /** The chapter this move belongs to. */
  chapterId: string;
  from: string;
  to: string;
  year: string;
  d: string;
  /** The middle of the curve, where the year label sits. */
  mid: [number, number];
};

export type JourneyMapData = {
  width: number;
  height: number;
  landPath: string;
  /** Higher-detail coastlines for the Gulf, drawn over landPath so the zoomed-in view stays crisp. */
  detail: { box: ViewBox; d: string };
  /** The outline of each country I've lived in, keyed by place id. */
  countries: { placeId: string; d: string }[];
  places: ProjectedPlace[];
  routes: MapRoute[];
  /** All dated routes joined in order, for the airplane to follow. */
  flightPath: string;
  views: Record<MapView, ViewBox>;
};

type Box = { west: number; east: number; south: number; north: number };
type Countries = FeatureCollection<Geometry, { name: string }>;

const WIDTH = 1000;
/** Every view has the same shape as the map frame, so zooming never stretches. */
const VIEW_ASPECT = 2;

/** What each zoom level shows, in degrees. */
const VIEWS: Record<MapView, Box> = {
  world: { west: -122, east: 126, south: 6, north: 58 },
  asia: { west: 40, east: 116, south: 20, north: 44 },
  gulf: { west: 45.5, east: 58.5, south: 23.5, north: 35 },
};

/** The area drawn with 50m (more detailed) coastlines: just enough to fill the Gulf view. */
const DETAIL: Box = { west: 38, east: 66, south: 19, north: 40 };

const round = (n: number) => Math.round(n * 10) / 10;

function countriesOf(world: unknown): Countries {
  const topology = world as Topology<{ countries: GeometryCollection<{ name: string }> }>;
  const all = feature(topology, topology.objects.countries) as Countries;
  return { ...all, features: all.features.filter((f) => f.properties.name !== "Antarctica") };
}

/** The pixel bounds of a lon/lat box, sampled along its edges (meridians curve in Natural Earth). */
function projectBox(projection: GeoProjection, box: Box) {
  const xs: number[] = [];
  const ys: number[] = [];
  for (let t = 0; t <= 1; t += 0.1) {
    const lon = box.west + (box.east - box.west) * t;
    const lat = box.south + (box.north - box.south) * t;
    for (const point of [
      [lon, box.south],
      [lon, box.north],
      [box.west, lat],
      [box.east, lat],
    ] as Coordinates[]) {
      const p = projection(point);
      if (p) {
        xs.push(p[0]);
        ys.push(p[1]);
      }
    }
  }
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
}

/** Grows a box to the frame's shape around its center, and keeps it inside the map. */
function fitView(projection: GeoProjection, box: Box, height: number): ViewBox {
  const { x0, y0, x1, y1 } = projectBox(projection, box);
  let w = x1 - x0;
  let h = y1 - y0;
  if (w / h < VIEW_ASPECT) w = h * VIEW_ASPECT;
  else h = w / VIEW_ASPECT;
  const x = Math.min(Math.max((x0 + x1) / 2 - w / 2, 0), WIDTH - w);
  const y = Math.min(Math.max((y0 + y1) / 2 - h / 2, 0), height - h);
  return [round(x), round(y), round(w), round(h)];
}

/**
 * A curved line from a to b, like a flight path. Short hops bow to the left
 * of the direction of travel, so a there-and-back pair (Dubai → Iran → Dubai)
 * draws two separate curves. Long flights always bow north.
 */
function arc(a: ProjectedPlace, b: ProjectedPlace) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const distance = Math.hypot(dx, dy);
  const long = distance > 150;
  let nx = dy / distance;
  let ny = -dx / distance;
  if (long && ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const bow = distance * (long ? 0.26 : 0.4);
  const cx = (a.x + b.x) / 2 + nx * bow;
  const cy = (a.y + b.y) / 2 + ny * bow;
  return {
    d: `M${a.x},${a.y} Q${round(cx)},${round(cy)} ${b.x},${b.y}`,
    mid: [round((a.x + 2 * cx + b.x) / 4), round((a.y + 2 * cy + b.y) / 4)] as [number, number],
  };
}

export function getJourneyMap(placeList: Place[], chapters: Chapter[]): JourneyMapData {
  const coarse = countriesOf(world110);
  const fine = countriesOf(world50);

  const projection = geoNaturalEarth1().fitWidth(WIDTH, { type: "Sphere" });
  const path = geoPath(projection).digits(1);
  const height = Math.ceil(path.bounds({ type: "Sphere" })[1][1]);

  const views: Record<MapView, ViewBox> = {
    world: fitView(projection, VIEWS.world, height),
    asia: fitView(projection, VIEWS.asia, height),
    gulf: fitView(projection, VIEWS.gulf, height),
  };

  // A path generator that drops everything outside a rectangle, so no view
  // ships land it can never show.
  const clippedPath = ([x, y, w, h]: ViewBox) =>
    geoPath(
      geoNaturalEarth1()
        .scale(projection.scale())
        .translate(projection.translate())
        .clipExtent([
          [x, y],
          [x + w, y + h],
        ]),
    ).digits(1);

  // Detailed coastlines only around the Gulf, where the map zooms in closest.
  const { x0, y0, x1, y1 } = projectBox(projection, DETAIL);
  const detailBox: ViewBox = [round(x0), round(y0), round(x1 - x0), round(y1 - y0)];

  const inDetail = ([lon, lat]: Coordinates) =>
    lon > DETAIL.west && lon < DETAIL.east && lat > DETAIL.south && lat < DETAIL.north;

  const findCountry = (source: Countries, name: string): Feature<Geometry, { name: string }> => {
    const country = source.features.find((f) => f.properties.name === name);
    if (!country) throw new Error(`Country "${name}" is not in world-atlas`);
    return country;
  };

  const countries: JourneyMapData["countries"] = [];
  const places: ProjectedPlace[] = placeList.map((place) => {
    const outline = findCountry(coarse, place.atlasCountry);
    const center = geoCentroid(outline) as Coordinates;
    // Small countries near the Gulf use the detailed outline.
    const source = inDetail(center) ? fine : coarse;
    countries.push({ placeId: place.id, d: path(findCountry(source, place.atlasCountry)) ?? "" });

    const coordinates = place.coordinates ?? (geoCentroid(findCountry(source, place.atlasCountry)) as Coordinates);
    const point = projection(coordinates);
    if (!point) throw new Error(`Cannot project place "${place.id}"`);
    return {
      ...place,
      coordinates,
      precise: Boolean(place.coordinates),
      x: round(point[0]),
      y: round(point[1]),
    };
  });

  const byId = new Map(places.map((place) => [place.id, place]));
  const routes: MapRoute[] = chapters.flatMap((chapter) => {
    if (!chapter.route) return [];
    const from = byId.get(chapter.route.from);
    const to = byId.get(chapter.route.to);
    if (!from || !to) throw new Error(`Route in chapter "${chapter.id}" names an unknown place`);
    return [{ chapterId: chapter.id, ...chapter.route, ...arc(from, to) }];
  });

  const flightPath = routes.map((route, i) => (i === 0 ? route.d : route.d.replace(/^M[^Q]+/, ""))).join(" ");

  return {
    width: WIDTH,
    height,
    landPath: clippedPath(views.world)(coarse) ?? "",
    detail: { box: detailBox, d: clippedPath(detailBox)(fine) ?? "" },
    countries,
    places,
    routes,
    flightPath,
    views,
  };
}
