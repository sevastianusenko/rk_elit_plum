// Builds src/data/projects.json from two sources:
//   - plan/captions/*.json : what each photo shows (written by looking at the photos, facts only)
//   - META below           : page slug, title, service, town and region for each job
// Town and region come from photo GPS (plan/PROJECTS.md) and stay ASSUMED until Roman confirms them.
// Roman's answers go into ROMAN below; nothing is shown for a job until he answers.
// Usage: node scripts/build-projects.mjs   then   npm run photos

import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, "..");
const capDir = path.resolve(siteRoot, "..", "plan", "captions");
const storyDir = path.resolve(siteRoot, "..", "plan", "stories");

const PHILLY = "philadelphia-pa";
const MONT = "montgomery-county-pa";
const MAIN = "main-line-chester-county-pa";
const DEL = "delaware-county-pa";
const SJ = "south-jersey";
const PT = "princeton-trenton-nj";

// [id, page slug (without town), title, service, also, town, state, region, month, house, summary override]
const META = [
  // batch 1
  ["J17", "cast-iron-stack-replacement", "Rusted cast iron stack replaced with PVC", "cast-iron-pipe-replacement", [], "Ewing", "NJ", PT, "2026-06", "Brick basement"],
  ["J23", "cast-iron-drain-replacement", "Rotted cast iron drain under the floor replaced with PVC", "cast-iron-pipe-replacement", ["leak-repair"], "Darby", "PA", DEL, "2026-07"],
  ["J39", "cast-iron-stack-replacement", "Cracked cast iron stack replaced inside the wall", "cast-iron-pipe-replacement", [], "Chestnut Hill, Philadelphia", "PA", PHILLY, "2026-08", "Stone house, plaster walls"],
  ["J53", "cast-iron-stack-replacement", "Cracked cast iron stack replaced from the basement up", "cast-iron-pipe-replacement", [], "Ardmore", "PA", MONT, "2026-09", "Stone foundation, plaster walls"],
  ["J79", "cast-iron-stack-replacement", "Cast iron stack and cleanout replaced in a block basement", "cast-iron-pipe-replacement", [], "Bellmawr", "NJ", SJ, "2026-11", "Block basement"],
  ["J21", "clog-trap-and-faucet-repairs", "Hair clog pulled, trap and two faucets replaced in one visit", "drain-clog-repair", ["faucet-replacement"], "Montgomery Township", "NJ", PT, "2026-06"],
  ["J37", "tub-drum-trap-replacement", "Old brass drum trap under the tub replaced with PVC", "drain-clog-repair", ["leak-repair"], "Ambler", "PA", MONT, "2026-08"],
  ["J2", "bathroom-faucet-replacement", "Bathroom faucet and shutoff valves replaced", "faucet-replacement", [], "Chadds Ford", "PA", DEL, "2026-04"],
  ["J64", "bathroom-faucet-replacement", "Corroded bathroom faucet replaced", "faucet-replacement", [], "Chestnut Hill, Philadelphia", "PA", PHILLY, "2026-11"],
  ["J84", "pedestal-sink-faucet-and-trap-replacement", "Pedestal sink faucet, trap and shutoffs replaced", "faucet-replacement", ["leak-repair"], "Collingswood", "NJ", SJ, "2026-12", "", "The old dark faucet with porcelain cross handles came off the pedestal sink. A matte black faucet and a black push-down drain went on. Underneath, the chrome trap was replaced with a PVC P-trap, and the right shutoff with a new BrassCraft angle stop."],
  // batch 4: short jobs, two photos each (J70 left out: before and after show different floors)
  ["J5", "toilet-flange-repair", "Rusted toilet flange fixed with a repair ring", "toilet-flange-replacement", [], "Malvern", "PA", MAIN, "2026-04"],
  ["J8", "cast-iron-stack-replacement", "Rusted cast iron stack replaced with PVC in the basement", "cast-iron-pipe-replacement", [], "Malvern", "PA", MAIN, "2026-05", "Block basement"],
  ["J12", "gate-valve-replacement", "Old gate valve cut out, ball valve installed", "main-water-shut-off-valve-replacement", [], "Northeast Philadelphia", "PA", PHILLY, "2026-05"],
  ["J15", "main-shut-off-valve-replacement", "Main shut-off gate valve replaced with a ball valve", "main-water-shut-off-valve-replacement", [], "South Philadelphia", "PA", PHILLY, "2026-05", "Stone basement"],
  ["J30", "toilet-flange-replacement", "Toilet flange replaced on a hex tile floor", "toilet-flange-replacement", [], "Center City, Philadelphia", "PA", PHILLY, "2026-08"],
  ["J31", "tub-drain-replacement", "Brass tub drain replaced with PVC from below", "leak-repair", [], "Collingswood", "NJ", SJ, "2026-08"],
  ["J32", "kitchen-faucet-replacement", "Kitchen faucet replaced with a pull-down faucet", "faucet-replacement", [], "Hamilton", "NJ", PT, "2026-08"],
  ["J35", "steel-drain-pipe-replacement", "Old steel pipe section replaced with PVC", "pipe-replacement", [], "Collingswood", "NJ", SJ, "2026-08", "Block basement"],
  ["J48", "kitchen-faucet-replacement", "Kitchen faucet replaced with a chrome pull-down faucet", "faucet-replacement", [], "Warrington", "PA", "bucks-county-pa", "2026-09"],
  ["J54", "valve-replacement", "Old valve on a copper line replaced with a ball valve", "main-water-shut-off-valve-replacement", [], "Darby", "PA", DEL, "2026-09"],
  ["J57", "garbage-disposal-replacement", "Corroded garbage disposal replaced", "garbage-disposal-installation", [], "Berlin", "NJ", SJ, "2026-10"],
  ["J71", "toilet-flange-replacement", "Toilet flange replaced with a stainless steel ring", "toilet-flange-replacement", [], "Mt. Airy, Philadelphia", "PA", PHILLY, "2026-11"],
  ["J74", "toilet-supply-valve-replacement", "Toilet supply valve and line replaced", "toilet-repair", [], "Springfield", "PA", DEL, "2026-11"],
  // batch 2
  ["J9", "bathroom-sink-drain-replacement", "Rotted bathroom sink drain replaced", "leak-repair", [], "Chester Springs", "PA", MAIN, "2026-05"],
  ["J28", "kitchen-sink-trap-replacement", "Corroded kitchen sink trap replaced at the disposal", "kitchen-sink-leak-repair", [], "West Philadelphia", "PA", PHILLY, "2026-07"],
  ["J76", "kitchen-faucet-and-sink-drain-replacement", "Kitchen faucet and sink drain parts replaced", "faucet-replacement", ["kitchen-sink-leak-repair"], "Hillsborough", "NJ", PT, "2026-11"],
  ["J85", "toilet-valve-and-vanity-trap-replacement", "Toilet shut-off and corroded vanity trap replaced", "leak-repair", ["toilet-repair"], "Lafayette Hill", "PA", MONT, "2026-12"],
  ["J38", "tub-waste-and-overflow-replacement", "Old brass tub overflow replaced", "leak-repair", [], "Chestnut Hill, Philadelphia", "PA", PHILLY, "2026-08"],
  ["J20", "basement-valve-replacement", "Corroded valves by the electrical panel replaced", "main-water-shut-off-valve-replacement", [], "South Philadelphia", "PA", PHILLY, "2026-06", "Stone and brick basement"],
  ["J42", "water-meter-valve-replacement", "Both gate valves at the water meter replaced with ball valves", "main-water-shut-off-valve-replacement", [], "West Windsor", "NJ", PT, "2026-08", "Block basement"],
  ["J18", "outdoor-copper-line-replacement", "Split copper line at the outdoor backflow replaced", "outdoor-faucet-replacement", ["burst-pipe-repair"], "West Windsor", "NJ", PT, "2026-06", "Stucco exterior", "At the outdoor backflow device, the short copper piece between the tee and the device had split lengthwise, and the tall riser beside it was green along most of its length. Both were replaced with new copper and press fittings, and the existing Watts device and hose faucet went back on."],
  ["J26", "outdoor-faucet-replacement", "Outdoor faucet in a stone wall replaced", "outdoor-faucet-replacement", [], "Wynnefield, Philadelphia", "PA", PHILLY, "2026-07", "Stone exterior wall"],
  ["J50", "outdoor-faucet-replacement", "Leaking outdoor faucet replaced, shut-off added inside", "outdoor-faucet-replacement", [], "Trenton", "NJ", PT, "2026-09"],
  // batch 3
  ["J73", "outdoor-faucet-and-shut-off-replacement", "Outdoor faucet replaced, old galvanized shut-off swapped for copper", "outdoor-faucet-replacement", [], "Pennsauken", "NJ", SJ, "2026-11", "Masonry basement"],
  ["J55", "shower-valve-replacement", "Shower valve replaced through a small opening in the tile", "shower-valve-replacement", [], "Easton", "PA", null, "2026-09"],
  ["J66", "tub-and-shower-trim-replacement", "Tub and shower trim, spout and drain stopper replaced", "shower-valve-replacement", [], "King of Prussia", "PA", MONT, "2026-11"],
  ["J75", "tub-and-shower-valve-replacement", "Two-handle tub valve replaced with PEX from behind the wall", "shower-valve-replacement", ["pipe-replacement"], "Willingboro", "NJ", SJ, "2026-11"],
  ["J25", "sump-pump-and-outdoor-faucet", "Sump pump in a new basin, outdoor faucet replaced", "sump-pump-replacement", ["outdoor-faucet-replacement"], "Mt. Airy, Philadelphia", "PA", PHILLY, "2026-07", "Stone foundation"],
  ["J46", "sump-discharge-and-drain-stack", "Sump discharge and basement drain lines redone in PVC", "sump-pump-replacement", ["pipe-replacement"], "Collingswood", "NJ", SJ, "2026-09", "Block basement", "Above the sump pit, the old rusted metal discharge line came out and PVC went in, with two blue-handle ball valves and a capped tee. On another wall, a new PVC drain stack with wyes and a cleanout ties into the older pipes with rubber couplings."],
  ["J47", "ceiling-drain-and-toilet-flange-repair", "Cracked drain elbow in the ceiling replaced, toilet reset on a new flange", "toilet-flange-replacement", ["leak-repair"], "Fishtown, Philadelphia", "PA", PHILLY, "2026-09"],
  ["J68", "cast-iron-closet-bend-replacement", "Rotted cast iron toilet drain replaced with PVC and a new flange", "toilet-flange-replacement", ["cast-iron-pipe-replacement"], "Kensington, Philadelphia", "PA", PHILLY, "2026-11"],
  ["J78", "washing-machine-valve-replacement", "Washer valves and hoses replaced", "washing-machine-box-installation", [], "Center City, Philadelphia", "PA", PHILLY, "2026-11", "Masonry basement"],
  // batch 5: two short jobs for town pages planned in SITE-STRUCTURE.md
  ["J27", "frost-free-outdoor-faucet-installation", "Frost-free outdoor faucet installed, ball valve added inside", "outdoor-faucet-replacement", [], "Collegeville", "PA", MONT, "2026-07", "Stucco exterior"],
  ["J36", "toilet-flange-and-toilet-installation", "New toilet flange and toilet installed", "toilet-repair", ["toilet-flange-replacement"], "Phoenixville", "PA", MAIN, "2026-08"],
  ["J86", "washer-box-faucet-and-valve-replacement", "Washer box, water heater valve and bathroom faucet in one visit", "washing-machine-box-installation", ["faucet-replacement", "main-water-shut-off-valve-replacement"], "Malvern", "PA", MAIN, "2026-12"],
];

