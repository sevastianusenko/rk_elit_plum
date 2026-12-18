import { ThumbtackLink } from "@/components/ThumbtackLink";
import { HeroLines } from "@/components/HeroLines";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaMap } from "@/components/AreaMap";
import { Carousel } from "@/components/Carousel";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { ProjectCard } from "@/components/ProjectCard";
import { RichText } from "@/components/RichText";
import { SignIcon } from "@/components/SignIcons";
import { SmallJobs } from "@/components/SmallJobs";
import { WhyUs } from "@/components/WhyUs";
import { areaHref } from "@/lib/areas";
import { articleHref, articlesForService, readingMinutes } from "@/lib/blog";
import { business, smsHref, telHref } from "@/lib/business";
import { cityForProject, regionPages } from "@/lib/cities";
import {
  coverPhoto,
  photoSrc,
  place,
  projects,
  projectsForService,
  serviceLabel,
  smallJobsForService,
  type Project,
} from "@/lib/projects";
import { ReviewRow } from "@/components/ReviewRow";
import { serviceJsonLd } from "@/lib/schema";
import {
  getServicePage,
  servicePages,
  type ServicePage,
} from "@/lib/service-pages";
import { serviceHref } from "@/lib/services";

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: serviceHref(s.slug) },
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
export default function ServiceRoute({
  params,
}: PageProps<"/services/[slug]">) {
  return <ServiceContent params={params} />;
}

async function ServiceContent({
  params,
}: {
  params: PageProps<"/services/[slug]">["params"];
}) {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) notFound();
  return <ServiceView s={s} />;
}

/** Featured projects first, then the rest of this service's projects. */
function orderedProjects(s: ServicePage): Project[] {
  const all = projectsForService(s.slug);
  const first = s.featured
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p));
  return [...first, ...all.filter((p) => !first.includes(p))];
}

/** Towns where this work was done, each linked to its town page or, failing that, its region page. */
function townsFor(list: Project[]) {
  const seen = new Map<string, { label: string; href: string | null }>();
  for (const p of list) {
    const label = place(p);
    if (!label || seen.has(label)) continue;
    const city = cityForProject(p);
    seen.set(label, {
      label,
      href: city ? areaHref(city.slug) : p.region ? areaHref(p.region) : null,
    });
  }
  return [...seen.values()];
}

/** One photo per related service, for the carousel. Prefers a job that is not already shown on this page
 *  and never repeats a job. A service with no photos at all is left out. */
function relatedCards(slugs: string[], shown: Project[]) {
  const used = new Set(shown.map((p) => p.id));
  return slugs.flatMap((slug) => {
    const rank = (p: Project) =>
      (used.has(p.id) ? 2 : 0) + (p.service === slug ? 0 : 1);
    const pick = [
      ...projectsForService(slug),
      ...smallJobsForService(slug),
    ].sort((a, b) => rank(a) - rank(b))[0];
    if (!pick) return [];
    used.add(pick.id);
    return [{ slug, photo: coverPhoto(pick) }];
  });
}

