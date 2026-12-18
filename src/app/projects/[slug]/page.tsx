import { HeroLines } from "@/components/HeroLines";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { business, smsHref, telHref } from "@/lib/business";
import { areaHref } from "@/lib/areas";
import { cityForProject } from "@/lib/cities";
import { serviceHref } from "@/lib/services";
import {
  coverPhoto,
  fullTitle,
  getProject,
  monthLabel,
  photoSize,
  photoSrc,
  place,
  projects,
  regionName,
  relatedProjects,
  serviceLabel,
  type PhotoStage,
  type Project,
} from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: seoTitles.get(p.slug),
    description: clip(p.summary, 155),
    alternates: { canonical: `/projects/${p.slug}` },
  };
}

// <title> stays under 60 characters with " | RK PrimePlumb": the full job title when it fits, else the service and town.
function baseTitle(p: Project) {
  const full = fullTitle(p);
  if (full.length <= 44) return full;
  // A Philadelphia neighborhood reads fine without the state: "in Fishtown, Philadelphia".
  const where = p.town?.includes("Philadelphia") ? p.town : place(p);
  const short = where ? `${serviceLabel(p.service)} in ${where}` : p.title;
  const twin = projects.some(
    (o) =>
      o.slug !== p.slug &&
      o.service === p.service &&
      o.town === p.town &&
      o.state === p.state,
  );
  return twin && p.month ? `${short}, ${monthLabel(p.month)}` : short;
}

// Jobs of the same kind in the same town and month still share a title after that ("Cast iron stacks in Lansdowne,
// PA, April 2025" three times). Those pages take the first clause of their own job title, with the town when it fits.
function ownTitle(p: Project) {
  const clause = p.title.split(",")[0];
  const where = p.town?.includes("Philadelphia") ? p.town : place(p);
  const withTown = where ? `${clause} in ${where}` : clause;
  return withTown.length <= 54 ? withTown : clause;
}

// One <title> per page, worked out once. The build fails if two pages still end up with the same one.
const seoTitles = new Map<string, string>();
{
  const base = projects.map((p) => [p, baseTitle(p)] as const);
  const uses = new Map<string, number>();
  for (const [, t] of base) uses.set(t, (uses.get(t) ?? 0) + 1);
  for (const [p, t] of base) seoTitles.set(p.slug, uses.get(t)! > 1 ? ownTitle(p) : t);
  const dup = [...seoTitles.values()].find((t, i, all) => all.indexOf(t) !== i);
  if (dup) throw new Error(`projects: two pages share the title "${dup}"`);
}

// Meta description: whole sentences from the start up to the limit, or cut at a word with an ellipsis.
function clip(text: string, max: number) {
  if (text.length <= max) return text;
  // A sentence ends at . ! or ? followed by a space or the end, so "1.5 inch" and "3/4 in. pipe" don't split wrong.
  const sentences = text.match(/.+?[.!?]+(?:\s+|$)/g) ?? [];
  let out = "";
  for (const t of sentences) {
    if ((out + t).trim().length > max) break;
    out += t;
  }
  if (out.trim().length >= 70) return out.trim();
  return (
    text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[,;:]$/, "") + "…"
  );
}

const stageLabel: Record<PhotoStage, string> = {
  before: "Before",
  during: "During",
  after: "After",
  detail: "Close-up",
};

const storyParts = [
  { key: "problem", title: "What we walked into" },
  { key: "found", title: "What we found once it was open" },
  { key: "done", title: "What we did" },
  { key: "result", title: "Where it stands now" },
] as const;

// Every slug comes from generateStaticParams, so the page waits for params without a <Suspense> wrapper:
// the content sits in the HTML where it belongs (not streamed after the footer, which crawlers that don't
// run JavaScript would miss), and an unknown slug gets a real 404. instant = false allows that wait.
export const instant = false;
// The whole route is static. For a slug that was not built, Next waits for the page to render before it answers,
// so notFound() runs before the response starts and the very first request already gets a 404 (not a 200
// with the not-found screen streamed in).
export const ensureStatic = "navigation";
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return <ProjectContent params={params} />;
}

