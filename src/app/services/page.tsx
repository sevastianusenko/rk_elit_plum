import { ThumbtackLink } from "@/components/ThumbtackLink";
import { HeroLines } from "@/components/HeroLines";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { WhyUs } from "@/components/WhyUs";
import { business, smsHref, telHref } from "@/lib/business";
import {
  photoSrc,
  projects,
  projectsForService,
  smallJobsForService,
} from "@/lib/projects";
import { servicesHubJsonLd } from "@/lib/schema";
import { getServicePage } from "@/lib/service-pages";
import { serviceGroups, serviceHref } from "@/lib/services";

export const metadata: Metadata = {
  title: "Plumbing services: Bucks County, Philly & NJ",
  description:
    "Every kind of plumbing work we take, from leaks and faucets to water heaters, repiping and drains. Each service has its own page with photos from real jobs.",
  alternates: { canonical: "/services" },
};

/** The "after" photo from a service page's hero pair: the same photo the reader sees on that page. */
function afterPhoto(slug: string) {
  const s = getServicePage(slug);
  const p = s && projects.find((x) => x.id === s.heroProject);
  if (!s || !p) return null;
  return p.photos[s.heroPhotos ? s.heroPhotos[1] : p.photos.length - 1];
}

// Only services with a page of their own are listed. Slugs still waiting for photos (upflush toilets,
// emergency, the pumps hub) drop out here and appear once their page exists.
const groups = serviceGroups
  .map((g) => ({
    ...g,
    links: g.links
      .filter((l) => getServicePage(l.slug))
      .map((l) => ({
        ...l,
        photo: afterPhoto(l.slug)!,
        jobs:
          projectsForService(l.slug).length +
          smallJobsForService(l.slug).length,
      })),
  }))
  .filter((g) => g.links.length > 0);

const serviceCount = groups.reduce((n, g) => n + g.links.length, 0);

const groupId = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z]+/g, "-");

// Four services from different groups, for the photo grid in the header.
const heroSlugs = [
  "kitchen-sink-leak-repair",
  "cast-iron-pipe-replacement",
  "water-heater-replacement",
  "shower-valve-replacement",
];

export default function ServicesPage() {
  const tt = business.thumbtack;

  return (
    <>
      <JsonLd
        data={servicesHubJsonLd(
          groups.flatMap((g) =>
            g.links.map((l) => ({ name: l.label, slug: l.slug })),
          ),
        )}
      />
      <section className="phead hub-hero">
        <HeroLines variant="head" />
        <div className="wrap">
          <div className="svc-hero-text">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
            </nav>
            <p className="eyebrow">Services</p>
            <h1>Plumbing services for homes and businesses</h1>
            <p className="lede">
              These are the jobs we take, sorted by kind. Each one has its own
              page: the signs to look for, what the work involves, and photos
              from jobs we&apos;ve done in Bucks County, Philadelphia and New
              Jersey.
            </p>
            <div className="cta" id="hero-cta">
              <a className="btn btn-primary" href={smsHref}>
                Text us a photo
              </a>
              <a className="btn btn-ghost" href={telHref}>
                Call {business.phone.display}
              </a>
            </div>
            <p className="proof">
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>
              <span>
                <b>
                  {tt.rating} from {tt.reviewCount} reviews
                </b>{" "}
                on <ThumbtackLink />
              </span>
            </p>
          </div>
          <div className="hub-visual">
            <ul className="hub-mosaic" aria-label="Photos from our jobs">
              {heroSlugs.map((slug, i) => {
                const ph = afterPhoto(slug);
                if (!ph) return null;
                return (
                  <li key={slug}>
                    <Image
                      src={photoSrc(ph.out)}
                      alt={ph.alt}
                      fill
                      sizes="(max-width: 760px) 50vw, 300px"
                      loading="eager"
                      fetchPriority={i === 0 ? "high" : undefined}
                    />
                  </li>
                );
              })}
            </ul>
            <p className="hub-badge">
              <b>{serviceCount}</b>
              <span>
                kinds of plumbing work, each with photos from our own jobs
              </span>
            </p>
          </div>
        </div>
      </section>

      <nav className="hub-jump" aria-label="Kinds of work">
        <div className="wrap">
          {groups.map((g) => (
            <a key={g.title} href={`#${groupId(g.title)}`}>
              {g.title}
            </a>
          ))}
        </div>
      </nav>

      <section
        className="section hub-groups"
        aria-label="Services by kind of work"
      >
        <div className="wrap">
          {groups.map((g, gi) => (
            <div key={g.title} className="hub-group" id={groupId(g.title)}>
              <div className="hub-group-head">
                <span className="hub-num" aria-hidden="true">
                  {String(gi + 1).padStart(2, "0")}
                </span>
                <h2>{g.title}</h2>
                <p>{g.intro}</p>
              </div>
              <ul className="hub-cards">
                {g.links.map((l) => (
                  <li key={l.slug}>
                    <Link href={serviceHref(l.slug)} className="hub-card">
                      <span className="hub-card-img">
                        <Image
                          src={photoSrc(l.photo.out)}
                          alt={l.photo.alt}
                          fill
                          sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 300px"
                        />
                      </span>
                      <span className="hub-card-body">
                        <b>{l.label}</b>
                        {l.jobs > 0 && (
                          <small>
                            {l.jobs} {l.jobs === 1 ? "job" : "jobs"} with photos
                          </small>
                        )}
                        <span className="hub-card-arrow" aria-hidden="true">
                          →
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {gi === 0 && (
                <div className="urgent hub-urgent">
                  <div>
                    <b>Not sure which one it is?</b>
                    <p>
                      Text us a photo of the problem. We&apos;ll tell you what
                      it looks like and what the fix involves.
                    </p>
                  </div>
                  <div className="urgent-btns">
                    <a className="btn btn-primary" href={smsHref}>
                      Text a photo
                    </a>
                    <a className="btn btn-ghost-light" href={telHref}>
                      Call {business.phone.display}
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
          <p className="more-links">
            <Link href="/projects">
              See every job with photos on the projects page
            </Link>
          </p>
        </div>
      </section>

      <WhyUs />

      <section
        className="section lead"
        id="request"
        aria-labelledby="request-title"
      >
        <div className="wrap">
          <div className="lead-aside">
            <p className="eyebrow">Rather use a form?</p>
            <h2 id="request-title">Tell us what&apos;s going on</h2>
            <p>
              A few words about the problem and a photo or two. We&apos;ll reply
              with what we see and when we can come.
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
