import { ThumbtackLink } from "@/components/ThumbtackLink";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { business, smsHref, telHref } from "@/lib/business";
import { serviceGroups, serviceHref } from "@/lib/services";
import { AreaMap } from "@/components/AreaMap";
import { BeforeAfter } from "@/components/BeforeAfter";
import { LeadForm } from "@/components/LeadForm";
import { LineIcon, type LineIconName } from "@/components/LineIcon";
import { ProjectCard } from "@/components/ProjectCard";
import { WhyUs } from "@/components/WhyUs";
import { areaHref } from "@/lib/areas";
import { regionPages } from "@/lib/cities";
import { HeroLines } from "@/components/HeroLines";
import { ServiceIcon, type ServiceIconName } from "@/components/ServiceIcons";
import {
  getProject,
  photoSize,
  monthLabel,
  photoSrc,
  place,
  projectHref,
  projects,
  serviceLabel,
} from "@/lib/projects";
import mapData from "@/data/area-map.json";
import { articleCover } from "@/lib/blog-photos";
import { ReviewRow } from "@/components/ReviewRow";
import { HeroStories, type HeroStory } from "@/components/HeroStories";
import { getServicePage } from "@/lib/service-pages";
import {
  articleHref,
  getArticle,
  readingMinutes,
  type Article,
} from "@/lib/blog";

// Home page draft (stage 1). Copy marked UNCONFIRMED waits on Roman (plan/QUESTIONS-ROMAN.md) and is removed if he says no.

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Hero (Seva, 2026-12-17): six slides that change by themselves. Each slide is one real job: the large photo is
// the finished work, the small photo in the text thread is the same job before we came, and both link to the job.
// UNCONFIRMED: the texts are examples, not real exchanges (question 8), labeled "Example" on screen. The visit
// times in the replies are made up for the example.
const heroStories: HeroStory[] = [
  {
    slug: "kitchen-sink-trap-replacement-west-philadelphia-pa",
    label: "Kitchen sink",
    after: 3,
    before: 1,
    // Keeps the blurred patch near the top of this photo out of the small picture.
    position: "50% 88%",
    ask: "Found a leak under the kitchen sink this morning. Do I need someone today?",
    reply: "That trap is corroded through. Put a bowl under it. We can be there tomorrow at 9.",
  },
  {
    slug: "corroded-tub-drain-and-supply-lines-ambler-pa",
    label: "Tub drain",
    after: 8,
    before: 1,
    ask: "Ceiling under our bathroom is wet and peeling. What do I do?",
    reply: "Looks like the tub drain above it. Don't use that tub. We can be there today at 2.",
  },
  {
    slug: "outdoor-faucet-replacement-wynnefield-philadelphia-pa",
    label: "Outdoor faucet",
    after: 3,
    before: 1,
    ask: "Outside faucet drips even when it's shut. Can it wait?",
    reply: "It can wait a day. Close the valve for that line inside. We can come tomorrow at 10.",
  },
  {
    slug: "clog-trap-and-faucet-repairs-montgomery-township-nj",
    label: "Bathroom sink",
    after: 7,
    before: 2,
    // The faucet sits low in this photo, behind the text thread: enlarge the photo from its bottom edge.
    zoom: { scale: 1.5, origin: "50% 100%" },
    ask: "Bathroom sink won't drain. Here's what's under it.",
    reply: "That flex piece catches everything. Skip the drain cleaner. We can come tomorrow at 1.",
  },
  {
    slug: "toilet-shut-off-valve-replacement-south-philadelphia-pa",
    label: "Toilet valve",
    after: 2,
    before: 1,
    // Same reason: the new valve is in the lower right, where the thread covers the photo.
    zoom: { scale: 1.5, origin: "100% 100%" },
    ask: "The valve behind the toilet is rusty and the floor is wet.",
    reply: "Don't force that handle. Put a towel under it. We can be there today at 4.",
  },
  {
    slug: "main-shut-off-valve-replacement-south-philadelphia-pa",
    label: "Main shut-off valve",
    after: 2,
    before: 1,
    // The valve is in the upper part of this tall photo.
    position: "50% 22%",
    ask: "Main valve in the basement is rusted and won't turn. Is that a problem?",
    reply: "It is if a pipe breaks. Don't force it. We can swap it tomorrow at 11.",
  },
].map((c) => {
  const project = getProject(c.slug);
  if (!project) throw new Error(`home: no project ${c.slug}`);
  const shot = (n: number) => {
    const ph = project.photos.find((x) => x.out === `${c.slug}-${n}.jpg`);
    if (!ph) throw new Error(`home: no photo ${n} in ${c.slug}`);
    return ph;
  };
  const after = shot(c.after);
  const before = shot(c.before);
  return {
    key: c.slug,
    href: projectHref(project.slug),
    label: c.label,
    place: place(project),
    main: { src: photoSrc(after.out), alt: after.alt, zoom: c.zoom },
    thumb: { src: photoSrc(before.out), alt: before.alt, ...photoSize(before.out), position: c.position },
    ask: c.ask,
    reply: c.reply,
  };
});

