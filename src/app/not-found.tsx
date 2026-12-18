import Link from "next/link";
import { business, smsHref } from "@/lib/business";
import { serviceGroups, serviceHref } from "@/lib/services";

export default function NotFound() {
  return (
    <section className="page">
      <div className="wrap">
        <p className="eyebrow">Page not found</p>
        <h1>This page isn&apos;t here.</h1>
        <p>
          It may have moved. If you have a plumbing problem, the quickest way is to text a photo to{" "}
          <a href={smsHref}><b>{business.phone.display}</b></a>.
        </p>
        <ul className="links">
          <li><Link href="/">Home</Link></li>
          {serviceGroups.map((g) => (
            <li key={g.title}><Link href={serviceHref(g.links[0].slug)}>{g.links[0].label}</Link></li>
          ))}
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>
    </section>
  );
}
