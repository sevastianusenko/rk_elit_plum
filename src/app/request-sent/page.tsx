import type { Metadata } from "next";
import Link from "next/link";
import { business, smsHref } from "@/lib/business";

// Where the form lands when the page's scripts don't run (src/app/api/lead/route.ts). Not in the menu or the sitemap.
export const metadata: Metadata = { title: "Request sent", robots: { index: false, follow: false } };

export default function RequestSentPage() {
  return (
    <section className="page">
      <div className="wrap legal">
        <h1>We got your request</h1>
        <p>We&apos;ll call or text you back at the number you left.</p>
        <p>
          Have a photo of the problem? Text it to <a className="nowrap" href={smsHref}>{business.phone.display}</a>.
        </p>
        <p><Link className="btn btn-primary" href="/">Back to the home page</Link></p>
      </div>
    </section>
  );
}