function ServiceView({ s }: { s: ServicePage }) {
  const jobs = orderedProjects(s);
  const small = smallJobsForService(s.slug);
  const hero = projects.find((p) => p.id === s.heroProject)!;
  const [first, last] = s.heroPhotos ?? [0, hero.photos.length - 1];
  const before = hero.photos[first];
  const after = hero.photos[last];
  const same = first === last;
  const towns = townsFor([...jobs, ...small]);
  // The page's own article first, then ones from its parent, its sub-pages and related services (up to 3).
  const reading = [
    ...new Map(
      [
        s.slug,
        s.parent,
        ...servicePages.filter((x) => x.parent === s.slug).map((x) => x.slug),
        ...s.related,
      ]
        .filter((x): x is string => Boolean(x))
        .flatMap(articlesForService)
        .map((x) => [x.slug, x]),
    ).values(),
  ].slice(0, 3);
  const related = relatedCards(s.related, [...jobs, ...small]);
  const tt = business.thumbtack;
  const jobCount = jobs.length + small.length;
  const parent =
    s.parent && getServicePage(s.parent) ? { slug: s.parent } : undefined;

  return (
    <>
      <JsonLd data={serviceJsonLd(s, parent)} />
      <section className="phead svc-hero">
        <HeroLines variant="head" />
        <div className="wrap">
          <div className="svc-hero-text">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
              <Link href="/services">Services</Link>
              {parent && (
                <>
                  {" "}
                  <span aria-hidden="true">/</span>{" "}
                  <Link href={serviceHref(parent.slug)}>
                    {serviceLabel(parent.slug)}
                  </Link>
                </>
              )}
            </nav>
            <p className="eyebrow">{s.eyebrow}</p>
            <h1>{s.h1}</h1>
            <p className="lede">{s.lede}</p>
            <ul className="areas-stats svc-stats">
              <li>
                <a href="#jobs-title">
                  <b>{jobCount}</b>
                  <span>{jobCount === 1 ? "job" : "jobs"} with photos</span>
                </a>
              </li>
              {towns.length > 1 && (
                <li>
                  <a href="#where-title">
                    <b>{towns.length}</b>
                    <span>towns with jobs</span>
                  </a>
                </li>
              )}
              <li>
                <b>{tt.rating}</b>
                <span>
                  from {tt.reviewCount} reviews on <ThumbtackLink />
                </span>
              </li>
            </ul>
            <div className="cta" id="hero-cta">
              <a className="btn btn-primary" href={smsHref}>
                Text a photo to {business.phone.display}
              </a>
              <a className="btn btn-ghost" href={telHref}>
                Call us
              </a>
            </div>
          </div>
          <div className="svc-visual">
            <div className={same ? "job-visual" : "job-visual has-small"}>
              <figure className="job-big">
                <Image
                  src={photoSrc(after.out)}
                  alt={after.alt}
                  fill
                  sizes="(max-width: 1080px) 90vw, 480px"
                  loading="eager"
                  fetchPriority="high"
                />
                {!same && <span className="stage stage-after">After</span>}
              </figure>
              {!same && (
                <figure className="job-small">
                  <Image
                    src={photoSrc(before.out)}
                    alt={before.alt}
                    fill
                    sizes="240px"
                    loading="eager"
                  />
                  <span className="stage stage-before">Before</span>
                </figure>
              )}
            </div>
            <p className="svc-visual-cap">
              <Link href={`/projects/${hero.slug}`}>{hero.title}</Link>
              {place(hero) && <> · {place(hero)}</>}
            </p>
          </div>
        </div>
      </section>

      <section className="section svc-signs" aria-labelledby="signs-title">
        <div className="wrap">
          <p className="eyebrow">What to look for</p>
          <h2 id="signs-title">{s.signsTitle}</h2>
          <ul className="signs">
            {s.signs.map((g) => (
              <li key={g.title}>
                <SignIcon name={g.icon} />
                <div>
                  <h3>{g.title}</h3>
                  <RichText text={g.text} />
                </div>
              </li>
            ))}
          </ul>
          <div className="urgent">
            <div>
              <b>{s.symptomCta.title}</b>
              <p>{s.symptomCta.text}</p>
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
        </div>
      </section>

      <section className="section svc-scope" aria-labelledby="scope-title">
        <div className="wrap">
          <div className="sec-split">
            <div>
              <p className="eyebrow">How we do it</p>
              <h2 id="scope-title">{s.scopeTitle}</h2>
            </div>
            <div>
              <p className="intro">{s.scopeIntro}</p>
            </div>
          </div>
          <ol className="scope">
            {s.scope.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <RichText text={x.text} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="jobs-title">
        <div className="wrap">
          <div className="sec-split">
            <div>
              <p className="eyebrow">Our jobs</p>
              <h2 id="jobs-title">{s.h2.jobs}</h2>
            </div>
            <div>
              <p className="intro">
                Each one has its own page: what we found, what we did, and the
                photos from before and after.
              </p>
              {jobs.length > 6 && (
                <p className="more-links">
                  <Link href="/projects">
                    See all {jobs.length} jobs on the projects page
                  </Link>
                </p>
              )}
            </div>
          </div>
          <div className="pgrid">
            {jobs.slice(0, 6).map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <SmallJobs
            jobs={small}
            level={3}
            title="Smaller jobs of the same kind"
            intro="No page of their own, but the photos show the work."
          />
        </div>
      </section>

      <WhyUs />

      <ReviewRow picks={s.reviews} service={s.slug} />

      <section className="section svc-faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="faq-side">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title">{s.h2.faq}</h2>
            <p className="intro">
              Don&apos;t see yours? <a href={smsHref}>Text us a photo</a> and
              ask.
            </p>
            {reading.length > 0 && (
              <div className="svc-reading">
                <h3>Before you call</h3>
                <ul>
                  {reading.map((a) => (
                    <li key={a.slug}>
                      <Link href={articleHref(a.slug)}>{a.title}</Link>
                      <span>{readingMinutes(a)} min read</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="faq">
            {s.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <RichText text={f.a} />
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section svc-where" aria-labelledby="where-title">
        <div className="wrap">
          <div className="where-grid">
            <div>
              <p className="eyebrow">Where we work</p>
              <h2 id="where-title">{s.h2.where}</h2>
              <p className="intro">
                Based in {business.address.city}, {business.address.region}. We
                work across{" "}
                {regionPages.map((r, i) => (
                  <span key={r.slug}>
                    {i > 0 && (i === regionPages.length - 1 ? " and " : ", ")}
                    <Link href={areaHref(r.slug)}>{r.short}</Link>
                  </span>
                ))}
                .
              </p>
              {towns.length > 0 && (
                <ul className="town-chips">
                  {towns.map((t) => (
                    <li key={t.label}>
                      {t.href ? (
                        <Link href={t.href}>{t.label}</Link>
                      ) : (
                        <span>{t.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="areas-map-card">
              <AreaMap />
            </div>
          </div>
          <Carousel title={s.h2.related} titleId="related-title">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={serviceHref(r.slug)} className="pcard pcard-link">
                  <div className="pcard-img">
                    <Image
                      src={photoSrc(r.photo.out)}
                      alt={r.photo.alt}
                      fill
                      sizes="(max-width: 760px) 78vw, (max-width: 1080px) 50vw, 380px"
                    />
                  </div>
                  <div className="pcard-body">
                    <h3 className="pcard-title">{serviceLabel(r.slug)}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </Carousel>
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
            <h2 id="request-title">{s.h2.request}</h2>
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
