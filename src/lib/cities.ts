// Regions and town pages (stage 3). Plan: plan/SITE-STRUCTURE.md, "География".
//
// Rule from plan/BUILD-PLAN.md: a town gets a page only when a job with photos was done there.
// Every intro below is written from those jobs (photos, GPS, file dates), nothing else. Towns are ASSUMED
// from GPS until Roman confirms them, so these pages carry the same draft notice as the projects.
//
// Links inside intros use [label](href). Project links go through pj("J5") so a renamed slug cannot break them.
//
// Left out on purpose (see the stage 3 report):
//   princeton-nj    : one photo of one job (J4), no project yet.
// southampton-pa got its page once K73 (2025) came in: it is the base, the page that backs "plumber near me" closest
// to home. northeast-philadelphia-pa groups the Northeast neighborhoods (towns) next to the base (2026-12-18).
// The "What {town} does to plumbing" block waits for Roman's answer on typical failures (QUESTIONS-ROMAN.md).

import { regions } from "@/lib/areas";
import { business } from "@/lib/business";
import { serviceHref } from "@/lib/services";
import { projects, projectsForRegion, smallJobs, type Project } from "@/lib/projects";

// Only jobs with a page of their own: a link to a gallery-only job (group C) fails the build.
const slugById = new Map(projects.map((p) => [p.id, p.slug]));
function pj(id: string) {
  const slug = slugById.get(id);
  if (!slug) throw new Error(`cities.ts: no project page for ${id}`);
  return `/projects/${slug}`;
}
const sv = serviceHref;
const ar = (slug: string) => `/service-areas/${slug}`;

export type RegionPage = {
  slug: string;
  name: string;
  /** Short name used inside sentences: "Delaware County". */
  short: string;
  intro: string[];
};

export type CityPage = {
  slug: string;
  /** Must equal Project.town for the jobs to show up. */
  town: string;
  /** A page for a part of a city: every Project.town it covers (the neighborhoods). Defaults to [town]. */
  towns?: string[];
  state: "PA" | "NJ";
  region: string;
  /** Other town pages, closest first. */
  nearby: string[];
  intro: string[];
};

