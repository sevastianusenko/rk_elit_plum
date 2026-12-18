import { HeroLines } from "@/components/HeroLines";
import { ServiceIcon } from "@/components/ServiceIcons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaMap } from "@/components/AreaMap";
import { LeadForm } from "@/components/LeadForm";
import { ProjectCard } from "@/components/ProjectCard";
import { RichText } from "@/components/RichText";
import { SmallJobs } from "@/components/SmallJobs";
import { business, smsHref, telHref } from "@/lib/business";
import { areaHref } from "@/lib/areas";
import {
  areaSlugs,
  cityCovers,
  cityName,
  citiesInRegion,
  getCityPage,
  getRegionPage,
  projectsForCity,
  regionPages,
  servicesProven,
  smallJobsForCity,
  townsInRegion,
  type CityPage,
  type RegionPage,
} from "@/lib/cities";
import { projectsNear, regionPoint, townPoint } from "@/lib/area-geo";
import {
  coverPhoto,
  photoSrc,
  projectsForRegion,
  serviceLabel,
  smallJobsForRegion,
} from "@/lib/projects";
import { getServicePage } from "@/lib/service-pages";
import { serviceGroups, serviceHref } from "@/lib/services";

export function generateStaticParams() {
  return areaSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/service-areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegionPage(slug);
  const city = getCityPage(slug);
  if (!region && !city) return {};
  const name = region ? region.name : cityName(city!);
  const jobs = region ? projectsForRegion(region.slug) : projectsForCity(city!);
  const services = servicesProven(jobs)
    .slice(0, 3)
    .map(([s]) => serviceLabel(s).toLowerCase());
  return {
    title: `Plumber in ${name}`,
    description: `${business.brand}, plumber in ${name}: ${jobs.length} ${jobs.length === 1 ? "job" : "jobs"} here with before and after photos, including ${services.join(", ")}.`,
    alternates: { canonical: areaHref(slug) },
  };
}

// Every slug comes from generateStaticParams, so the page waits for params without a <Suspense> wrapper:
// the content sits in the HTML where it belongs (not streamed after the footer, which crawlers that don't
// run JavaScript would miss), and an unknown slug gets a real 404. instant = false allows that wait.
export const instant = false;
// The whole route is static. For a slug that was not built, Next waits for the page to render before it answers,
// so notFound() runs before the response starts and the very first request already gets a 404 (not a 200
// with the not-found screen streamed in).
export const ensureStatic = "navigation";
export default function AreaPage({
  params,
}: PageProps<"/service-areas/[slug]">) {
  return <AreaContent params={params} />;
}

async function AreaContent({
  params,
}: {
  params: PageProps<"/service-areas/[slug]">["params"];
}) {
  const { slug } = await params;
  const region = getRegionPage(slug);
  if (region) return <RegionView region={region} />;
  const city = getCityPage(slug);
  if (city) return <CityView city={city} />;
  notFound();
}

function Contact({ where }: { where: string }) {
  return (
    <div className="urgent">
      <div>
        <b>Plumbing problem in {where}?</b>
        <p>
          Text {business.brand} a photo of the problem and your town, or call.
          We answer our own phone.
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
  );
}

