import type { Metadata } from "next";
import Link from "next/link";
import { business, telHref } from "@/lib/business";

// Plain-language policy that matches what the site actually does (src/app/api/lead/route.ts): no cookies, no
// analytics, fonts served from this site, the form is emailed to us. Update it if analytics or tracking is ever added.
// Draft for Seva and Roman to approve; not legal advice.
export const metadata: Metadata = {
  title: "Privacy policy",
  description: `What ${business.brand} does with the phone number, message, address, email and photos you send through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="page">
      <div className="wrap legal">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
        </nav>
        <h1>Privacy policy</h1>
        <p>Last updated December 2026.</p>
        <p>
          This site belongs to {business.name}, {business.address.city}, {business.address.region}. This
          page says what we collect through the site and what we do with it.
        </p>

        <h2>What we collect</h2>
        <p>
          Only what you send us in the request form: your phone number, your message (with your name if
          you write it), your address and email if you add them, and any photos you attach. If you text, call or email us instead, we get what you send that way.
        </p>
        <p>
          The site sets no cookies, runs no analytics or ad trackers, and loads its fonts from this site rather than
          from Google. The company that hosts the site keeps standard server logs, such as IP addresses and the pages
          requested, to keep it running and secure.
        </p>

        <h2>What we do with it</h2>
        <p>
          The form is delivered to our email inbox through an email delivery service. We use what you send to answer
          you, look at the problem, and schedule and do the work. We don&apos;t sell or rent it, and we don&apos;t add
          you to a mailing list.
        </p>
        <p>
          Job photos on this site are photos we took at our own jobs. We don&apos;t put a customer&apos;s name or
          address on them, and we remove the location data stored inside the photo files.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep requests and photos as long as they are useful for the job, a warranty question or our records.
          Ask us and we&apos;ll delete what you sent.
        </p>

        <h2>Your choices</h2>
        <p>
          To see, correct or delete what you sent us, call or text <a href={telHref}>{business.phone.display}</a> or
          email <a href={`mailto:${business.email}`}>{business.email}</a>.
        </p>
        <p>This site is for adults arranging plumbing work and isn&apos;t meant for children.</p>
      </div>
    </section>
  );
}