export const regionPages: RegionPage[] = [
  {
    slug: "bucks-county-pa",
    name: "Bucks County, PA",
    short: "Bucks County",
    intro: [
      `${business.brand} is based in [Southampton](${ar("southampton-pa")}), zip 18966, so Bucks County is the shortest drive we have. Our jobs here run from Southampton and Warrington down to Bensalem and Penndel, and up to Quakertown.`,
      `In Warrington a worn [kitchen faucet came out and a chrome pull-down went in](${pj("J48")}). In Quakertown we replaced a [tub and shower valve from the back of the wall](${pj("K182")}), and in Penndel we [cleared a clogged toilet with a bidet seat](${pj("K38")}).`,
    ],
  },
  {
    slug: "philadelphia-pa",
    name: "Philadelphia, PA",
    short: "Philadelphia",
    intro: [
      "Philadelphia is where most of our photographed jobs are, spread from Northeast Philly down to South Philly and out to Chestnut Hill. A lot of these houses are old: stone and brick basements, cast iron drains, gate valves that no longer close.",
      `Three jobs keep coming back. Toilet flanges: we replaced them in Center City, [Fishtown](${pj("J47")}), [Kensington](${pj("J68")}) and [Mt. Airy](${pj("J71")}). Old gate valves on the water line, [swapped for ball valves](${sv("main-water-shut-off-valve-replacement")}) in [South Philly](${pj("J15")}) and the Northeast. And cast iron that finally cracks, like the [stack inside a plaster wall in Chestnut Hill](${pj("J39")}).`,
    ],
  },
  {
    slug: "montgomery-county-pa",
    name: "Montgomery County, PA",
    short: "Montgomery County",
    intro: [
      `Our Montgomery County jobs run from Ambler and Lafayette Hill out west to King of Prussia and Collegeville. They are a mix: a [cracked cast iron stack in Ardmore](${pj("J53")}) that we replaced from the basement up, an [old brass drum trap under a tub in Ambler](${pj("J37")}), and smaller fixes like a [toilet shut-off and vanity trap in Lafayette Hill](${pj("J85")}).`,
      `Out west, the jobs were a [tub and shower trim swap in King of Prussia](${ar("king-of-prussia-pa")}) and a [frost-free outdoor faucet in Collegeville](${ar("collegeville-pa")}).`,
    ],
  },
  {
    slug: "main-line-chester-county-pa",
    name: "Main Line & Chester County, PA",
    short: "the Main Line and Chester County",
    intro: [
      `Malvern is where we have been back the most in this area: three separate jobs, from a rusted toilet flange to a full laundry hookup. You can see all of them on the [Malvern page](${ar("malvern-pa")}).`,
      `Nearby we set a [new flange and toilet in Phoenixville](${pj("J36")}) and replaced a [bathroom sink drain that had rotted through in Chester Springs](${pj("J9")}).`,
    ],
  },
  {
    slug: "delaware-county-pa",
    name: "Delaware County, PA",
    short: "Delaware County",
    intro: [
      `In Delaware County our jobs with photos are in Darby, Springfield and Chadds Ford. The biggest one was in Darby: a [cast iron drain under the bathroom floor](${pj("J23")}) had rotted, and we replaced it with PVC. A few months later we were back in Darby to swap an old valve on a copper line for a ball valve.`,
      `Down in Chadds Ford it was a [bathroom faucet](${sv("faucet-replacement")}) with new shut-off valves, and in Springfield a [toilet supply valve and line](${ar("springfield-pa")}).`,
    ],
  },
  {
    slug: "south-jersey",
    name: "South Jersey",
    short: "South Jersey",
    intro: [
      `Across the bridge, most of our work has been in Collingswood, with four jobs there between August and December. The rest is spread around: a [cast iron stack in a Bellmawr basement](${pj("J79")}), a [rusted-out garbage disposal in Berlin](${pj("J57")}), and a [two-handle tub valve in Willingboro](${pj("J75")}) that we replaced from behind the wall with PEX.`,
      `In Pennsauken the job was an [outdoor faucet and an old galvanized shut-off](${ar("pennsauken-nj")}).`,
    ],
  },
  {
    slug: "princeton-trenton-nj",
    name: "Princeton & Trenton, NJ",
    short: "the Princeton and Trenton area",
    intro: [
      `Around Trenton and Princeton the jobs range from Ewing up to Hillsborough. In Ewing we replaced a [rusted cast iron stack in a brick basement](${pj("J17")}). In West Windsor we were at one house twice: first for a [split copper line at the outdoor backflow](${pj("J18")}), then to replace [both gate valves at the water meter](${pj("J42")}).`,
      `Kitchen work came up too: a [pull-down faucet](${sv("faucet-replacement")}) in Hamilton and a [faucet and sink drain in Hillsborough](${pj("J76")}). In Montgomery Township one visit covered a [hair clog, a trap and two faucets](${pj("J21")}).`,
    ],
  },
];

