import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  articleHref,
  articles,
  readingMinutes,
  type Article,
} from "@/lib/blog";
import { business, smsHref, telHref } from "@/lib/business";
import { articleCover } from "@/lib/blog-photos";
import { photoSrc, serviceLabel } from "@/lib/projects";
import { HeroLines } from "@/components/HeroLines";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Plumbing questions, answered by a plumber",
  description: `${business.brand} answers the plumbing questions homeowners ask most: leaks, toilets, frozen pipes, old cast iron, water heaters. What you can check yourself, and when to call.`,
  alternates: { canonical: "/blog" },
};

function Cover({
  a,
  sizes,
  eager,
}: {
  a: Article;
  sizes: string;
  eager?: boolean;
}) {
  const ph = articleCover(a.slug)?.photo;
  if (!ph) return null;
  return (
    <Image
      src={photoSrc(ph.out)}
      alt={ph.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}

export default function BlogPage() {
  const [first, ...rest] = articles;

  return (
    <>
      <section className="phead blog-hero">
        <HeroLines variant="head" />
        <div className="wrap">
          <div>
            <p className="eyebrow">Plumbing questions</p>
            <h1>Plumbing questions, answered by the plumber who fixes them</h1>
            <p className="lede">
              The questions {business.brand} hears most, answered the way
              we&apos;d explain
              them in your kitchen: what&apos;s likely going on, what you can
              safely check yourself, and when it&apos;s time to call.
            </p>
            <div className="cta">
              <a className="btn btn-primary" href={smsHref}>
                Text us a photo
              </a>
              <a className="btn btn-ghost" href="#questions-title">
                See all {articles.length} questions
              </a>
            </div>
          </div>
          <Link href={articleHref(first.slug)} className="blog-feature">
            <span className="blog-feature-img">
              <Cover a={first} sizes="(max-width: 1080px) 100vw, 560px" eager />
              <span className="blog-tag">{serviceLabel(first.service)}</span>
            </span>
            <span className="blog-feature-body">
              <small>Featured question</small>
              <b>{first.title}</b>
              <span className="blog-excerpt">{first.excerpt}</span>
              <span className="blog-go">
                Read the answer · {readingMinutes(first)} min{" "}
                <span aria-hidden="true">→</span>
              </span>
            </span>
          </Link>
        </div>
      </section>

      <section className="section blog-all" aria-labelledby="questions-title">
        <div className="wrap">
          <p className="eyebrow">Every question</p>
          <h2 id="questions-title">{articles.length} questions we get asked</h2>
          <ul className="blog-cards">
            {rest.map((a) => (
              <li key={a.slug}>
                <Link href={articleHref(a.slug)} className="blog-card">
                  <span className="blog-card-img">
                    <Cover
                      a={a}
                      sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 380px"
                    />
                    <span className="blog-tag">{serviceLabel(a.service)}</span>
                  </span>
                  <span className="blog-card-body">
                    <b>{a.title}</b>
                    <span className="blog-excerpt">{a.excerpt}</span>
                    <span className="blog-go">
                      {readingMinutes(a)} min read{" "}
                      <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            <li className="blog-ask">
              <div>
                <b>Don&apos;t see your question?</b>
                <p>
                  Text us a photo of what you&apos;re looking at. We&apos;ll
                  tell you what we see.
                </p>
                <div className="area-ask-btns">
                  <a className="btn btn-primary" href={smsHref}>
                    Text a photo
                  </a>
                  <a className="btn btn-ghost" href={telHref}>
                    Call us
                  </a>
                </div>
              </div>
            </li>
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
            <h2 id="request-title">Ask us about your problem</h2>
            <p>
              A few words about what you&apos;re seeing and a photo or two.
              We&apos;ll reply with what we see and when we can come.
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
