// Builds the service-area map: county outlines (US Census data via us-atlas) and one dot per town
// where a job was done. Dots sit on the town center, never on a client's address.
// Output: src/data/area-map.json. Usage: node scripts/build-area-map.mjs
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { geoMercator, geoPath } from "d3-geo";
import { feature, mesh } from "topojson-client";

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, "..");
const us = require("us-atlas/counties-10m.json");
const projects = JSON.parse(await readFile(path.join(siteRoot, "src", "data", "projects.json"), "utf8")).projects;

const townCenters = JSON.parse(await readFile(path.join(here, "town-centers.json"), "utf8"));

const W = 640;
const H = 600;
const PAD = 56;

// Town centers [lat, lon]. A town from projects.json that is missing here stops the build.
const COORDS = {
  "Warrington, PA": [40.2493, -75.1341],
  "Chestnut Hill, Philadelphia, PA": [40.0764, -75.2072],
  "Northeast Philadelphia, PA": [40.0583, -75.046],
  "South Philadelphia, PA": [39.9209, -75.1697],
  "Center City, Philadelphia, PA": [39.9526, -75.1652],
  "Mt. Airy, Philadelphia, PA": [40.0601, -75.1899],
  "West Philadelphia, PA": [39.9566, -75.2177],
  "Wynnefield, Philadelphia, PA": [39.9934, -75.2313],
  "Fishtown, Philadelphia, PA": [39.9723, -75.1304],
  "Kensington, Philadelphia, PA": [39.993, -75.1218],
  "Ardmore, PA": [40.0068, -75.2855],
  "Ambler, PA": [40.1546, -75.2216],
  "Lafayette Hill, PA": [40.0888, -75.2538],
  "King of Prussia, PA": [40.0893, -75.396],
  "Collegeville, PA": [40.1857, -75.4516],
  "Malvern, PA": [40.0362, -75.5138],
  "Chester Springs, PA": [40.0929, -75.6291],
  "Phoenixville, PA": [40.1304, -75.5149],
  "Darby, PA": [39.9184, -75.2591],
  "Chadds Ford, PA": [39.8718, -75.5916],
  "Springfield, PA": [39.9307, -75.3202],
  "Ewing, NJ": [40.2698, -74.7999],
  "Montgomery Township, NJ": [40.4226, -74.6835],
  "Hamilton, NJ": [40.2071, -74.6741],
  "Hillsborough, NJ": [40.4776, -74.6268],
  "West Windsor, NJ": [40.2987, -74.6188],
  "Trenton, NJ": [40.2171, -74.7429],
  "Bellmawr, NJ": [39.8676, -75.0946],
  "Collingswood, NJ": [39.9182, -75.0713],
  "Berlin, NJ": [39.7912, -74.9291],
  "Pennsauken, NJ": [39.9562, -75.0579],
  "Willingboro, NJ": [40.0279, -74.8691],
};
const BASE = { name: "Southampton, PA", at: [40.1746, -75.0438] };

// Counties with at least one job (FIPS): Bucks, Montgomery, Philadelphia, Delaware, Chester;
// Mercer, Somerset, Camden, Burlington.
// Hunterdon, NJ (34019) has no job yet: it sits between Bucks and Somerset, and Seva asked to show it
// as covered (2026-12-09). Roman confirms.
// 34015 Gloucester, NJ: six jobs in the 2024-2025 photos (Woodbury, Glassboro, Mickleton...), added 2026-12-11.
const SERVED = new Set(["42017", "42091", "42101", "42045", "42029", "34021", "34035", "34007", "34005", "34019", "34015"]);

// Region names on the map, placed by hand so they stay clear of the dots.
const LABELS = [
  { region: "bucks-county-pa", lines: ["Bucks County"], at: [40.345, -75.1] },
  { region: "montgomery-county-pa", lines: ["Montgomery", "County"], at: [40.235, -75.33] },
  { region: "philadelphia-pa", lines: ["Philadelphia"], at: [40.025, -75.115] },
  { region: "main-line-chester-county-pa", lines: ["Main Line &", "Chester County"], at: [39.975, -75.52] },
  { region: "delaware-county-pa", lines: ["Delaware", "County"], at: [39.875, -75.385] },
  { region: "south-jersey", lines: ["South Jersey"], at: [39.875, -74.93] },
  { region: "princeton-trenton-nj", lines: ["Princeton &", "Trenton"], at: [40.36, -74.76] },
];

const towns = new Map();
for (const p of projects) {
  if (!p.region || !p.town) continue;
  const key = `${p.town}, ${p.state}`;
  // Towns of the second photo batch (2024-2025) come from scripts/town-centers.json.
  COORDS[key] ??= townCenters[key]?.center;
  if (!COORDS[key]) throw new Error(`build-area-map: no coordinates for "${key}" (${p.id})`);
  const t = towns.get(key) ?? { town: p.town, state: p.state, region: p.region, jobs: 0 };
  t.jobs += 1;
  towns.set(key, t);
}

const lonLat = ([lat, lon]) => [lon, lat];
const frame = {
  type: "MultiPoint",
  coordinates: [...[...towns.keys()].map((k) => lonLat(COORDS[k])), lonLat(BASE.at)],
};
const projection = geoMercator()
  .fitExtent([[PAD, PAD], [W - PAD, H - PAD]], frame)
  .clipExtent([[-8, -8], [W + 8, H + 8]]);
const draw = geoPath(projection);
const round = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10));
const pt = (at) => projection(lonLat(at)).map((n) => Math.round(n * 10) / 10);

const counties = feature(us, us.objects.counties)
  .features.filter((f) => ["42", "34", "10", "24", "36"].includes(String(f.id).slice(0, 2)))
  .map((f) => ({ id: String(f.id), d: draw(f) }))
  .filter((c) => c.d)
  .map((c) => ({ d: round(c.d), ...(SERVED.has(c.id) ? { served: true } : {}) }));

// The Pennsylvania / New Jersey line is the Delaware River.
const river = round(draw(mesh(us, us.objects.states, (a, b) => new Set([String(a.id), String(b.id)]).size === 2 && [a.id, b.id].map(String).sort().join() === "34,42")) ?? "");

const out = {
  width: W,
  height: H,
  counties,
  river,
  towns: [...towns.entries()].map(([key, t]) => {
    const [x, y] = pt(COORDS[key]);
    return { ...t, x, y };
  }),
  base: { name: BASE.name, x: pt(BASE.at)[0], y: pt(BASE.at)[1] },
  labels: LABELS.map((l) => ({ region: l.region, lines: l.lines, x: pt(l.at)[0], y: pt(l.at)[1] })),
};
await writeFile(path.join(siteRoot, "src", "data", "area-map.json"), JSON.stringify(out) + "\n");
console.log(`area map: ${counties.length} counties (${counties.filter((c) => c.served).length} served), ${out.towns.length} towns, ${Math.round(JSON.stringify(out).length / 1024)} KB`);
