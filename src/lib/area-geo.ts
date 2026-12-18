// Distances between towns on the service-area map (src/data/area-map.json), in map units.
// Used only to order "jobs nearby" on area pages: closest first. Never shown as miles.
import data from "@/data/area-map.json";
import { projects, type Project } from "@/lib/projects";

type Point = { x: number; y: number };
const towns = data.towns as { town: string; state: string; region: string; x: number; y: number }[];

export const basePoint: Point = data.base;
export const townPoint = (town: string | null, state: string | null): Point | null =>
  towns.find((t) => t.town === town && t.state === state) ?? null;

/** Middle of the region's towns on the map; the base when the region has none. */
export function regionPoint(region: string): Point {
  const list = towns.filter((t) => t.region === region);
  if (!list.length) return basePoint;
  return { x: list.reduce((s, t) => s + t.x, 0) / list.length, y: list.reduce((s, t) => s + t.y, 0) / list.length };
}

/** The n project pages closest to a point, leaving out the ones `skip` matches. */
export function projectsNear(point: Point, skip: (p: Project) => boolean, n = 3): Project[] {
  return projects
    .filter((p) => !skip(p))
    .map((p) => ({ p, at: townPoint(p.town, p.state) }))
    .filter((x): x is { p: Project; at: Point } => x.at !== null)
    .sort((a, b) => Math.hypot(a.at.x - point.x, a.at.y - point.y) - Math.hypot(b.at.x - point.x, b.at.y - point.y))
    .slice(0, n)
    .map((x) => x.p);
}