// Thumbtack jobs: overrides of the helper's grouping ({title, service, also, slug, summary, house}) and jobs to leave out.
const TT_META = {
  "T-001": { slug: "kohler-toilet-installation", title: "New Kohler two-piece toilet and shut-off valve installed", summary: "With the old toilet out, a mounting kit went onto the closet bolts at the floor drain. A new chrome quarter-turn shut-off and braided supply line went in, and a new Kohler two-piece toilet with a skirted bowl was set over the kit." },
  "T-010": { slug: "electric-tankless-water-heater-installation" },
  "T-014": { slug: "pvc-drain-line-stone-crawlspace" },
  "T-019": { slug: "split-metal-pipe-replacement" },
  "T-023": { slug: "cast-iron-drain-section-replacement" },
  "T-027": { slug: "clogged-tub-drain-cleared" },
  "T-029": { slug: "bathroom-rough-in-pvc-and-pex" },
  "T-034": { slug: "kitchen-sink-rough-in-pvc-and-pex" },
  "T-039": { slug: "commercial-floor-drain-clog" },
  "T-097": { slug: "small-bathroom-toilet-vanity-water-heater", house: "dark wood-look vinyl plank floor, unfinished drywall walls" },
  "T-100": { slug: "drain-and-water-lines-through-ceiling" },
  "T-103": { slug: "kitchen-sink-drain-redone-in-pvc" },
  "T-105": { slug: "heat-pump-water-heater-installation" },
  "T-123": { slug: "wall-chase-water-piping-copper" },
  "T-141": { slug: "cast-iron-pipe-in-trench", summary: "A long trench was dug beside a gravel driveway from the street toward the house. New service weight cast iron pipe was laid in it, each length pushed into the gasketed hub of the next. A thin white line runs alongside it in part of the trench." },
  "T-144": { slug: "electric-water-heater-replacement", summary: "A new electric tank water heater was set in a pan in a laundry closet next to the washer and dryer. Copper risers with press fittings tie the tank to the PEX, with a ball valve on the cold line and a thermal expansion tank on a tee. The pipes were then wrapped in foam." },
  "T-147": { slug: "whole-house-water-treatment-tanks" },
  "T-151": { slug: "copper-water-service-and-meter-pit" },
  "T-156": { slug: "concrete-utility-sink-stone-wall" },
  "T-158": { slug: "powder-room-toilet-and-vanity-stone-house" },
  "T-164": { slug: "shower-valve-replacement-copper" },
  "T-169": { slug: "commercial-restroom-toilet-and-sink" },
  "T-182": { slug: "corroded-galvanized-drain-fittings" },
  "T-184": { slug: "outdoor-hose-bib-stone-wall" },
};
const TT_SKIP = new Set([
  "T-084", // lines marked 1 and 2 may be heating zones, not water supply
  "T-171", // gas-fired water heater: waits on Roman's answer about gas water heaters (QUESTIONS-ROMAN block 2)
]);