/** Every service we have a page for, grouped as on /services, with the jobs done in this area marked. */
function AreaServices({
  proven,
  where,
}: {
  proven: [string, number][];
  where: string;
}) {
  const done = new Map(proven);
  return (
    <>
      <div className="sec-split">
        <div>
          <p className="eyebrow">What we fix</p>
          <h2 id="services-title">Plumbing services in {where}</h2>
        </div>
        <div>
          <p className="intro">
            The same work {business.brand} takes everywhere we go. Where a job
            with photos was done in {where}, the count is next to it.
          </p>
        </div>
      </div>
      <div className="grid area-svcs">
        {serviceGroups.map((g) => {
          const links = g.links.filter((l) => getServicePage(l.slug));
          if (!links.length) return null;
          return (
            <article className="card" key={g.title}>
              <div className="card-head">
                <ServiceIcon name={g.icon} />
                <h3>{g.title}</h3>
              </div>
              <ul>
                {links.map((l) => (
                  <li key={l.slug}>
                    <Link href={serviceHref(l.slug)}>
                      {l.label}
                      {done.get(l.slug) ? (
                        <span className="done-here">
                          {done.get(l.slug)}{" "}
                          {done.get(l.slug) === 1 ? "job" : "jobs"}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </>
  );
}

const jobsLabel = (n: number) => `${n} ${n === 1 ? "job" : "jobs"}`;
const anchorId = (town: string, state: string) =>
  `town-${`${town} ${state}`.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
const regionPhoto = (slug: string) => {
  const job = projectsForRegion(slug)[0];
  return job ? coverPhoto(job) : null;
};

/** Photo cards to other areas or nearby towns, in the same look as the services hub. */
function PlaceCards({
  items,
}: {
  items: {
    href: string;
    label: string;
    note: string;
    photo: ReturnType<typeof coverPhoto> | null;
  }[];
}) {
  return (
    <ul className="hub-cards">
      {items.map((x) => (
        <li key={x.href}>
          <Link href={x.href} className="hub-card">
            <span className="hub-card-img">
              {x.photo && (
                <Image
                  src={photoSrc(x.photo.out)}
                  alt={x.photo.alt}
                  fill
                  sizes="(max-width: 760px) 50vw, (max-width: 1080px) 50vw, 380px"
                />
              )}
            </span>
            <span className="hub-card-body">
              <b>{x.label}</b>
              <small>{x.note}</small>
              <span className="hub-card-arrow" aria-hidden="true">
                →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function HeroButtons() {
  return (
    <div className="cta">
      <a className="btn btn-primary" href={smsHref}>
        Text us a photo
      </a>
      <a className="btn btn-ghost" href={telHref}>
        Call {business.phone.display}
      </a>
    </div>
  );
}

function Request() {
  return (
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
            Your town or ZIP, a few words about the problem and a photo or two.
            We&apos;ll reply with what we see and when we can come.
          </p>
          <p className="alt">
            Faster: text <a href={smsHref}>{business.phone.display}</a>
          </p>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}

function Nearby({
  list,
  title,
}: {
  list: Parameters<typeof ProjectCard>[0]["project"][];
  title: string;
}) {
  if (!list.length) return null;
  return (
    <div className="town-block nearby-jobs">
      <h3>{title}</h3>
      <div className="pgrid">
        {list.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}

function RegionView({ region }: { region: RegionPage }) {
  const towns = townsInRegion(region.slug);
  const jobs = projectsForRegion(region.slug);
  const small = smallJobsForRegion(region.slug);
  const townCount = new Set(
    [...jobs, ...small].map((p) => p.town).filter(Boolean),
  ).size;
  const cities = citiesInRegion(region.slug);
  const cityByTown = new Map(cities.map((c) => [c.town, c]));
  const others = regionPages.filter((r) => r.slug !== region.slug);
  // Few jobs here: show the closest ones from next door, so the page still has work to look at.
  const near =
    jobs.length < 3
      ? projectsNear(
          regionPoint(region.slug),
          (p) => p.region === region.slug,
          3 - jobs.length,
        )
      : [];

  return (
    <>
      <section className="phead area-head">
        <HeroLines variant="head" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
              <Link href="/service-areas">Service areas</Link>
            </nav>
            <p className="eyebrow">Service area</p>
            <h1>Plumber in {region.name}</h1>
            <div className="area-intro">
              {region.intro.map((t) => (
                <RichText key={t} text={t} />
              ))}
            </div>
            {/* With one or two jobs the numbers only repeat what the intro says. */}
            {(jobs.length + small.length >= 3 || cities.length > 0) && (
              <ul className="areas-stats">
                <li>
                  <b>{jobs.length + small.length}</b>
                  <span>jobs with photos</span>
                </li>
                <li>
                  <b>{townCount}</b>
                  <span>{townCount === 1 ? "town" : "towns"}</span>
                </li>
              </ul>
            )}
            {cities.length > 0 && (
              <p className="area-townpages">
                Town pages:{" "}
                {cities.map((c, i) => (
                  <span key={c.slug}>
                    {i > 0 && ", "}
                    <Link href={areaHref(c.slug)}>{c.town}</Link>
                  </span>
                ))}
              </p>
            )}
            <HeroButtons />
          </div>
          <div className="areas-map-card">
            <AreaMap focus={{ region: region.slug }} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="jobs-title">
        <div className="wrap">
          <p className="eyebrow">Our jobs</p>
          <h2 id="jobs-title">
            Jobs by town
            {near.length > 0 && (
              <span className="h2-sub">
                and the closest ones outside {region.short}
              </span>
            )}
          </h2>
          {towns.length > 1 && (
            <ul className="town-chips town-jump" aria-label="Jump to a town">
              {towns.map((t) => (
                <li key={t.town}>
                  <a href={`#${anchorId(t.town, t.state)}`}>
                    {t.town}, {t.state} <small>{t.projects.length}</small>
                  </a>
                </li>
              ))}
            </ul>
          )}
          {/* One grid for the whole area, town after town, so a town with a single job leaves no hole.
              The first card of each town carries the anchor the links above jump to. */}
          {towns.length > 0 && (
            <div className="pgrid town-grid">
              {towns.flatMap((t) =>
                t.projects.map((p, i) => (
                  <div
                    key={p.slug}
                    id={i === 0 ? anchorId(t.town, t.state) : undefined}
                  >
                    <ProjectCard project={p} />
                  </div>
                )),
              )}
              {near.map((p) => (
                <div key={p.slug}>
                  <ProjectCard project={p} />
                </div>
              ))}
            </div>
          )}
          {towns.length === 0 && (
            <Nearby
              list={near}
              title={`Closest jobs outside ${region.short}`}
            />
          )}
          <SmallJobs
            jobs={small}
            here={areaHref(region.slug)}
            intro="Quick fixes in the same area. They don't get a page of their own, but the photos show the work."
          />
        </div>
      </section>

      <section className="section related" aria-labelledby="services-title">
        <div className="wrap">
          <AreaServices
            proven={servicesProven([...jobs, ...small])}
            where={region.short}
          />
          <Contact where={region.short} />
        </div>
      </section>

      <section className="section area-more" aria-labelledby="more-title">
        <div className="wrap">
          <p className="eyebrow">Service areas</p>
          <h2 id="more-title">Other areas</h2>
          <PlaceCards
            items={others.map((r) => ({
              href: areaHref(r.slug),
              label: r.name,
              note: `${jobsLabel(projectsForRegion(r.slug).length + smallJobsForRegion(r.slug).length)} with photos`,
              photo: regionPhoto(r.slug),
            }))}
          />
        </div>
      </section>

      <Request />
    </>
  );
}

function CityView({ city }: { city: CityPage }) {
  const jobs = projectsForCity(city);
  const region = getRegionPage(city.region)!;
  const nearby = city.nearby
    .map((s) => getCityPage(s))
    .filter((c): c is CityPage => Boolean(c));
  const name = cityName(city);
  const here = townPoint(city.town, city.state) ?? regionPoint(city.region);
  // Fill the last row of cards with the closest jobs from other towns, so one job never sits alone.
  const fill = (3 - (jobs.length % 3)) % 3;
  const near = projectsNear(
    here,
    (p) => cityCovers(city, p.town, p.state),
    fill,
  );
  const small = smallJobsForCity(city);

  return (
    <>
      <section className="phead area-head">
        <HeroLines variant="head" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
              <Link href="/service-areas">Service areas</Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <Link href={areaHref(region.slug)}>{region.name}</Link>
            </nav>
            <p className="eyebrow">Service area</p>
            <h1>Plumber in {name}</h1>
            <div className="area-intro">
              {city.intro.map((t) => (
                <RichText key={t} text={t} />
              ))}
            </div>
            <HeroButtons />
          </div>
          <div className="areas-map-card">
            <AreaMap focus={{ city: city.slug }} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="jobs-title">
        <div className="wrap">
          <p className="eyebrow">Our jobs</p>
          <h2 id="jobs-title">
            {jobs.length === 1
              ? `Our job in ${city.town}`
              : `${jobs.length} jobs in ${city.town}`}
            {near.length > 0 && (
              <span className="h2-sub">and the closest ones nearby</span>
            )}
          </h2>
          <div className="pgrid town-jobs">
            {[...jobs, ...near].map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <SmallJobs
            jobs={small}
            here={areaHref(city.slug)}
            intro={`Quick fixes in ${city.town}. They don't get a page of their own, but the photos show the work.`}
          />
        </div>
      </section>

      <section className="section related" aria-labelledby="services-title">
        <div className="wrap">
          <AreaServices proven={servicesProven(jobs)} where={city.town} />
          <Contact where={city.town} />
        </div>
      </section>

      <section className="section area-more" aria-labelledby="more-title">
        <div className="wrap">
          <p className="eyebrow">Service areas</p>
          <h2 id="more-title">Nearby</h2>
          <PlaceCards
            items={[
              ...nearby.map((c) => ({
                href: areaHref(c.slug),
                label: cityName(c),
                note: jobsLabel(projectsForCity(c).length),
                photo: projectsForCity(c)[0]
                  ? coverPhoto(projectsForCity(c)[0])
                  : null,
              })),
              {
                href: areaHref(region.slug),
                label: `All of ${region.name}`,
                note: jobsLabel(projectsForRegion(region.slug).length),
                photo: regionPhoto(region.slug),
              },
            ]}
          />
        </div>
      </section>

      <Request />
    </>
  );
}
