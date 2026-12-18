import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AreaMap } from "@/components/AreaMap";
import { LeadForm } from "@/components/LeadForm";
import { ThumbtackLink } from "@/components/ThumbtackLink";
import { areaHref } from "@/lib/areas";
import { business, smsHref, telHref } from "@/lib/business";
import { regionPages } from "@/lib/cities";
import { photoSize, photoSrc, projects } from "@/lib/projects";
import { reviewSource } from "@/lib/reviews";
import { HeroLines } from "@/components/HeroLines";

// Hours: times only, the days are not confirmed yet (question 1). The street isn't shown until question 2.
// The reply time is business.replyWithin, the same as on the home and About pages.
export const metadata: Metadata = {
  title: "Contact us: call or text a photo",
  description: `Call or text ${business.phone.display}, or send the form with a photo of the problem. ${business.brand} is based in ${business.address.city}, ${business.address.region}, and works across Bucks County, Philadelphia and New Jersey.`,
  alternates: { canonical: "/contact" },
};

// Line icons on a 24px grid, stroke follows currentColor (same drawing rules as WhyIcons).
const icon: Record<string, ReactNode> = {
  text: (
    <>
      <path d="M6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-8A2.5 2.5 0 0 1 6.5 3z" />
      <path d="M8 12l2.5-3 2 2 1.5-1.5L16 12" />
    </>
  ),
  call: (
    <path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 5.2 5.2l1.4-2.1 4.2 1.6V17a2 2 0 0 1-2 2A15.5 15.5 0 0 1 3 5.5a2 2 0 0 1 2-2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  badge: (
    <>
      <path d="M12 3l7 3v5c0 4.4-3 8.2-7 10-4-1.8-7-5.6-7-10V6l7-3z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </>
  ),
};

function Icon({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon[name]}
    </svg>
  );
}

const sendList = [
  {
    title: "A photo of the problem",
    text: "One wide shot so we see the room, then one up close on the leak, the drain or the part.",
  },
  {
    title: "Where it is",
    text: "Kitchen, bathroom, basement or outside, and which floor.",
  },
  {
    title: "Since when",
    text: "When you first noticed it, and whether it's getting worse.",
  },
  { title: "Your town or ZIP", text: "So we can tell you when we can come." },
];

// Hero photos: a finished kitchen faucet (J76) and, inside the example text, the old faucet from another job (J48).
function shot(id: string, n: number) {
  const ph = projects
    .find((p) => p.id === id)
    ?.photos.find((x) => x.out.endsWith(`-${n}.jpg`));
  if (!ph) throw new Error(`contact: photo ${id}-${n} missing`);
  return { ...ph, ...photoSize(ph.out) };
}
const heroPhoto = shot("J76", 2);
const threadPhoto = shot("J48", 1);