// Roman's own words per job, from plan/QUESTIONS-ROMAN.md block 4. Empty until he answers.
const ROMAN = {};
// Jobs whose town and photo permission Roman has confirmed.
const CONFIRMED = new Set();
// Group C (plan/PROJECTS-TRIAGE.md): too thin or a repeat of a stronger job. No page of their own; their photos
// show in "Smaller jobs" galleries on town, region and (stage 4) service pages.
const GALLERY = new Set(["J12", "J54", "J20", "J30", "J32", "J2", "J64", "T-019", "T-027", "T-100", "T-103", "T-164", "T-182", "T-184"]);

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Caption files: client batches are arrays of jobs; Thumbtack files (tt-*.json) are {jobs, skipped}.
const captions = new Map();
for (const f of (await readdir(capDir)).filter((f) => f.endsWith(".json")).sort()) {
  const raw = JSON.parse(await readFile(path.join(capDir, f), "utf8"));
  const thumbtack = f.startsWith("tt-");
  for (const job of Array.isArray(raw) ? raw : raw.jobs) captions.set(job.job, { ...job, thumbtack });
}

// Case studies: group A (plan/stories/a-*.json) and group B (b-*.json, shorter, empty sections skipped), see plan/stories/BRIEF.md):
// four short sections, a facts card, and caption fixes found on a second look at the photos.
const stories = new Map();
for (const f of (await readdir(storyDir).catch(() => [])).filter((f) => /^[ab]-.*\.json$/.test(f)).sort()) {
  for (const s of JSON.parse(await readFile(path.join(storyDir, f), "utf8"))) stories.set(s.id, s);
}
// "Good to know" blocks: general plumbing facts tied to each job's photos (plan/stories/expert.json).
// Roman confirms each before launch; see plan/PROJECTS-TRIAGE.md.
const expert = new Map(
  JSON.parse(await readFile(path.join(storyDir, "expert.json"), "utf8").catch(() => "[]")).map((e) => [e.id, e]),
);
for (const [id, s] of stories) {
  const cap = captions.get(id);
  if (!cap) continue;
  for (const fix of s.caption_fixes ?? []) {
    const ph = cap.photos.find((p) => p.file === fix.file);
    if (ph && fix.caption) ph.caption = fix.caption;
    if (ph && fix.alt) ph.alt = fix.alt;
    if (ph && fix.blur) ph.blur = fix.blur;
  }
}

