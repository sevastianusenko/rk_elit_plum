import { HeroLines } from "@/components/HeroLines";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AreaMap } from "@/components/AreaMap";
import { LeadForm } from "@/components/LeadForm";
import { business, smsHref, telHref } from "@/lib/business";
import { areaHref } from "@/lib/areas";
import {
  cityName,
  cityPages,
  projectsForCity,
  regionPages,
  townsInRegion,
} from "@/lib/cities";
import {
  coverPhoto,
  photoSrc,
  projects,
  smallJobsForRegion,
} from "@/lib/projects";
import mapData from "@/data/area-map.json";

export const metadata: Metadata = {
  title: "Service areas: Bucks County, Philadelphia & NJ",
  description:
    "Where RK PrimePlumb works, from our base in Southampton, PA: Bucks County, Philadelphia, Montgomery County, the Main Line, Delaware County, South Jersey and the Princeton and Trenton area.",
  alternates: { canonical: "/service-areas" },
};

// The numbers come from the same data as the map: every town with a dot, every job behind those dots.
const mapTowns = mapData.towns as { jobs: number }[];
const townCount = mapTowns.length;
const jobCount = mapTowns.reduce((n, t) => n + t.jobs, 0);

/** The newest job in an area with its cover photo, shown on that area's card. */
function areaPhoto(slug: string) {
  const p = projects.find((x) => x.region === slug);
  return p ? coverPhoto(p) : null;
}

const shortTown = (t: string) => t.replace(", Philadelphia", "");

export default function ServiceAreasPage() {
  return (
    <>
      <section className="phead areas-hero">
        <HeroLines variant="head" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
            </nav>
            <p className="eyebrow">Service areas</p>
            <h1>Where we work</h1>
            <p className="lede">
              {business.brand} is based in{" "}
              <Link href={areaHref("southampton-pa")}>Southampton, PA</Link>,
              and we&apos;ve taken jobs
              from Bucks County down to Delaware County and across the river in
              New Jersey. Every dot on the map is a town where we&apos;ve done
              work.
            </p>
            <ul className="areas-stats">
              <li>
                <b>{regionPages.length}</b>
                <span>areas</span>
              </li>
              <li>
                <b>{townCount}</b>
                <span>towns on the map</span>
              </li>
              <li>
                <b>{jobCount}</b>
                <span>jobs with photos</span>
              </li>
            </ul>
            <div className="cta">
              <a className="btn btn-primary" href={smsHref}>
                Text us a photo
              </a>
              <a className="btn btn-ghost" href={telHref}>
                Call {business.phone.display}
              </a>
            </div>
          </div>
          <div className="areas-map-card">
            <AreaMap />
          </div>
        </div>
      </section>

      <section className="section areas-list" aria-labelledby="areas-title">
        <div className="wrap">
          <p className="eyebrow">Areas</p>
          <h2 id="areas-title">
            {regionPages.length} areas around Southampton
          </h2>
          <p className="intro">
            Each area has its own page with the jobs we&apos;ve done there, the
            photos, and the towns close to it.
          </p>
          <ul className="area-cards">
            {regionPages.map((r) => {
              const towns = townsInRegion(r.slug);
              const count =
                towns.reduce((n, t) => n + t.projects.length, 0) +
                smallJobsForRegion(r.slug).length;
              const ph = areaPhoto(r.slug);
              const shown = towns.slice(0, 6);
              return (
                <li key={r.slug}>
                  <Link href={areaHref(r.slug)} className="area-card2">
                    <span className="area-card2-img">
                      {ph && (
                        <Image
                          src={photoSrc(ph.out)}
                          alt={ph.alt}
                          fill
                          sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 380px"
                        />
                      )}
                      <span className="area-card2-count">
                        {count} {count === 1 ? "job" : "jobs"}
                      </span>
                    </span>
                    <span className="area-card2-body">
                      <b>{r.name}</b>
                      {shown.length > 0 && (
                        <span className="area-card2-towns">
                          {shown.map((t) => (
                            <span key={t.town}>{shortTown(t.town)}</span>
                          ))}
                          {towns.length > shown.length && (
                            <span className="more">
                              +{towns.length - shown.length} more
                            </span>
                          )}
                        </span>
                      )}
                      <span className="area-card2-go">
                        See {r.short} <span aria-hidden="true">→</span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
            <li className="area-ask">
              <div>
                <b>Your town isn&apos;t here?</b>
                <p>
                  Text us your town or ZIP and a photo of the problem.
                  We&apos;ll tell you if we can get there, and when.
                </p>
                <div className="area-ask-btns">
                  <a className="btn btn-primary" href={smsHref}>
                    Text a photo
                  </a>
                  <a className="btn btn-ghost" href={telHref}>
                    Call {business.phone.display}
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="section areas-towns" aria-labelledby="towns-title">
        <div className="wrap">
          <div className="areas-towns-head">
            <div>
              <p className="eyebrow">Towns</p>
              <h2 id="towns-title">Towns with a page of their own</h2>
            </div>
            <p className="intro">
              A town gets its own page once we have done a job there and have
              the photos to show for it. That way each page is about real work
              in that town, not the same text with a different name. More towns
              get pages as the jobs come in.
            </p>
          </div>
          <ul className="town-cards">
            {cityPages.map((c) => {
              const n = projectsForCity(c).length;
              return (
                <li key={c.slug}>
                  <Link href={areaHref(c.slug)}>
                    <b>{cityName(c)}</b>
                    <span>
                      {n} {n === 1 ? "job" : "jobs"} with photos
                    </span>
                    <i aria-hidden="true">→</i>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section
        className="section lead"
        id="request"
        aria-labelledby="request-title"
      >
        <div className="wrap">
          <div className="lead-aside">
            <p className="eyebrow">Rather use a form?</p>
            <h2 id="request-title">
              Tell us where you are and what&apos;s going on
            </h2>
            <p>
              Your town or ZIP, a few words about the problem and a photo or
              two. We&apos;ll reply with what we see and when we can come.
            </p>
            <p className="alt">
              Faster: text <a href={smsHref}>{business.phone.display}</a>
            </p>
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
