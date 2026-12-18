import type { Metadata } from "next";
import Link from "next/link";
import { business, telHref } from "@/lib/business";

// Plain-language terms for using the site. Nothing here sets prices, promises arrival times or adds to the warranty
// beyond what Roman confirmed (1 year on labor). Draft for Seva and Roman to approve; not legal advice.
export const metadata: Metadata = {
  title: "Terms of use",
  description: `Terms for using the ${business.brand} website: what the information on it is for, and how advice by text works.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="page">
      <div className="wrap legal">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
        </nav>
        <h1>Terms of use</h1>
        <p>Last updated December 2026.</p>
        <p>
          This site belongs to {business.name}, {business.address.city}, {business.address.region}. By
          using it you agree to these terms.
        </p>

        <h2>Information on this site</h2>
        <p>
          Our service pages, articles and answers are general information about plumbing. Every house is different, so
          they aren&apos;t a diagnosis of your problem. If water is leaking or you smell something wrong, shut off the
          water and call a professional.
        </p>

        <h2>Advice by text and photo</h2>
        <p>
          When you send a photo, we tell you what it looks like from the photo. That is our best read, not a final
          diagnosis. What the job involves is settled when we see it in person, and we agree on the work with you
          before we start.
        </p>

        <h2>Our work</h2>
        <p>
          Work we do for you is covered by what we agree on for that job. Our labor comes with a 1-year warranty.
          Parts and fixtures carry their makers&apos; warranties.
        </p>

        <h2>Photos and reviews</h2>
        <p>
          The job photos on this site come from our jobs. Please don&apos;t reuse them without asking. Reviews
          are copied word for word from our Thumbtack profile, with the reviewer&apos;s name as it appears there.
        </p>

        <h2>Links</h2>
        <p>Links to other sites are there for your convenience. We don&apos;t control those sites.</p>

        <h2>Questions</h2>
        <p>
          Call or text <a href={telHref}>{business.phone.display}</a> or email{" "}
          <a href={`mailto:${business.email}`}>{business.email}</a>. See also our <Link href="/privacy">privacy policy</Link>.
        </p>
      </div>
    </section>
  );
}