const srcPath = (cap, file) =>
  cap.folder ? `assets/${cap.folder}/${file}` : cap.thumbtack ? `assets/thumbtack/photos/from-pro/${file}` : `assets/client-photos/${file}`;

const problems = [];
const slugs = new Set();
function uniqueSlug(base) {
  let slug = base;
  for (let n = 2; slugs.has(slug); n++) slug = `${base}-${n}`;
  slugs.add(slug);
  return slug;
}

function buildProject({ id, cap, slug, title, service, also, town, state, region, month, house, summary, minPhotos }) {
  const byFile = new Map(cap.photos.map((p) => [p.file, p]));
  const ordered = [...(cap.order ?? []), ...cap.photos.map((p) => p.file).filter((f) => !(cap.order ?? []).includes(f))]
    .map((f) => byFile.get(f))
    .filter((p) => p && p.usable !== false);
  if (ordered.length < minPhotos) {
    problems.push(`${id}: only ${ordered.length} usable photos`);
    return null;
  }
  const photos = ordered.map((p, i) => ({
    file: p.file,
    src: srcPath(cap, p.file),
    out: `${slug}-${i + 1}.jpg`,
    stage: p.stage,
    caption: p.caption,
    alt: p.alt,
    ...(p.crop && !(p.crop.left === 0 && p.crop.top === 0 && p.crop.width === 1 && p.crop.height === 1) ? { crop: p.crop } : {}),
    ...(p.blur?.length ? { blur: p.blur } : {}),
  }));
  const cover = photos.some((p) => p.file === cap.best_cover) ? cap.best_cover : photos.at(-1)?.file;
  return {
    id,
    slug,
    title,
    service,
    alsoServices: also,
    town,
    state,
    region,
    month,
    summary: summary ?? cap.summary,
    house: house ?? "",
    cover,
    photos,
    source: cap.thumbtack ? "thumbtack" : "client",
    ...(stories.has(id)
      ? (({ problem, found, done, result, highlights }) => ({ story: { problem, found, done, result }, highlights: highlights ?? [] }))(stories.get(id))
      : {}),
    ...(expert.has(id) ? { expert: { heading: expert.get(id).heading, text: expert.get(id).text } }
      : {}),
    roman: ROMAN[id] ?? {},
    confirmed: CONFIRMED.has(id),
    ...(GALLERY.has(id) ? { gallery: true } : {}),
  };
}

