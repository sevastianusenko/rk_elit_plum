import { ThumbtackLink } from "@/components/ThumbtackLink";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { ProjectCard } from "@/components/ProjectCard";
import { business, smsHref, telHref } from "@/lib/business";
import { cityPages } from "@/lib/cities";
import {
  projects,
  smallJobs,
  projectHref,
  photoSrc,
  photoSize,
} from "@/lib/projects";
import { ReviewRow } from "@/components/ReviewRow";
import { publicReviews, reviewSource } from "@/lib/reviews";
import { HeroLines } from "@/components/HeroLines";

// Mission, values and the owner's quote come from Seva's brief of 2026-12-11 ("we want you to be comfortable…
// a dripping faucet can lead to big repairs… help fast, do it well, so you recommend us and the company grows").
// The quote is Roman's to approve before launch (plan/QUESTIONS-ROMAN.md, q31). Seva, 2026-12-11: keep it with
// Roman's name until he answers; the earlier no-name rule (2026-12-08) stays for all other copy. Every review line below is copied
// word for word from reviews.json; the build fails if one stops matching.
export const metadata: Metadata = {
  title: "About us: a plumber based in Southampton, PA",
  description: `${business.brand} is a plumbing company based in ${business.address.city}, ${business.address.region}. Our aim: get to you fast, fix the cause the first time, and keep a small leak from turning into a big repair.`,
  alternates: { canonical: "/about" },
};

const picks = [
  { name: "Alex G.", date: "May 17, 2025" },
  { name: "Sheila B.", date: "Dec 18, 2025" },
  { name: "Jai Y.", date: "Jan 10, 2025" },
  { name: "Kristine L.", date: "Apr 7, 2025" },
];

/** A short piece of a real review. Throws at build time if the words are not in that review. */
function said(name: string, words: string) {
  const r = publicReviews.find((x) => x.name === name);
  if (!r || !r.text.includes(words))
    throw new Error(`about: no review by ${name} with "${words}"`);
  return { name, words };
}

const values = [
  {
    title: "Fast, because water doesn't wait",
    text: "We answer texts and calls quickly and come out as soon as we can. A leak stopped today costs less than the same leak stopped next week.",
    quote: said(
      "Tori k.",
      "Came out within 24 hours and resolved the problem.",
    ),
  },
  {
    title: "Done right the first time",
    text: "We trace the water back to where it starts before we cut or replace anything, so you aren't calling us again for the same problem.",
    quote: said(
      "Trushti P.",
      "He quickly identified our leak issues and fixed everything in one visit.",
    ),
  },
  {
    title: "You see what we see",
    text: "Send a photo and we'll tell you what it looks like. On site we show you the problem and explain the fix before we start.",
    quote: said(
      "Mohamed F.",
      "made sure we understood and saw for ourselves the leaks and crack in our drain pipe",
    ),
  },
  {
    title: "Your home, treated with care",
    text: "We put on shoe covers at the door, and we clean up and take the trash with us when we leave.",
    quote: said("Queen'S Q.", "he cleaned after himself and took his trash"),
  },
  {
    title: "Our own work, and we stand behind it",
    text: "No subcontractors. The plumber you text is the one who does the job, and our labor carries a 1-year warranty.",
    quote: said(
      "Mr Z.",
      "Roman, the owner of Prime Plumbing, came out personally",
    ),
  },
];

function pageOf(id: string) {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`about: no project page for ${id}`);
  return p;
}
const ceilingJob = pageOf("J47");
const drainJob = pageOf("J9");

// Hero: two finished jobs (Seva, 2026-12-11: no before/after here, just a good-looking hero) and one line from a review.
// Seva, 2026-12-17: the large photo was the same kitchen sink as the home hero (J28), so it is now the concrete trough
// sink against the stone wall in Wallingford (K8).
function heroShot(id: string, n: number) {
  const ph = pageOf(id).photos.find((x) => x.out.endsWith(`-${n}.jpg`));
  if (!ph) throw new Error(`about: hero photo ${id}-${n} missing`);
  return { ...ph, ...photoSize(ph.out) };
}
const heroShots = [heroShot("K8", 8), heroShot("J84", 4)];