export const cityPages: CityPage[] = [
  {
    slug: "southampton-pa",
    town: "Southampton",
    state: "PA",
    region: "bucks-county-pa",
    nearby: ["northeast-philadelphia-pa"],
    intro: [
      `Southampton is home for ${business.brand}. We are based here, in zip 18966, so a plumbing job in Southampton or the towns around it is the shortest drive we have.`,
      `Our Southampton job with photos was in a bathroom: [three black faucets went in](${pj("K73")}), one on each sink of a double vanity and a widespread faucet on a third sink, all hooked up from under the counter with new supply lines. Close by, we replaced a [kitchen faucet in Warrington](${pj("J48")}) and cleared a [clogged toilet in Penndel](${pj("K38")}).`,
    ],
  },
  {
    slug: "northeast-philadelphia-pa",
    town: "Northeast Philadelphia",
    towns: [
      "Northeast Philadelphia",
      "Frankford, Philadelphia",
      "Mayfair, Philadelphia",
      "Holmesburg, Philadelphia",
      "Torresdale, Philadelphia",
    ],
    state: "PA",
    region: "philadelphia-pa",
    nearby: ["southampton-pa"],
    intro: [
      `Northeast Philadelphia is the part of the city closest to our base in Southampton. ${business.brand} has worked in Frankford, Mayfair, Holmesburg and Torresdale.`,
      `In Frankford an old metal drain bend between the joists had a hole in it, so we [cut it out and joined new PVC to the old pipe](${pj("K75")}). In Mayfair a tub stood full of cloudy water until we [pulled a wad of hair out of the drain](${pj("K123a")}). The smaller visits are further down: old gate valves swapped for [ball valves](${sv("main-water-shut-off-valve-replacement")}), a toilet fill valve and kitchen faucets.`,
    ],
  },
  {
    slug: "malvern-pa",
    town: "Malvern",
    state: "PA",
    region: "main-line-chester-county-pa",
    nearby: ["phoenixville-pa", "king-of-prussia-pa"],
    intro: [
      `We have worked in Malvern three times in 2026, each time on something different. In April a toilet flange had rusted so badly that flakes covered the tile, and we [fixed it with a repair ring](${pj("J5")}). In May it was a [rusted cast iron stack in a block basement](${pj("J8")}), replaced with PVC.`,
      `The December visit was the longest: we installed a [washing machine box](${sv("washing-machine-box-installation")}) with new shut-offs, replaced a valve at the water heater and put in a new bathroom faucet, all in one trip. Photos of each step are on the [project page](${pj("J86")}).`,
    ],
  },
  {
    slug: "phoenixville-pa",
    town: "Phoenixville",
    state: "PA",
    region: "main-line-chester-county-pa",
    nearby: ["collegeville-pa", "malvern-pa", "king-of-prussia-pa"],
    intro: [
      `Our Phoenixville job was in a small bathroom with a vinyl plank floor. We set a [new flange and wax ring over the drain, then the new toilet](${pj("J36")}) on top of it.`,
      `A toilet only sits tight on a solid flange, which is why the flange went in first. If yours rocks or leaves water at the base, the [toilet flange page](${sv("toilet-flange-replacement")}) explains what is usually going on.`,
    ],
  },
  {
    slug: "collegeville-pa",
    town: "Collegeville",
    state: "PA",
    region: "montgomery-county-pa",
    nearby: ["phoenixville-pa", "king-of-prussia-pa"],
    intro: [
      `In Collegeville we replaced an outdoor faucet on a stucco house. Inside the basement, the line feeding it had an old gate valve and green corrosion on the copper.`,
      `We ran new copper with a ball valve and put a [frost-free faucet](${pj("J27")}) through the wall. With a frost-free faucet the valve sits inside the warm house, so the pipe is far less likely to freeze and split in winter. More on that on the [outdoor faucet page](${sv("outdoor-faucet-replacement")}).`,
    ],
  },
  {
    slug: "king-of-prussia-pa",
    town: "King of Prussia",
    state: "PA",
    region: "montgomery-county-pa",
    nearby: ["collegeville-pa", "malvern-pa", "ardmore-pa"],
    intro: [
      `The King of Prussia job was a tired tub and shower. We replaced the [shower trim, the tub spout and the drain stopper](${pj("J66")}), so everything you touch in the tub is new.`,
      `When the handle is stiff or the spout drips, it is often the cartridge or trim, not the whole valve. The [shower valve page](${sv("shower-valve-replacement")}) has more on this kind of work.`,
    ],
  },
  {
    slug: "ardmore-pa",
    town: "Ardmore",
    state: "PA",
    region: "montgomery-county-pa",
    nearby: ["springfield-pa", "king-of-prussia-pa"],
    intro: [
      `In Ardmore a cast iron stack had cracked inside the wall of a house with a stone foundation and plaster walls. We [replaced it from the basement up](${pj("J53")}), over two days.`,
      `Old cast iron tends to fail like this: a crack, a water stain on the plaster, then a smell. If you see that, the [cast iron pipe page](${sv("cast-iron-pipe-replacement")}) explains what replacing a stack involves. Close by, in Wynnefield, we also replaced an [outdoor faucet set in a stone wall](${pj("J26")}).`,
    ],
  },
  {
    slug: "springfield-pa",
    town: "Springfield",
    state: "PA",
    region: "delaware-county-pa",
    nearby: ["ardmore-pa"],
    intro: [
      `In Springfield we replaced a [toilet supply valve and the line to the tank](${pj("J74")}). Small job, but an old valve like that is the one that will not close when the toilet overflows.`,
      `Elsewhere in Delaware County we have replaced a [rotted cast iron drain under a bathroom floor in Darby](${pj("J23")}). If your toilet runs, leaks or will not shut off, start with the [toilet repair page](${sv("toilet-repair")}).`,
    ],
  },
  {
    slug: "collingswood-nj",
    town: "Collingswood",
    state: "NJ",
    region: "south-jersey",
    nearby: ["pennsauken-nj"],
    intro: [
      `Collingswood is the New Jersey town where we have done the most work: four jobs between August and December. Two of them were in block basements. In one, an [old steel drain section was replaced with PVC](${pj("J35")}). In another, we redid the [sump pump discharge and the basement drain lines](${pj("J46")}) in PVC.`,
      `Upstairs, we replaced a [brass tub drain with PVC, working from below](${pj("J31")}), and at a pedestal sink we swapped the [faucet, trap and shutoffs](${pj("J84")}).`,
    ],
  },
  {
    slug: "pennsauken-nj",
    town: "Pennsauken",
    state: "NJ",
    region: "south-jersey",
    nearby: ["collingswood-nj"],
    intro: [
      `In Pennsauken we replaced an outdoor faucet. Inside the masonry basement, the shut-off for that line was old galvanized steel, so we [swapped it for copper and a new valve](${pj("J73")}) at the same time. On an earlier visit, in 2025, we [replaced an old chrome trap under a utility sink](${pj("K86")}) with PVC.`,
      `Galvanized pipe rusts from the inside until the water barely gets through. If you have it anywhere in the house, the [pipe replacement page](${sv("pipe-replacement")}) covers what to expect.`,
    ],
  },
  {
    slug: "trenton-nj",
    town: "Trenton",
    state: "NJ",
    region: "princeton-trenton-nj",
    nearby: [],
    intro: [
      `In Trenton we replaced a [leaking outdoor faucet and added a shut-off inside](${pj("J50")}), so that line can now be shut off from inside the house.`,
      `Close by, in Ewing, we replaced a [rusted cast iron stack in a brick basement](${pj("J17")}), and in Hamilton a [kitchen faucet](${sv("faucet-replacement")}). If a faucet outside drips or the pipe behind it froze, the [outdoor faucet page](${sv("outdoor-faucet-replacement")}) is the place to start.`,
    ],
  },
];