// The small photo beside the slides stays: the cast iron stack is the big job next to the everyday repairs.
const heroSide = (() => {
  const project = getProject("cast-iron-stack-replacement-ardmore-pa");
  if (!project) throw new Error("home: no project cast-iron-stack-replacement-ardmore-pa");
  return {
    project,
    photo: "cast-iron-stack-replacement-ardmore-pa-6.jpg",
    label: "Cast iron stack",
    alt: "PVC wye and branch joined to old cast iron by a rubber coupling, stone wall behind.",
  };
})();

// "How it works" (Seva, 2026-12-17): the three steps are shown on one real job, a clogged laundry tub in West
// Philadelphia (K25). Its three photos are the tub full of water, the sludge that came out, and the new trap.
// The labels say what each photo shows, not who took it.
const howJob = (() => {
  const p = projects.find((x) => x.id === "K25");
  if (!p) throw new Error("home: no project K25 for the how-it-works photos");
  return p;
})();
const howShots = ["Before", "What we found", "After"].map((label, i) => ({ ...shot(howJob.id, i + 1), label }));

// Finds photo n of a job by its id, with the size the image needs.
function shot(id: string, n: number) {
  const ph = projects.find((p) => p.id === id)?.photos.find((x) => x.out.endsWith(`-${n}.jpg`));
  if (!ph) throw new Error(`home: photo ${id}-${n} missing`);
  return { ...ph, ...photoSize(ph.out) };
}

// "What we fix": one finished job on top of each group card. None of them repeats in the hero or in the jobs below.
const groupPhotos: Record<ServiceIconName, { photo: ReturnType<typeof shot>; position: string }> = {
  leak: { photo: shot("J42", 3), position: "50% 42%" },
  drain: { photo: shot("J25", 1), position: "50% 48%" },
  toilet: { photo: shot("T-158", 3), position: "50% 42%" },
  faucet: { photo: shot("K73", 3), position: "50% 52%" },
  pipe: { photo: shot("K62", 9), position: "50% 50%" },
  heater: { photo: shot("T-010", 2), position: "50% 38%" },
  outdoor: { photo: shot("J73", 3), position: "50% 55%" },
  build: { photo: shot("K8", 8), position: "50% 48%" },
};

// The job with the slider: both photos were taken from the same spot, so the old drain turns into the new one.
const slideJob = (() => {
  const p = getProject("tub-drain-replacement-collingswood-nj");
  if (!p) throw new Error("home: no project tub-drain-replacement-collingswood-nj");
  return { project: p, before: shot(p.id, 1), after: shot(p.id, 2) };
})();

// Photo beside the "Why" cards: new copper behind a tub in Ambler.
const whyPhoto = shot("K69", 6);

