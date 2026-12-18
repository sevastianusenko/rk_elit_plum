import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import Image from "next/image";
import Link from "next/link";
import { business, smsHref, telHref } from "@/lib/business";
import { serviceHref } from "@/lib/services";
import { SmallJobs } from "@/components/SmallJobs";
import {
  coverPhoto,
  photoSrc,
  projects,
  serviceLabel,
  smallJobs,
  type Project,
} from "@/lib/projects";
import { HeroLines } from "@/components/HeroLines";

export const metadata: Metadata = {
  title: "Recent plumbing jobs with photos",
  description: `Before and after photos of plumbing jobs ${business.brand} did across Bucks County, Philadelphia and New Jersey.`,
  alternates: { canonical: "/projects" },
};

// Seva, 2026-12-11: no filters on this page. The jobs are grouped by kind, and the links at the top jump to each group.
// Every job sits in one group, by its main service. A service missing here fails the build, so no job is dropped.
const groups: {
  id: string;
  label: string;
  short: string;
  services: string[];
}[] = [
  {
    id: "cast-iron",
    short: "Cast iron",
    label: "Cast iron drain pipes",
    services: ["cast-iron-pipe-replacement"],
  },
  {
    id: "pipes",
    short: "Leaks & pipes",
    label: "Leaks and water pipes",
    services: [
      "leak-repair",
      "pipe-replacement",
      "main-water-shut-off-valve-replacement",
      "water-line-replacement",
    ],
  },
  {
    id: "faucets",
    short: "Faucets & sinks",
    label: "Faucets and sinks",
    services: [
      "faucet-replacement",
      "kitchen-sink-leak-repair",
      "outdoor-faucet-replacement",
      "garbage-disposal-installation",
    ],
  },
  {
    id: "toilets",
    short: "Toilets",
    label: "Toilets",
    services: ["toilet-repair", "toilet-flange-replacement"],
  },
  {
    id: "showers",
    short: "Showers & tubs",
    label: "Showers and tubs",
    services: ["shower-valve-replacement"],
  },
  {
    id: "remodels",
    short: "Remodels",
    label: "Remodels and new lines",
    services: [
      "bathroom-plumbing-rough-in",
      "washing-machine-box-installation",
      "commercial-plumbing",
    ],
  },
  {
    id: "drains",
    short: "Drains",
    label: "Clogged drains",
    services: ["drain-clog-repair"],
  },
  {
    id: "water-heaters",
    short: "Water heaters",
    label: "Water heaters and filters",
    services: [
      "water-heater-repair",
      "water-heater-replacement",
      "tankless-water-heater-installation",
      "water-filter-installation",
    ],
  },
  {
    id: "sump-pumps",
    short: "Sump pumps",
    label: "Sump pumps",
    services: ["sump-pump-replacement"],
  },
];

function grouped() {
  const seen = new Set<Project>();
  const out = groups.map((g) => {
    const list = projects.filter((p) => g.services.includes(p.service));
    list.forEach((p) => seen.add(p));
    return { ...g, list };
  });
  const left = projects.filter((p) => !seen.has(p));
  if (left.length)
    throw new Error(
      `projects: no group for ${[...new Set(left.map((p) => p.service))].join(", ")}`,
    );
  return out.filter((g) => g.list.length > 0);
}

export default function ProjectsPage() {
  const sections = grouped();
  // One "after" (or cover) photo from the newest job of each of the first four groups.
  const heroShots = sections.slice(0, 4).map((g) => {
    const p = g.list[0];
    const afters = p.photos.filter((ph) => ph.stage === "after");
    return afters.length ? afters[afters.length - 1] : coverPhoto(p);
  });
  const photoCount = [...projects, ...smallJobs].reduce(
    (n, p) => n + p.photos.length,
    0,
  );

  return (
    <>
      <section className="phead projects-hero">
        <HeroLines variant="head" />
        <div className="wrap">
          <div>
            <p className="eyebrow">Projects</p>
            <h1>Recent plumbing jobs, with before and after photos</h1>
            <p className="lede">
              Every job here is one {business.brand} did itself. The photos are ours, taken
              before, during and after the work. Jump to the kind of job closest
              to what you have.
            </p>
            <ul className="areas-stats">
              <li>
                <b>{projects.length}</b>
                <span>jobs written up step by step</span>
              </li>
              <li>
                <b>{smallJobs.length}</b>
                <span>quick fixes with photos</span>
              </li>
              <li>
                <b>{photoCount}</b>
                <span>photos in all</span>
              </li>
            </ul>
            <div className="cta">
              <a className="btn btn-primary" href={smsHref}>
                Text us a photo of yours
              </a>
              <a className="btn btn-ghost" href={telHref}>
                Call {business.phone.display}
              </a>
            </div>
          </div>
          <div className="hub-visual">
            <ul className="hub-mosaic" aria-label="Photos from our jobs">
              {heroShots.map((ph, i) => (
                <li key={ph.out}>
                  <Image
                    src={photoSrc(ph.out)}
                    alt={ph.alt}
                    fill
                    sizes="(max-width: 760px) 50vw, 300px"
                    loading="eager"
                    fetchPriority={i === 0 ? "high" : undefined}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <nav className="hub-jump" aria-label="Kinds of jobs">
        <div className="wrap">
          {sections.map((g) => (
            <a key={g.id} href={`#${g.id}`}>
              {g.short}
            </a>
          ))}
          {smallJobs.length > 0 && <a href="#small-jobs">Quick fixes</a>}
        </div>
      </nav>

      <section className="section projects-hub">
        <div className="wrap">
          {sections.map((g, gi) => (
            <section
              key={g.id}
              id={g.id}
              className="job-group"
              aria-labelledby={`${g.id}-title`}
            >
              <div className="job-group-head">
                <span className="hub-num" aria-hidden="true">
                  {String(gi + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 id={`${g.id}-title`}>{g.label}</h2>
                  <p>
                    {g.list.length} {g.list.length === 1 ? "job" : "jobs"} with
                    photos ·{" "}
                    <Link href={serviceHref(g.services[0])}>
                      About {serviceLabel(g.services[0]).toLowerCase()}
                    </Link>
                  </p>
                </div>
              </div>
              <div className="pgrid">
                {g.list.map((p, i) => (
                  <ProjectCard
                    key={p.slug}
                    project={p}
                    eager={gi === 0 && i === 0}
                  />
                ))}
              </div>
            </section>
          ))}
          <div id="small-jobs" className="job-group">
            <SmallJobs
              jobs={smallJobs}
              intro="Quick fixes and repeat jobs. They don't get a page of their own, but the photos show the work. Each one links to the service it belongs to."
            />
          </div>
          <div className="urgent">
            <div>
              <b>Not sure if your job looks like one of these?</b>
              <p>
                Text us a photo. We&apos;ll tell you what we see and what it
                takes to fix.
              </p>
            </div>
            <a className="btn btn-primary" href={smsHref}>
              Text a photo
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