async function ProjectContent({
  params,
}: {
  params: PageProps<"/projects/[slug]">["params"];
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const region = regionName(p.region);
  const city = cityForProject(p);
  const related = relatedProjects(p);
  const roman = [
    { label: "What was wrong", text: p.roman.problem },
    { label: "How we found it", text: p.roman.howFound },
    { label: "How long it took", text: p.roman.duration },
    { label: "Worth knowing", text: p.roman.note },
  ].filter((r) => r.text);
  // Hero: the job's cover (or last "after") large, and the first "before" small beside it when there is one.
  const afters = p.photos.filter((ph) => ph.stage === "after");
  const big = afters.length ? afters[afters.length - 1] : coverPhoto(p);
  const small = p.photos.find(
    (ph) => ph.stage === "before" && ph.out !== big.out,
  );

  return (
    <>
      <section className="phead job-hero">
        <HeroLines variant="head" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
              <Link href="/projects">Projects</Link>
            </nav>
            <p className="eyebrow">{serviceLabel(p.service)}</p>
            <h1>{fullTitle(p)}</h1>
            <p className="lede">{p.summary}</p>
            <dl className="facts">
              {p.month && (
                <div>
                  <dt>When</dt>
                  <dd>{monthLabel(p.month)}</dd>
                </div>
              )}
              {p.town && (
                <div>
                  <dt>Where</dt>
                  <dd>
                    {city ? (
                      <Link href={areaHref(city.slug)}>{place(p)}</Link>
                    ) : (
                      place(p)
                    )}
                    {region && p.region && (
                      <>
                        {" · "}
                        <Link href={areaHref(p.region)}>{region}</Link>
                      </>
                    )}
                  </dd>
                </div>
              )}
              <div>
                <dt>Job</dt>
                <dd>
                  <Link href={serviceHref(p.service)}>
                    {serviceLabel(p.service)}
                  </Link>
                  {p.alsoServices.map((s) => (
                    <span key={s}>
                      {", "}
                      <Link href={serviceHref(s)}>{serviceLabel(s)}</Link>
                    </span>
                  ))}
                </dd>
              </div>
              {p.house && (
                <div>
                  <dt>House</dt>
                  <dd>{p.house}</dd>
                </div>
              )}
              <div>
                <dt>Done by</dt>
                <dd>
                  <Link href="/about">{business.brand}</Link>
                </dd>
              </div>
            </dl>
            <div className="cta">
              <a className="btn btn-primary" href={smsHref}>
                Text us a photo of yours
              </a>
              <a className="btn btn-ghost" href="#photos-title">
                {p.photos.length > 2
                  ? `See all ${p.photos.length} photos`
                  : "See the photos"}
              </a>
            </div>
          </div>
          <div className={small ? "job-visual has-small" : "job-visual"}>
            <figure className="job-big">
              <Image
                src={photoSrc(big.out)}
                alt={big.alt}
                fill
                sizes="(max-width: 1080px) 90vw, 520px"
                loading="eager"
                fetchPriority="high"
              />
              <span className={`stage stage-${big.stage}`}>
                {stageLabel[big.stage]}
              </span>
            </figure>
            {small && (
              <figure className="job-small">
                <Image
                  src={photoSrc(small.out)}
                  alt={small.alt}
                  fill
                  sizes="240px"
                  loading="eager"
                />
                <span className="stage stage-before">{stageLabel.before}</span>
              </figure>
            )}
          </div>
        </div>
      </section>

      <section className="section job-photos" aria-labelledby="photos-title">
        <div className="wrap">
          <div className="job-sec-head">
            <p className="eyebrow">Photos</p>
            <h2 id="photos-title">
              {p.photos.length} photos from the job, start to finish
            </h2>
          </div>
          {/* Three columns filled across (1 2 3 / 4 5 6), so the numbers read in order. On narrower screens the
              columns dissolve and `order` puts the photos back in sequence. */}
          <div className="gallery job-gallery">
            {[0, 1, 2].map((col) => (
              <div key={col} className="jg-col">
                {p.photos.map((ph, i) => {
                  if (i % 3 !== col) return null;
                  const size = photoSize(ph.out);
                  return (
                    <figure
                      key={ph.out}
                      className="gphoto"
                      style={{ order: i }}
                    >
                      <div className="gphoto-img">
                        <Image
                          src={photoSrc(ph.out)}
                          alt={ph.alt}
                          width={size.width}
                          height={size.height}
                          sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 380px"
                          loading="lazy"
                        />
                        <span className={`stage stage-${ph.stage}`}>
                          {stageLabel[ph.stage]}
                        </span>
                      </div>
                      <figcaption>
                        <span className="gphoto-n">{i + 1}</span>
                        {ph.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>

          {p.story && (
            <div className="story">
              <div className="story-text">
                <p className="eyebrow">The job</p>
                {storyParts.map((s) =>
                  p.story![s.key] ? (
                    <div key={s.key} className="story-step">
                      <h2>{s.title}</h2>
                      <p>{p.story![s.key]}</p>
                    </div>
                  ) : null,
                )}
                {p.expert && (
                  <div className="expert">
                    <p className="expert-label">Good to know</p>
                    <h2>{p.expert.heading}</h2>
                    {p.expert.text.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                )}
              </div>
              {p.highlights && p.highlights.length > 0 && (
                <aside
                  className="highlights"
                  aria-labelledby="highlights-title"
                >
                  <h2 id="highlights-title">Project highlights</h2>
                  <dl>
                    {p.highlights.map((h) => (
                      <div key={h.label + h.value}>
                        <dt>{h.label}</dt>
                        <dd>{h.value}</dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              )}
            </div>
          )}

          {roman.length > 0 && (
            <div className="roman">
              <h2>Notes from the job</h2>
              <dl>
                {roman.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="urgent">
            <div>
              <b>Something like this at your place?</b>
              <p>
                Text a photo and we&apos;ll tell you what we see. Or call. We
                answer our own phone.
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
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related" aria-labelledby="related-title">
          <div className="wrap">
            <h2 id="related-title">Similar jobs</h2>
            <div className="pgrid pgrid-2">
              {related.map((r) => (
                <ProjectCard key={r.slug} project={r} />
              ))}
            </div>
            <p className="more-links">
              <Link href="/projects">All projects</Link>
              <Link href={serviceHref(p.service)}>
                More about {serviceLabel(p.service).toLowerCase()}
              </Link>
            </p>
          </div>
        </section>
      )}
    </>
  );
}