// 1. Client photo jobs: town and month from GPS and file dates.
const projects = META.map(([id, base, title, service, also, town, state, region, month, house = "", summary]) => {
  const cap = captions.get(id);
  if (!cap) {
    problems.push(`${id}: no captions`);
    return null;
  }
  const slug = uniqueSlug(`${base}-${slugify(town)}-${state.toLowerCase()}`);
  return buildProject({ id, cap, slug, title, service, also, town, state, region, month, house, summary, minPhotos: 2 });
}).filter(Boolean);

// 2. Thumbtack jobs: no date, no GPS. Town stays empty until Roman says where each one was.
//    TT_META overrides a helper's title/service; TT_SKIP drops a job. Jobs with one photo stay out (too thin for a page).
const loose = [];
for (const cap of [...captions.values()].filter((c) => c.thumbtack)) {
  const o = TT_META[cap.job] ?? {};
  if (TT_SKIP.has(cap.job)) continue;
  const usable = cap.photos.filter((p) => p.usable !== false).length;
  if (usable < 2) {
    loose.push(`${cap.job} (${cap.title})`);
    continue;
  }
  const title = o.title ?? cap.title;
  const slug = uniqueSlug(o.slug ?? slugify(title).split("-").slice(0, 8).join("-"));
  const p = buildProject({
    id: cap.job,
    cap,
    slug,
    title,
    service: o.service ?? (cap.commercial ? "commercial-plumbing" : cap.service),
    also: o.also ?? cap.also ?? [],
    town: null,
    state: null,
    region: null,
    month: null,
    house: o.house ?? cap.house_hints ?? "",
    summary: o.summary,
    minPhotos: 2,
  });
  if (p) projects.push(p);
}

