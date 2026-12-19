import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { business, telHref } from "@/lib/business";
import { serviceGroups, serviceHref } from "@/lib/services";
import { regions, areaHref } from "@/lib/areas";

// The year is read when the page is built, inside a cached function, so the page stays prerendered.
// Without cacheLife the default profile applies and every page on the site is re-rendered every 15 minutes
// (the footer is on all of them). "weeks" re-renders at most once a week, soon enough for a new year.
async function buildYear() {
  "use cache";
  cacheLife("weeks");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await buildYear();
  // Footer lists the first link of each service group: the main page of that group.
  const mainServices = serviceGroups.map((g) => g.links[0]);

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <Link className="logo" href="/" aria-label={`${business.brand} home`}>
              {/* Same copper logo as the header; it reads on the dark footer as it is. */}
              <Image src="/logo-copper.png" alt={business.brand} width={176} height={64} />
            </Link>
            <address>
              {business.name}
              <br />
              PA HIC registration {business.registration.number}
              <br />
              Hours: {business.hours.label}
              <br />
              {business.address.city}, {business.address.region} {business.address.postalCode}
              <br />
              <a href={telHref}>{business.phone.display}</a>
              <br />
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </address>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {mainServices.map((s) => (
                <li key={s.slug}><Link href={serviceHref(s.slug)}>{s.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Service areas</h2>
            <ul>
              {regions.map((r) => (
                <li key={r.slug}><Link href={areaHref(r.slug)}>{r.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>More</h2>
            <ul>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/reviews">Reviews</Link></li>
              <li><Link href="/blog">Articles</Link></li>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/sitemap">Site map</Link></li>
            </ul>
          </div>
        </div>
        <div className="foot-legal">
          <span>© {year} {business.name}</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          {/* Seva, 2026-12-19: credit the studio that made the site, linked as on the studio's other client sites. */}
          <span>Website by <a href="https://seva-web-studio.com">Seva Web Studio</a></span>
        </div>
      </div>
    </footer>
  );
}
