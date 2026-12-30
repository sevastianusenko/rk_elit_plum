import type { Metadata } from "next";
import { business, smsHref, telHref } from "@/lib/business";

// The other landing page of the form without scripts: nothing was sent (src/app/api/lead/route.ts).
export const metadata: Metadata = { title: "The form didn't go through", robots: { index: false, follow: false } };

export default function RequestProblemPage() {
  return (
    <section className="page">
      <div className="wrap legal">
        <h1>The form didn&apos;t go through</h1>
        <p>We didn&apos;t get your request. Go back and check the phone number, or text or call us instead.</p>
        <p className="cta-pair">
          <a className="btn btn-primary" href={smsHref}>Text {business.phone.display}</a>{" "}
          <a className="btn btn-ghost" href={telHref}>Call us</a>
        </p>
      </div>
    </section>
  );
}