// 3. Second client batch (photos from 2024-2025, plan/captions/batch6-*.json, brief in BRIEF-batch6.md).
//    Town and month come from photo GPS and dates (plan/places-batch6.json, nearest town, ASSUMED until Roman
//    confirms), region from scripts/town-centers.json. Tier "project" with 2+ usable photos gets a page of its own;
//    "small" jobs and single photos go to the "Smaller jobs" galleries. Gas jobs and "skip" stay out.
const places = JSON.parse(await readFile(path.resolve(siteRoot, "..", "plan", "places-batch6.json"), "utf8"));
const townCenters = JSON.parse(await readFile(path.join(here, "town-centers.json"), "utf8"));
// Overrides per job ({title, service, also, slug, summary, house, tier}) and jobs to leave out, after a second look.
const B6_META = {
  // Short page slugs (the town is added). K27, K36: gas shows only in the background (a heater flue, a power-vent
  // heater); the work itself is on water and drain lines.
  K6: { slug: "cast-iron-sump-pump-pvc-discharge" },
  K8: { slug: "stone-wall-bathroom-toilet-and-sinks" },
  K25: { slug: "laundry-tub-clog-and-trap" },
  K27: { slug: "gate-valve-to-ball-valve", gas: false },
  K36: { slug: "pit-pump-removed-and-pit-sealed", gas: false },
  K37: { slug: "rotted-cast-iron-drains-replaced" },
  K38: { slug: "clogged-toilet-bidet-seat" },
  K39: { slug: "toilet-shut-off-valve-replacement" },
  K43: { slug: "patched-cast-iron-drain-replaced" },
  K44: { slug: "toilet-supply-and-stop-replacement" },
  K48: { slug: "small-bathroom-mini-water-heater" },
  K49: { slug: "corroded-tub-drain-and-supply-lines" },
  K59: { slug: "toilet-fill-valve-replacement" },
  K62: { slug: "copper-line-and-flange-repair" },
  K65: { slug: "cast-iron-sewage-pump-replacement" },
  K66: { slug: "two-handle-shower-valve-replacement" },
  K69: { slug: "three-handle-tub-valve-replacement" },
  K73: { slug: "double-vanity-black-faucets" },
  K74: { slug: "cracked-cast-iron-drain-replaced" },
  K75: { slug: "drain-bend-replacement" },
  K77a: { slug: "patched-copper-elbow-and-toilet-stop" },
  K79: { slug: "galvanized-drain-lines-to-pvc-stack" },
  K80: { slug: "split-cast-iron-stack-replacement" },
  K82: { slug: "tub-valve-piping-and-trim-replacement" },
  K83: { slug: "toilet-reset-bolts-and-wax-ring" },
  K84: { slug: "rusted-floor-drain-and-closet-flange" },
  K86: { slug: "utility-sink-trap-replacement" },
  K89: { slug: "main-drain-roots-and-wipes" },
  K93: { slug: "toilet-wax-ring-reset" },
  K98: { slug: "cast-iron-drain-in-wall-and-floor" },
  K99: { slug: "cracked-cast-iron-stack-and-flange" },
  K101: { slug: "water-meter-gate-valve-replacement" },
  K103: { slug: "corroded-copper-water-lines" },
  K108: { slug: "cast-iron-stack-section-in-wall" },
  K110: { slug: "three-handle-tub-valve-replacement" },
  K115: { slug: "kitchen-faucet-and-shut-offs" },
  K117: { slug: "rotted-cast-iron-stack-replacement" },
  K118: { slug: "corroded-tub-valve-replacement" },
  K123a: { slug: "tub-drain-hair-clog" },
  K124: { slug: "cast-iron-stack-to-4-inch-pvc" },
  K130: { slug: "corroded-copper-line-and-ball-valve" },
  K132: { slug: "sewage-pump-replacement" },
  K138: { slug: "cast-iron-laundry-drain-replacement" },
  K140: { slug: "corner-tub-faucet", title: "Faucet work on a corner tub deck" },
  K142: { slug: "cast-iron-drain-wye-replacement" },
  K149: { slug: "cast-iron-drain-under-floor" },
  K151: { slug: "toilet-sewage-backup-cleared" },
  K155: { slug: "broken-toilet-flange-replacement" },
  K158a: { slug: "sink-tailpiece-and-trap" },
  K159: { slug: "three-handle-tub-valve-and-shut-offs" },
  K163: { slug: "split-cast-iron-stack-in-wall" },
  K164: { slug: "cast-iron-drain-in-crawl-space" },
  K167: { slug: "tub-drain-and-overflow-replacement" },
  K170: { slug: "rusted-disposal-removed-sink-drain-rebuilt" },
  K174: { slug: "cast-iron-wye-under-bathroom" },
  K181: { slug: "laundry-sink-faucet-and-copper" },
  K182: { slug: "tub-shower-valve-copper-press" },
  K185: { slug: "two-handle-shower-valve-and-shut-offs" },
  K187: { slug: "water-heater-relief-valve" },
  K189: { slug: "kitchen-faucet-replacement" },
  K194: { slug: "garbage-disposal-replacement" },
  K202: { slug: "electric-water-heater-relief-valve" },
  K206: { slug: "sink-drain-and-trap-replacement" },
  K211: { slug: "alcove-tub-installation" },
};
const B6_SKIP = new Set([
  "K11", "K12", "K28", "K30", "K31", // heating (radiators, boiler): no heating page; question to Roman
  "K56", // black steel pipe with press couplings: could be gas or heating
  "K150", // sewage on the floor, no repair shown; K151 tells the same kind of job
]);
for (const cap of [...captions.values()].filter((c) => c.folder === "client-photos-2")) {
  const o = B6_META[cap.job] ?? {};
  const tier = o.tier ?? cap.tier;
  if (tier === "skip" || (o.gas ?? cap.gas) || B6_SKIP.has(cap.job)) continue;
  const usable = cap.photos.filter((p) => p.usable !== false).length;
  if (!usable) continue;
  const place = places[cap.job] ?? places[cap.job.replace(/[a-z]$/, "")] ?? {};
  const town = place.town ?? null;
  const state = town ? place.state : null;
  const region = town ? (townCenters[`${town}, ${state}`]?.region ?? null) : null;
  // A second look at the photos (plan/stories/a-b6-*.json) may correct the first-look title and summary.
  const st = stories.get(cap.job);
  // An empty fix means "nothing to correct", so it falls through to the first-look text (|| rather than ??).
  const title = o.title ?? (st?.title_fix || cap.title);
  // Up to seven words of the title, without a dangling "with", "and", "a"... at the end.
  const words = slugify(title).split("-").slice(0, 7);
  while (words.length > 2 && ["with", "and", "on", "at", "in", "a", "an", "the", "to", "of", "for", "new", "from", "by"].includes(words.at(-1))) words.pop();
  const base = o.slug ?? words.join("-");
  const slug = uniqueSlug(town ? `${base}-${slugify(town)}-${state.toLowerCase()}` : base);
  const p = buildProject({
    id: cap.job,
    cap,
    slug,
    title,
    service: o.service ?? (cap.commercial ? "commercial-plumbing" : cap.service),
    also: o.also ?? cap.also ?? [],
    town,
    state,
    region,
    month: place.month ?? null,
    house: o.house ?? cap.house_hints ?? "",
    summary: o.summary ?? (st?.summary_fix || undefined),
    minPhotos: 1,
  });
  if (!p) continue;
  if (tier !== "project" || usable < 2) p.gallery = true;
  projects.push(p);
}

await writeFile(path.join(siteRoot, "src", "data", "projects.json"), JSON.stringify({ projects }, null, 2) + "\n");
const tt = projects.filter((p) => p.source === "thumbtack").length;
console.log(`case studies: ${projects.filter((p) => p.story).length}, gallery only: ${projects.filter((p) => p.gallery).length}`);
const thin = projects.filter((p) => !p.story && !p.gallery).map((p) => p.id);
if (thin.length) console.log(`pages without a case study: ${thin.join(", ")}`);
console.log(`${projects.length} projects (${projects.length - tt} with town, ${tt} from Thumbtack without town), ${projects.reduce((n, p) => n + p.photos.length, 0)} photos`);
if (loose.length) console.log(`single-photo Thumbtack jobs left for service pages: ${loose.join("; ")}`);
// A page with no title or summary renders as " in Willingboro, NJ" with an empty meta description.
for (const p of projects) {
  if (!p.title?.trim()) problems.push(`${p.id}: empty title`);
  if (!p.gallery && !p.summary?.trim()) problems.push(`${p.id}: empty summary`);
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