// What helps us answer from a text or the form. Short version of the list on the contact page.
const helps: { icon: LineIconName; title: string; text: string }[] = [
  { icon: "camera", title: "Two photos", text: "One wide shot of the room, one up close on the leak or the part." },
  { icon: "clock", title: "Since when", text: "When you first noticed it, and whether it's getting worse." },
  { icon: "pin", title: "Your town or ZIP", text: "So we can tell you when we can come." },
];

// One article each for the top three priority services: leaks, drains, toilets.
const homeArticles = [
  "pinhole-leaks-copper-pipe",
  "shower-drain-standing-water",
  "how-to-stop-a-running-toilet",
]
  .map(getArticle)
  .filter((a): a is Article => Boolean(a));

// Same numbers as the service-areas page: every town with a dot on the map, every job behind those dots.
const mapTowns = mapData.towns as { jobs: number }[];
const townCount = mapTowns.length;
const mapJobs = mapTowns.reduce((n, t) => n + t.jobs, 0);

function StepPhoto({ shot }: { shot: (typeof howShots)[number] }) {
  return (
    <div className="step-photo">
      <Image
        src={photoSrc(shot.out)}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes="(max-width: 760px) 92vw, 360px"
      />
      <span className="collage-tag">{shot.label}</span>
    </div>
  );
}

