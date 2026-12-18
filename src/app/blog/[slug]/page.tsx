import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { LeadForm } from "@/components/LeadForm";
import { ProjectCard } from "@/components/ProjectCard";
import { RichText } from "@/components/RichText";
import {
  articleHref,
  articles,
  getArticle,
  readingMinutes,
  relatedArticles,
  type Article,
} from "@/lib/blog";
import { business, smsHref, telHref } from "@/lib/business";
import { articleCover } from "@/lib/blog-photos";
import {
  monthLabel,
  photoSrc,
  place,
  projectHref,
  projects,
  serviceLabel,
} from "@/lib/projects";
import { serviceHref } from "@/lib/services";
import { HeroLines } from "@/components/HeroLines";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: { canonical: articleHref(a.slug) },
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
export default function ArticleRoute({ params }: PageProps<"/blog/[slug]">) {
  return <ArticleContent params={params} />;
}

async function ArticleContent({
  params,
}: {
  params: PageProps<"/blog/[slug]">["params"];
}) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  return <ArticleView a={a} />;
}

function ServiceBox({ a }: { a: Article }) {
  return (
    <div className="urgent">
      <div>
        <b>Rather have it looked at?</b>
        <p>
          Text us a photo and your town. We&apos;ll tell you what we see. More
          on the{" "}
          <Link href={serviceHref(a.service)}>
            {serviceLabel(a.service).toLowerCase()}
          </Link>{" "}
          page.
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

const secId = (h2: string) =>
  h2
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function ArticleView({ a }: { a: Article }) {
  const jobs = a.projects
    .map((id) => projects.find((p) => p.id === id))
    .filter((p) => p !== undefined);
  const more = relatedArticles(a);
  const cover = articleCover(a.slug);

  return (
    <>
      <section
        className={cover ? "phead art-hero has-photo" : "phead art-hero"}
      >
        <HeroLines variant="head" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link> <span aria-hidden="true">/</span>{" "}
              <Link href="/blog">Plumbing questions</Link>
            </nav>
            <p className="eyebrow">{serviceLabel(a.service)}</p>
            <h1>{a.title}</h1>
            <p className="lede">{a.excerpt}</p>
            <ul className="art-meta">
              <li>
                By <b>{business.brand}</b>
              </li>
              <li>Updated {monthLabel(a.updated)}</li>
              <li>{readingMinutes(a)} min read</li>
            </ul>
          </div>
          {cover && (
            <figure className="art-photo">
              <div className="art-photo-img">
                <Image
                  src={photoSrc(cover.photo.out)}
                  alt={cover.photo.alt}
                  fill
                  sizes="(max-width: 1080px) 90vw, 520px"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <figcaption>
                From our job:{" "}
                <Link href={projectHref(cover.job.slug)}>
                  {cover.job.title}
                </Link>
                {place(cover.job) && <> · {place(cover.job)}</>}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="section art-main">
        <div className="wrap article">
          <article className="article-body">
            {a.sections.map((s, i) => (
              <Fragment key={s.h2}>
                <section
                  id={secId(s.h2)}
                  className={i === 0 ? "art-sec art-answer" : "art-sec"}
                >
                  <h2>{s.h2}</h2>
                  {!s.listFirst &&
                    s.paragraphs.map((t) => <RichText key={t} text={t} />)}
                  {s.list && (
                    <ul>
                      {s.list.map((t) => (
                        <li key={t}>
                          <RichText text={t} inline />
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.listFirst &&
                    s.paragraphs.map((t) => <RichText key={t} text={t} />)}
                </section>
                {i === 1 && <ServiceBox a={a} />}
              </Fragment>
            ))}

            {a.faq.length > 0 && (
              <section id="quick-answers" className="art-sec">
                <h2>Quick answers</h2>
                <div className="faq article-faq">
                  {a.faq.map((f) => (
                    <details key={f.q}>
                      <summary>{f.q}</summary>
                      <RichText text={f.a} />
                    </details>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="article-aside">
            <div className="highlights">
              <h2>Need it fixed?</h2>
              <p>We do this work ourselves across {business.serviceArea}.</p>
              <a className="btn btn-primary" href={smsHref}>
                Text a photo
              </a>
              <p className="aside-link">
                <Link href={serviceHref(a.service)}>
                  {serviceLabel(a.service)}: what the job includes
                </Link>
              </p>
            </div>
            <nav className="art-toc" aria-label="In this article">
              <h2>In this article</h2>
              <ol>
                {a.sections.map((s) => (
                  <li key={s.h2}>
                    <a href={`#${secId(s.h2)}`}>{s.h2}</a>
                  </li>
                ))}
                {a.faq.length > 0 && (
                  <li>
                    <a href="#quick-answers">Quick answers</a>
                  </li>
                )}
              </ol>
            </nav>
          </aside>
        </div>
      </section>

      {jobs.length > 0 && (
        <section className="section related" aria-labelledby="jobs-title">
          <div className="wrap">
            <p className="eyebrow">Our jobs</p>
            <h2 id="jobs-title">Jobs from this article</h2>
            <div className="pgrid">
              {jobs.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section art-more" aria-labelledby="more-title">
        <div className="wrap">
          <div className="sec-split">
            <div>
              <p className="eyebrow">Keep reading</p>
              <h2 id="more-title">More plumbing questions</h2>
            </div>
            <div>
              <p className="more-links">
                <Link href="/blog">All articles</Link>
              </p>
            </div>
          </div>
          <ul className="blog-cards">
            {more.map((m) => {
              const ph = articleCover(m.slug)?.photo;
              return (
                <li key={m.slug}>
                  <Link href={articleHref(m.slug)} className="blog-card">
                    <span className="blog-card-img">
                      {ph && (
                        <Image
                          src={photoSrc(ph.out)}
                          alt={ph.alt}
                          fill
                          sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 380px"
                        />
                      )}
                      <span className="blog-tag">
                        {serviceLabel(m.service)}
                      </span>
                    </span>
                    <span className="blog-card-body">
                      <b>{m.title}</b>
                      <span className="blog-excerpt">{m.excerpt}</span>
                      <span className="blog-go">
                        {readingMinutes(m)} min read{" "}
                        <span aria-hidden="true">→</span>
                      </span>
                    </span>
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
            <h2 id="request-title">Send us a photo of the problem</h2>
            <p>
              A few words and a photo or two. We&apos;ll reply with what we see
              and when we can come.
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
