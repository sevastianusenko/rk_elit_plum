// Project case studies (stage 2). Data: src/data/projects.json, built from Roman's job photos (plan/PROJECTS.md).
// The same JSON drives scripts/prepare-photos.mjs, so a photo listed here is a photo that gets prepared.
//
// Nothing here is invented. Text comes from what the photos show. Fields under `roman` stay empty until Roman
// answers plan/QUESTIONS-ROMAN.md (block 4). The town comes from photo GPS and is ASSUMED until he confirms it.

import data from "@/data/projects.json";
import sizes from "@/data/photo-sizes.json";
import { serviceGroups } from "@/lib/services";
import { regions } from "@/lib/areas";

export type PhotoStage = "before" | "during" | "after" | "detail";

export type ProjectPhoto = {
  /** Source file in assets/client-photos/. Never served: the script writes a clean copy. */
  file: string;
  /** Served file name under /img/projects/, lowercase words and dashes. */
  out: string;
  stage: PhotoStage;
  caption: string;
  alt: string;
};

export type Project = {
  id: string;
  slug: string;
  /** What was done, without the town: "Cast iron stack replaced with PVC". */
  title: string;
  service: string;
  /** Other service pages this job also proves. */
  alsoServices: string[];
  /** null for Thumbtack jobs: no GPS, Roman has to say where it was. */
  town: string | null;
  state: "PA" | "NJ" | null;
  /** Region slug from areas.ts, or null when the town is unknown or outside our regions. */
  region: string | null;
  /** "2026-06", or null when the photos carry no date (Thumbtack). */
  month: string | null;
  source: "client" | "thumbtack";
  summary: string;
  house: string;
  cover: string;
  photos: ProjectPhoto[];
  /** Case study written from the photos (plan/stories). Strong projects only. */
  story?: { problem: string; found: string; done: string; result: string };
  /** "Good to know": general plumbing facts tied to what this job's photos show. */
  expert?: { heading: string; text: string[] };
  /** Facts card next to the case study: "Where", "Old", "New", "Connections"... */
  highlights?: { label: string; value: string }[];
  /** Roman's own words. Shown only when filled in. */
  roman: { problem?: string; howFound?: string; duration?: string; note?: string };
  /** Town and permission to show photos, both confirmed by Roman. Until then the page carries a draft notice. */
  confirmed: boolean;
  /** Group C: no page of its own, shown only in "Smaller jobs" galleries. */
  gallery?: boolean;
};

// While the whole site is a draft (robots noindex in layout.tsx), unconfirmed projects are shown with a notice.
// Before launch (stage 8) this turns false and only confirmed projects are built.
export const SHOW_UNCONFIRMED = true;

const all = (data.projects as Project[]).filter((p) => p.confirmed || SHOW_UNCONFIRMED);

// Newest dated jobs first; jobs without a date (Thumbtack) after them, in upload order.
const byDate = (a: Project, b: Project) =>
  (b.month ?? "").localeCompare(a.month ?? "") || a.id.localeCompare(b.id, "en", { numeric: true });

/** Jobs with a page of their own. */
export const projects: Project[] = all.filter((p) => !p.gallery).sort(byDate);

/** Smaller jobs: photos and a caption, no page. Shown in galleries on town, region and service pages. */
export const smallJobs: Project[] = all.filter((p) => p.gallery).sort(byDate);
export const smallJobsForRegion = (slug: string) => smallJobs.filter((p) => p.region === slug);
export const smallJobsForService = (slug: string) =>
  smallJobs.filter((p) => p.service === slug || p.alsoServices.includes(slug));

export const projectHref = (slug: string) => `/projects/${slug}`;
export const photoSrc = (out: string) => `/img/projects/${out}`;

export function photoSize(out: string): { width: number; height: number } {
  const s = (sizes as Record<string, { width: number; height: number }>)[out];
  return s ?? { width: 1200, height: 1600 };
}

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

const serviceLabels = new Map(serviceGroups.flatMap((g) => g.links.map((l) => [l.slug, l.label] as const)));
export const serviceLabel = (slug: string) => serviceLabels.get(slug) ?? slug;

const regionNames = new Map(regions.map((r) => [r.slug as string, r.name as string]));
export const regionName = (slug: string | null) => (slug ? regionNames.get(slug) ?? null : null);

/** "Ewing, NJ", or null when the town is not known yet. */
export const place = (p: Project) => (p.town ? `${p.town}, ${p.state}` : null);

/** Page and card title: "Cast iron stack replaced in Ewing, NJ", or the bare title without a town. */
export const fullTitle = (p: Project) => (p.town ? `${p.title} in ${place(p)}` : p.title);

export function monthLabel(month: string | null) {
  if (!month) return null;
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}

export const coverPhoto = (p: Project) => p.photos.find((ph) => ph.file === p.cover) ?? p.photos[0];

/** Two other projects: same service first, then same region, then most recent. */
export function relatedProjects(p: Project, count = 2): Project[] {
  const others = projects.filter((o) => o.slug !== p.slug);
  const score = (o: Project) =>
    (o.service === p.service ? 4 : 0) +
    (o.alsoServices.includes(p.service) || p.alsoServices.includes(o.service) ? 2 : 0) +
    (p.region && o.region === p.region ? 1 : 0);
  return others
    .map((o, i) => ({ o, s: score(o), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, count)
    .map((x) => x.o);
}

export const projectsForService = (slug: string) =>
  projects.filter((p) => p.service === slug || p.alsoServices.includes(slug));

export const projectsForRegion = (slug: string) => projects.filter((p) => p.region === slug);