export default function AboutPage() {
  const tt = business.thumbtack;
  const jobs = projects.length + smallJobs.length;
  const recent = projects.slice(0, 3);
  const heroQuote = said(
    "CARMEN R.",
    "Clear communication, on time and thorough!",
  );
  const firstLeak = said(
    "Alex G.",
    "what we thought was a small leak turned out to be a major repair",
  );

  return (
    <>
      <section className="phead about-hero">
        <HeroLines variant="head" />
        <div className="wrap">
          <div className="about-hero-text">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
            </nav>
            <p className="eyebrow">About us</p>
            <h1>We fix it fast and do it right, so a small leak stays small</h1>
            <p className="lede">
              {business.brand} is a plumbing company based in{" "}
              {business.address.city}, {business.address.region}. We don&apos;t
              use subcontractors. The plumber who answers your text is the one
              who comes out and does the job.
            </p>
            <div className="cta">
              <a className="btn btn-primary" href={smsHref}>
                Text a photo to {business.phone.display}
              </a>
              <a className="btn btn-ghost" href={telHref}>
                Call us
              </a>
            </div>
            {/* Three facts only (Seva, 2026-12-11): rating, reply time, warranty. The reply time is business.replyWithin. */}
            <ul className="about-facts">
              <li>
                <b>{tt.rating} ★</b>from {tt.reviewCount} reviews on{" "}
                <ThumbtackLink>{reviewSource}</ThumbtackLink>
              </li>
              <li>
                <b>{business.replyWithin}</b>to answer your request
              </li>
              <li>
                <b>1 year</b>warranty on our labor
              </li>
            </ul>
            <p className="about-reg">
              Registered with the {business.registration.issuer} as a home
              improvement contractor, registration{" "}
              {business.registration.number}.{" "}
              <a
                href={business.registration.lookupUrl}
                target="_blank"
                rel="noopener"
              >
                Look it up on the state&apos;s search
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
          </div>

          <div className="ah-visual">
            {heroShots.map((ph, n) => (
              <div className={`ah-photo ah-photo-${n + 1}`} key={ph.out}>
                <Image
                  src={photoSrc(ph.out)}
                  alt={ph.alt}
                  width={ph.width}
                  height={ph.height}
                  sizes={
                    n === 0
                      ? "(max-width: 760px) 70vw, (max-width: 1080px) 50vw, 380px"
                      : "(max-width: 760px) 42vw, 230px"
                  }
                  {...(n === 0
                    ? {
                        loading: "eager" as const,
                        fetchPriority: "high" as const,
                      }
                    : {})}
                />
              </div>
            ))}
            <figure className="ah-note">
              <p className="ah-stars" aria-hidden="true">
                ★★★★★
              </p>
              <blockquote>&ldquo;{heroQuote.words}&rdquo;</blockquote>
              <figcaption>
                {heroQuote.name} on {reviewSource}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="mission-title">
        <div className="wrap mission">
          <div>
            <div className="mission-head">
              <p className="eyebrow">Our mission</p>
              <h2 id="mission-title">
                Keep your home comfortable and the small problems small
              </h2>
            </div>
            <div className="prose">
              <p>
                A dripping faucet or a slow leak under a sink looks like a small
                thing. Left alone, the water gets into the cabinet floor, the
                subfloor and the ceiling below. A repair that would have taken
                an hour turns into new drywall, new flooring and a much bigger
                bill.
              </p>
              <p>
                We see it on our own jobs: a{" "}
                <Link href={projectHref(ceilingJob.slug)}>
                  cracked drain elbow
                </Link>{" "}
                above a drywall ceiling with a stain spread around it, a{" "}
                <Link href={projectHref(drainJob.slug)}>sink drain</Link>{" "}
                corroded through its side under a vanity. One customer put it
                this way: &ldquo;{firstLeak.words}.&rdquo;
              </p>
              <p>
                So our goal is simple. Get to you as fast as we can, find where
                the problem really starts, and fix it properly the first time,
                so you can stop thinking about it.
              </p>
              <p>
                That&apos;s also how we want to grow. When the work is done
                right, people tell a neighbor, a friend or their family.
                We&apos;d like to earn that from every customer.
              </p>
            </div>
          </div>
          <figure className="owner-quote">
            <blockquote>
              <p>
                A drip is never just a drip. If nobody stops it early, the water
                finds its way into the floor and the ceiling, and then
                you&apos;re paying for a lot more than a plumber. I&apos;d
                rather come out fast, fix it right the first time, and have you
                tell your neighbors about us. That&apos;s how I want this
                company to grow.
              </p>
            </blockquote>
            <figcaption>
              <b>Roman Kondratiuk</b>
              <span>Owner and plumber, {business.brand}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section about-values" aria-labelledby="values-title">
        <div className="wrap">
          <p className="eyebrow">What we stand for</p>
          <h2 id="values-title">Our values</h2>
          <ol className="values">
            {values.map((v) => (
              <li key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
                <p className="value-quote">
                  &ldquo;{v.quote.words}&rdquo; <span>{v.quote.name}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-how" aria-labelledby="how-title">
        <div className="wrap">
          <p className="eyebrow">How we work</p>
          <h2 id="how-title">
            From your first text to the photo of the finished job
          </h2>
          <ol className="steps">
            <li>
              <h3>Text us a photo</h3>
              <p>
                Send a photo of the leak, the drain or the part. We tell you
                what it looks like before anyone drives out.
              </p>
            </li>
            <li>
              <h3>We find where it starts</h3>
              <p>
                On site we trace the problem to its source before we cut or
                replace anything, and we explain what we found.
              </p>
            </li>
            <li>
              <h3>We fix it and show you</h3>
              <p>
                We take photos as we go. That&apos;s where the {jobs} jobs on
                this site come from: each{" "}
                <Link href="/projects">project page</Link> shows what was wrong
                and the before and after.
              </p>
            </li>
          </ol>
          <p className="steps-note">
            We work in houses old and new across Bucks County, Philadelphia, the
            suburbs and New Jersey. See the{" "}
            <Link href="/service-areas">
              {cityPages.length} towns with jobs to show
            </Link>{" "}
            and the <Link href="/services">kinds of work we take</Link>.
          </p>
          <div className="pgrid about-jobs">
            {recent.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section about-say" aria-labelledby="say-title">
        <div className="wrap say-grid">
          <div>
            <p className="eyebrow">What others say about us</p>
            <h2 id="say-title">What our customers say about us</h2>
            <p className="intro">
              We work hard to do every job well, and our customers notice. Read
              through the reviews and the same things keep coming up: we answer
              fast and show up on time, we explain what&apos;s wrong before we
              fix it, we leave the place clean, and people would call us again
              and tell their friends.
            </p>
          </div>
          <div className="say-card">
            <p className="say-score">
              <b>{tt.rating}</b>
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>
              <span>
                {tt.reviewCount} reviews on{" "}
                <ThumbtackLink>{reviewSource}</ThumbtackLink>
              </span>
            </p>
            <Link className="say-more" href="/reviews">
              Read all {publicReviews.length} reviews word for word
            </Link>
          </div>
        </div>
      </section>

      <ReviewRow picks={picks} title="In their own words" />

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