export const getRegionPage = (slug: string) => regionPages.find((r) => r.slug === slug);
export const getCityPage = (slug: string) => cityPages.find((c) => c.slug === slug);
export const areaSlugs = [...regionPages.map((r) => r.slug), ...cityPages.map((c) => c.slug)];

export const cityName = (c: CityPage) => `${c.town}, ${c.state}`;
/** Does this town page cover a job (or map dot) in this town? */
export const cityCovers = (c: CityPage, town: string | null, state: string | null) =>
  state === c.state && !!town && (c.towns ?? [c.town]).includes(town);
export const projectsForCity = (c: CityPage): Project[] => projects.filter((p) => cityCovers(c, p.town, p.state));
export const smallJobsForCity = (c: CityPage): Project[] => smallJobs.filter((p) => cityCovers(c, p.town, p.state));
export const citiesInRegion = (slug: string) => cityPages.filter((c) => c.region === slug);
/** Town page for a project's town, if it has one. */
export const cityForProject = (p: Project) => cityPages.find((c) => cityCovers(c, p.town, p.state));

/** Services these jobs prove, most jobs first: [slug, count]. */
export function servicesProven(list: Project[]): [string, number][] {
  const n = new Map<string, number>();
  for (const p of list) for (const s of [p.service, ...p.alsoServices]) n.set(s, (n.get(s) ?? 0) + 1);
  return [...n.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** Region projects grouped by town, biggest town first. */
export function townsInRegion(slug: string): { town: string; state: string; projects: Project[] }[] {
  const m = new Map<string, Project[]>();
  for (const p of projectsForRegion(slug)) {
    if (!p.town) continue;
    const k = `${p.town}|${p.state}`;
    m.set(k, [...(m.get(k) ?? []), p]);
  }
  return [...m.entries()]
    .map(([k, list]) => ({ town: k.split("|")[0], state: k.split("|")[1], projects: list }))
    .sort((a, b) => b.projects.length - a.projects.length || a.town.localeCompare(b.town));
}

// Keep areas.ts (menu, footer) and this file in step.
for (const r of regions) if (!getRegionPage(r.slug)) throw new Error(`cities.ts: region ${r.slug} has no page`);
for (const c of cityPages) {
  if (!getRegionPage(c.region)) throw new Error(`cities.ts: ${c.slug} has unknown region`);
  if (projectsForCity(c).length === 0) throw new Error(`cities.ts: ${c.slug} has no projects, so no page`);
}
