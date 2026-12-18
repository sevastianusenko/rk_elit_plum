import { ThumbtackLink } from "@/components/ThumbtackLink";
import { CustomerPhotos } from "@/components/CustomerPhotos";
import { HeroLines } from "@/components/HeroLines";
import type { Metadata } from "next";
import Link from "next/link";
import { ReviewWall } from "@/components/ReviewWall";
import { LeadForm } from "@/components/LeadForm";
import { business, smsHref, telHref } from "@/lib/business";
import { serviceLabel } from "@/lib/projects";
import {
  hasDate,
  newestFirst,
  publicReviews,
  reviewServiceSlug,
  reviewSource,
  type Review,
} from "@/lib/reviews";
import { serviceHref } from "@/lib/services";

export const metadata: Metadata = {
  title: "Reviews from our plumbing customers",
  description: `What customers in Bucks County, Philadelphia and New Jersey say about our plumbing work, word for word from Thumbtack, where we have ${business.thumbtack.rating} from ${business.thumbtack.reviewCount} reviews.`,
  alternates: { canonical: "/reviews" },
};

// Chips on the review wall: Thumbtack's own category for each review, grouped into a few plain topics.
const topicOf: Record<string, string> = {
  "Plumbing Pipe Repair": "pipes",
  "Plumbing Pipe Installation or Replacement": "pipes",
  "Plumbing Drain Repair": "drains",
  "Toilet Repair": "toilets",
  "Toilet Installation or Replacement": "toilets",
  "Sink or Faucet Repair": "faucets",
  "Sink or Faucet Installation or Replacement": "faucets",
  "Emergency Plumbing": "urgent",
};
const topicLabels: [string, string][] = [
  ["pipes", "Leaks and pipes"],
  ["drains", "Drains"],
  ["toilets", "Toilets"],
  ["faucets", "Faucets and sinks"],
  ["urgent", "Urgent calls"],
  ["other", "Other jobs"],
];
const topic = (r: Review) => topicOf[r.service] ?? "other";

/** The review shown large in the hero: the start of one real review, word for word. */
function featured(name: string, words: string) {
  const r = publicReviews.find((x) => x.name === name);
  if (!r || !r.text.startsWith(words))
    throw new Error(`reviews: no review by ${name} starting "${words}"`);
  return { review: r, words };
}
const hero = featured(
  "Ansah K.",
  "I had a persistent leak that three other plumbers couldn't locate. Roman came in and figured it out quickly where others had failed.",
);

// The summary on this page (Seva, 2026-12-11): no counts or chart, just what customers keep saying, each point backed
// by a few words from one real review. The build fails if a quote stops matching its review.
function said(name: string, words: string) {
  const r = publicReviews.find((x) => x.name === name);
  if (!r || !r.text.includes(words))
    throw new Error(`reviews: no review by ${name} with "${words}"`);
  return { name, words };
}
const summary = [
  {
    title: "Quick to answer, on time",
    quote: said("Michael F.", "responded within minutes of my inquiry"),
  },
  {
    title: "Explains what's wrong",
    quote: said(
      "Wi Y.",
      "clearly explained situation and how it would be resolved",
    ),
  },
  {
    title: "Clean, careful work",
    quote: said("Daphne N.", "he did a very clean and excellent job"),
  },
  {
    title: "Would hire us again",
    quote: said(
      "Ray S.",
      "I will definitely hire him again for any future plumbing jobs.",
    ),
  },
];

const initials = (name: string) =>
  name
    .replace(/[^A-Za-z ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

export default function ReviewsPage() {
  const tt = business.thumbtack;
  const list = [...publicReviews].sort(newestFirst);

  return (
    <>
      <section className="phead rev-hero">
        <HeroLines variant="head" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
            </nav>
            <p className="eyebrow">Reviews</p>
            <h1>What our customers say</h1>
            <p className="lede">
              These reviews come from our{" "}
              <ThumbtackLink>Thumbtack profile</ThumbtackLink>, copied word for
              word, spelling and all.
            </p>
            <ul className="rev-stats">
              <li>
                <b>{tt.rating}</b>
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>
                <span>from {tt.reviewCount} reviews</span>
              </li>
              <li>
                <b>{tt.hiredCount}</b>
                <span>times hired on {reviewSource}</span>
              </li>
              <li>
                <b>{tt.award}</b>
                <span>{reviewSource} award</span>
              </li>
            </ul>
            <div className="cta">
              <a className="btn btn-primary" href={smsHref}>
                Text us a photo
              </a>
              <a className="btn btn-ghost" href="#all-title">
                Read the reviews
              </a>
            </div>
          </div>

          <div className="rev-feature">
            <figure className="rev-big">
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>
              <blockquote>
                <p>
                  &ldquo;{hero.words}
                  &rdquo;
                </p>
              </blockquote>
              <figcaption>
                <span className="rev-avatar" aria-hidden="true">
                  {initials(hero.review.name)}
                </span>
                <span>
                  <b>{hero.review.name}</b>
                  {hasDate(hero.review)
                    ? hero.review.date
                    : hero.review.service}{" "}
                  · {reviewSource}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <CustomerPhotos />

      <section className="section rev-themes" aria-labelledby="themes-title">
        <div className="wrap themes-grid">
          <div>
            <p className="eyebrow">In their words</p>
            <h2 id="themes-title">What our customers say about us</h2>
            <p className="intro">
              We work hard to do every job well, and our customers notice. Read
              through the reviews and the same things keep coming up: we answer
              fast and show up on time, we explain what&apos;s wrong before we
              fix it, we leave the place clean, and people would call us again
              and tell their friends.
            </p>
          </div>
          <ul className="say-cards">
            {summary.map((x) => (
              <li key={x.title}>
                <h3>{x.title}</h3>
                <p>
                  &ldquo;{x.quote.words}&rdquo;
                  <span>{x.quote.name}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section rev-all" aria-labelledby="all-title">
        <div className="wrap">
          <p className="eyebrow">Every review</p>
          <h2 id="all-title">{list.length} reviews, word for word</h2>
          <ReviewWall
            topics={topicLabels
              .map(([value, label]) => ({
                value,
                label,
                count: list.filter((r) => topic(r) === value).length,
              }))
              .filter((t) => t.count > 0)}
            items={list.map((r) => {
              const slug = reviewServiceSlug(r);
              return {
                key: r.id,
                topic: topic(r),
                node: (
                  <figure className="review wall-card">
                    <figcaption>
                      <span className="rev-avatar" aria-hidden="true">
                        {initials(r.name)}
                      </span>
                      <span>
                        <b>{r.name}</b>
                        <span>
                          {slug ? (
                            <Link href={serviceHref(slug)}>
                              {serviceLabel(slug)}
                            </Link>
                          ) : (
                            r.service
                          )}
                          {hasDate(r) && <> · {r.date}</>}
                        </span>
                      </span>
                    </figcaption>
                    <blockquote>
                      {r.text.split(/\n+/).map((t, i) => (
                        <p key={i}>{t}</p>
                      ))}
                    </blockquote>
                  </figure>
                ),
              };
            })}
          />
          <div className="urgent">
            <div>
              <b>Have a problem like one of these?</b>
              <p>
                Text us a photo. We&apos;ll tell you what we see and when we can
                come.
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
