import type { Coordinates } from "@/content/about";

/** [lon, lat] → "25.20°N 55.27°E" */
export function formatCoordinates([lon, lat]: Coordinates) {
  return `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"} ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? "E" : "W"}`;
}