export default function Home() {
  const tt = business.thumbtack;
  const recent = projects.filter((p) => p.id !== slideJob.project.id).slice(0, 3);
  // Only jobs with a page of their own: the smaller ones (photos and a caption) are not behind these cards.
  const jobCount = projects.length;

  return (
    <>
      <section className="hero">
        <HeroLines />
        <div className="wrap">
          <div>
            <p className="eyebrow">
              Owner-operated, based in {business.address.city},{" "}
              {business.address.region}
            </p>
            <h1>
              Plumber in Bucks County, Philadelphia &amp; New Jersey.{" "}
              {/* UNCONFIRMED: the reply time (business.replyWithin) is Seva's word, 2026-12-17. */}
              <em>Text a photo, we answer within an hour.</em>
            </h1>
            {/* UNCONFIRMED: "usually the same day or the next" (question 4). */}
            <p className="lede">
              At {business.brand} we answer our own phone, look at your photo,
              and tell you what it is before we drive out. Leaks, clogs, toilets, faucets and pipe
              repairs, usually the same day or the next.
            </p>
            <div className="cta" id="hero-cta">
              <a className="btn btn-primary" href={smsHref}>
                Text a photo to {business.phone.display}
              </a>
              <a className="btn btn-ghost" href={telHref}>
                Call us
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

          <div className="hv">
            <HeroStories
              stories={heroStories}
              phone={business.phone.display}
              brand={business.brand}
              replyWithin={business.replyWithin}
            />
            <Link
              className="collage-item hv-side"
              href={projectHref(heroSide.project.slug)}
            >
              <Image
                src={photoSrc(heroSide.photo)}
                alt={heroSide.alt}
                fill
                sizes="(max-width: 760px) 40vw, 200px"
                loading="eager"
              />
              <span className="collage-tag">
                {heroSide.label}
                <small>{place(heroSide.project)}</small>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <div className="trust">
        <div className="wrap">
          <ul>
            <li>
              {/* Seva, 2026-12-17. UNCONFIRMED with Roman: the reply time (business.replyWithin). */}
              <LineIcon name="clock" />
              <b>Answer within {business.replyWithin}</b>to your text or call
            </li>
            <li>
              {/* Seva, 2026-12-17: "100% satisfied customers" in place of "Hired 292 times". */}
              <LineIcon name="star" />
              <b>100% satisfied customers</b>hired {tt.hiredCount} times on Thumbtack
            </li>
            <li>
              <LineIcon name="award" />
              <b>{tt.award}</b>Thumbtack award
            </li>
            <li>
              <LineIcon name="wrench" />
              <b>No subcontractors</b>we do the work ourselves
            </li>
            <li>
              <LineIcon name="badge" />
              <b>1-year warranty</b>on labor
            </li>
          </ul>
        </div>
      </div>

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="sec-split">
            <div>
              <p className="eyebrow">What we fix</p>
              <h2 id="services-title">
                From a dripping faucet to a cracked cast iron stack
              </h2>
            </div>
            <div>
              {/* UNCONFIRMED: "price before I start" (question 3). */}
              <p className="intro">
                Most calls are small repairs done in one visit. The bigger ones,
                like replacing old galvanized or cast iron pipe, we plan with
                you and price before we start.
              </p>
              <p className="more-links">
                <Link href="/services">See every service with photos</Link>
              </p>
            </div>
          </div>
          <div className="grid home-svcs">
            {serviceGroups.map((group) => (
              <article className="card" key={group.title}>
                <div className="card-photo">
                  <Image
                    src={photoSrc(groupPhotos[group.icon].photo.out)}
                    alt={groupPhotos[group.icon].photo.alt}
                    fill
                    sizes="(max-width: 760px) 40vw, (max-width: 1080px) 50vw, 290px"
                    style={{ objectPosition: groupPhotos[group.icon].position }}
                  />
                </div>
                <div className="card-head">
                  <ServiceIcon name={group.icon} />
                  <h3>{group.title}</h3>
                </div>
                <ul>
                  {group.links
                    .filter((link) => getServicePage(link.slug))
                    .map((link) => (
                      <li key={link.slug}>
                        <Link href={serviceHref(link.slug)}>{link.label}</Link>
                      </li>
                    ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="urgent urgent-home">
            <span className="urgent-icon">
              <LineIcon name="drop" />
            </span>
            <div>
              <b>Water on the floor right now?</b>
              <p>
                Close the main valve, then call or text. We&apos;ll tell you how
                soon we can be there.
              </p>
            </div>
            <a className="btn btn-primary" href={telHref}>
              Call {business.phone.display}
            </a>
          </div>
        </div>
      </section>

      <section className="section home-how" aria-labelledby="how-title">
        <div className="wrap">
          <div className="sec-split">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 id="how-title">From your first text to the finished job</h2>
            </div>
            <div>
              <p className="intro">
                Here are the three steps on one real job: a laundry tub in{" "}
                {place(howJob)} that had stopped draining.
              </p>
              <p className="more-links">
                <Link href={projectHref(howJob.slug)}>See this job</Link>
              </p>
            </div>
          </div>
          <ol className="steps">
            <li>
              <StepPhoto shot={howShots[0]} />
              <h3>Text us a photo</h3>
              <p>
                Send a photo of the leak, the drain or the part. We tell you
                what it looks like before anyone drives out.
              </p>
            </li>
            <li>
              <StepPhoto shot={howShots[1]} />
              <h3>We find where it starts</h3>
              <p>
                On site we trace the problem to its source before we cut or
                replace anything, and we explain what we found.
              </p>
            </li>
            <li>
              <StepPhoto shot={howShots[2]} />
              <h3>We fix it and show you</h3>
              <p>
                We take photos as we go. Each{" "}
                <Link href="/projects">project page</Link> shows what was wrong
                and the before and after.
              </p>
            </li>
          </ol>
          <div className="cta how-cta">
            <a className="btn btn-primary" href={smsHref}>
              Text a photo to {business.phone.display}
            </a>
            <a className="btn btn-ghost" href={telHref}>
              Call us
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="jobs-title">
        <div className="wrap">
          <div className="sec-split">
            <div>
              <p className="eyebrow">Recent jobs</p>
              <h2 id="jobs-title">
                Plumbing jobs we&apos;ve done, with before and after photos
              </h2>
            </div>
            <div>
              <p className="intro">
                Each job has its own page: what was wrong, what we found and
                what we did.
              </p>
              <p className="more-links">
                <Link href="/projects">
                  See all {jobCount} projects
                </Link>
              </p>
            </div>
          </div>
          <article className="ba-feature">
            <BeforeAfter
              before={{ src: photoSrc(slideJob.before.out), alt: slideJob.before.alt }}
              after={{ src: photoSrc(slideJob.after.out), alt: slideJob.after.alt }}
              sizes="(max-width: 1080px) 100vw, 620px"
              position="50% 30%"
            />
            <div className="ba-text">
              <p className="pcard-service">{serviceLabel(slideJob.project.service)}</p>
              <h3>{slideJob.project.title}</h3>
              <p className="pcard-meta">
                {place(slideJob.project)} · {monthLabel(slideJob.project.month)}
              </p>
              <dl>
                <div>
                  <dt>What was wrong</dt>
                  <dd>
                    The brass drain and overflow under a cast iron tub had green
                    corrosion at the joints.
                  </dd>
                </div>
                <div>
                  <dt>What we did</dt>
                  <dd>
                    Took the brass out and put in a new PVC tub drain, overflow
                    and tailpiece on the drain line already there.
                  </dd>
                </div>
              </dl>
              <p className="ba-link">
                <Link href={projectHref(slideJob.project.slug)}>See this job</Link>
              </p>
            </div>
          </article>
          <div className="pgrid">
            {recent.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          {/* Seva, 2026-12-17: a large "see more" button under the cards. */}
          <p className="more-btn">
            <Link className="btn btn-primary" href="/projects">
              See more jobs
            </Link>
          </p>
        </div>
      </section>

      <WhyUs photo={{ src: photoSrc(whyPhoto.out), alt: whyPhoto.alt }} />

      <ReviewRow picks={[]} />

      <section className="section home-reading" aria-labelledby="reading-title">
        <div className="wrap">
          <div className="sec-split">
            <div>
              <p className="eyebrow">Before you call</p>
              <h2 id="reading-title">
                Plumbing questions, answered from our jobs
              </h2>
            </div>
            <div>
              <p className="intro">
                What&apos;s likely going on, what you can safely check yourself,
                and when it&apos;s time to call.
              </p>
              <p className="more-links">
                <Link href="/blog">All articles</Link>
              </p>
            </div>
          </div>
          <ul className="blog-cards">
            {homeArticles.map((a) => {
              const ph = articleCover(a.slug)?.photo;
              return (
                <li key={a.slug}>
                  <Link href={articleHref(a.slug)} className="blog-card">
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
                        {serviceLabel(a.service)}
                      </span>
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
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section svc-where" aria-labelledby="where-title">
        <div className="wrap">
          <div className="where-grid">
            <div>
              <p className="eyebrow">Where we work</p>
              <h2 id="where-title">
                Plumber in Bucks County, Philadelphia and New Jersey
              </h2>
              <p className="intro">
                We&apos;re based in {business.address.city},{" "}
                {business.address.region}, in Lower Bucks County. From there we
                take jobs across Bucks and Montgomery counties, in Philadelphia,
                along the Main Line, in Delaware County and over the river in
                New Jersey.
              </p>
              <p className="intro intro-2">
                Each dot on the map is a town where we&apos;ve done a job. Pick
                your area to see the work from there.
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
                  <b>{mapJobs}</b>
                  <span>jobs with photos</span>
                </li>
              </ul>
              <ul className="town-list">
                {regionPages.map((r) => (
                  <li key={r.slug}>
                    <Link href={areaHref(r.slug)}>
                      {r.name}
                      <svg
                        className="go"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </li>
                ))}
                {/* Seven areas leave one free place in two columns: the way to the full map. */}
                <li>
                  <Link className="town-all" href="/service-areas">
                    Every town on the map
                    <svg className="go" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
              </ul>
            </div>
            <div className="areas-map-card">
              <AreaMap />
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
              Same as a text: a few words about the problem and a photo or two.
              We&apos;ll reply with what we see and when we can come.
            </p>
            <ul className="lead-helps">
              {helps.map((h) => (
                <li key={h.title}>
                  <LineIcon name={h.icon} />
                  <b>{h.title}</b>
                  <span>{h.text}</span>
                </li>
              ))}
            </ul>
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