export default function ContactPage() {
  const a = business.address;
  const tt = business.thumbtack;

  const ways = [
    {
      key: "text",
      label: "Text a photo",
      note: "The fastest way to get an answer",
      href: smsHref,
      value: business.phone.display,
    },
    {
      key: "call",
      label: "Call",
      note: "When it's easier to talk it through",
      href: telHref,
      value: business.phone.display,
    },
    {
      key: "mail",
      label: "Email",
      note: "For longer questions, photos as attachments",
      href: `mailto:${business.email}`,
      value: business.email,
    },
  ];

  return (
    <>
      <section className="phead contact-hero">
        <HeroLines variant="head" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
            </nav>
            <p className="eyebrow">Contact</p>
            <h1>Text us a photo, call, or send the form</h1>
            <p className="lede">
              The fastest way is a text with a photo of the problem. We look at
              it, tell you what we see, and say when we can come.
            </p>
            <ul className="cways">
              {ways.map((w) => (
                <li key={w.key}>
                  <a className={`cway is-${w.key}`} href={w.href}>
                    <span className="cway-icon">
                      <Icon name={w.key} />
                    </span>
                    <span className="cway-text">
                      <b>{w.label}</b>
                      <small>{w.note}</small>
                    </span>
                    <span className="cway-value">{w.value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* UNCONFIRMED: example exchange, not a real one (question 8), labeled "Example" on screen like the home page. */}
          <div className="ch-visual">
            <div className="ch-photo">
              <Image
                src={photoSrc(heroPhoto.out)}
                alt={heroPhoto.alt}
                width={heroPhoto.width}
                height={heroPhoto.height}
                sizes="(max-width: 760px) 80vw, (max-width: 1080px) 60vw, 420px"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div
              className="thread"
              role="figure"
              aria-label={`Example of a text exchange with ${business.brand}`}
            >
              <div className="thread-head">
                <span>Example: text to {business.phone.display}</span>
              </div>
              <div className="msg me">
                <Image
                  className="msg-img"
                  src={photoSrc(threadPhoto.out)}
                  alt={threadPhoto.alt}
                  width={threadPhoto.width}
                  height={threadPhoto.height}
                  sizes="112px"
                />
                <p className="bubble">
                  Kitchen faucet keeps dripping and the handle came off. Can you
                  replace it?
                </p>
              </div>
              <div className="msg him">
                <p className="bubble">
                  Yes, that one is worn out. We&apos;ll put in a new faucet.
                  What day works for you?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section lead contact-form"
        id="request"
        aria-labelledby="request-title"
      >
        <div className="wrap">
          <div className="lead-aside">
            <p className="eyebrow">The form</p>
            <h2 id="request-title">Tell us what&apos;s going on</h2>
            <p>
              A few words about the problem and a photo or two. It goes straight
              to our inbox.
            </p>
            <h3 className="next-title">What happens next</h3>
            <ol className="next-steps">
              <li>We look at your photos.</li>
              <li>We reply with what we see and when we can come.</li>
              <li>We come out, find where the problem starts and fix it.</li>
            </ol>
            <p className="alt">
              Faster: text <a href={smsHref}>{business.phone.display}</a>
            </p>
          </div>
          <LeadForm />
        </div>
      </section>

      <section className="section contact-tips" aria-labelledby="brief-title">
        <div className="wrap">
          <p className="eyebrow">Before you text</p>
          <h2 id="brief-title">What to put in your text</h2>
          <p className="intro">
            Four things that let us tell you what it is, and when we can come,
            from one message.
          </p>
          <ol className="tips">
            {sendList.map((s) => (
              <li key={s.title}>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
          <ul className="tips-strip">
            <li>
              <Icon name="clock" />
              <span>
                <b>{business.hours.label}</b>
                We answer within {business.replyWithin}
              </span>
            </li>
            <li>
              <Icon name="text" />
              <span>
                <b>Text or call</b>
                <a href={smsHref}>{business.phone.display}</a>
              </span>
            </li>
            <li>
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>
              <span>
                <b>
                  {tt.rating} from {tt.reviewCount} reviews
                </b>
                on <ThumbtackLink>{reviewSource}</ThumbtackLink>
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section
        className="section svc-where contact-where"
        aria-labelledby="where-title"
      >
        <div className="wrap">
          <div className="where-grid">
            <div>
              <p className="eyebrow">Where we are</p>
              <h2 id="where-title">Where we are and where we work</h2>
              <address className="nap-card">
                <b className="nap-name">{business.name}</b>
                <span className="nap-row">
                  <Icon name="pin" />
                  <span>
                    {a.street && (
                      <>
                        {a.street}
                        <br />
                      </>
                    )}
                    Based in {a.city}, {a.region} {a.postalCode}
                  </span>
                </span>
                <span className="nap-row">
                  <Icon name="clock" />
                  <span>Hours: {business.hours.label}</span>
                </span>
                <span className="nap-row">
                  <Icon name="call" />
                  <a href={telHref}>{business.phone.display}</a>
                </span>
                <span className="nap-row">
                  <Icon name="mail" />
                  <a href={`mailto:${business.email}`}>{business.email}</a>
                </span>
                <span className="nap-row">
                  <Icon name="badge" />
                  <span>
                    PA home improvement contractor registration{" "}
                    {business.registration.number}
                  </span>
                </span>
              </address>
              <p className="intro">
                We work across{" "}
                {regionPages.map((r, i) => (
                  <span key={r.slug}>
                    {i > 0 && (i === regionPages.length - 1 ? " and " : ", ")}
                    <Link href={areaHref(r.slug)}>{r.short}</Link>
                  </span>
                ))}
                . See the <Link href="/service-areas">service areas page</Link>{" "}
                for the towns where we&apos;ve done jobs.
              </p>
            </div>
            <AreaMap />
          </div>
        </div>
      </section>
    </>
  );
}
