import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { LineIcon, type LineIconName } from "@/components/LineIcon";
import { PipeLine } from "@/components/PipeLine";
import { business, smsHref, telHref } from "@/lib/business";
import { getServicePage } from "@/lib/service-pages";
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

// Services in the footer: the main page of every group, then the ones people ask for most. Pages that exist only.
const footerServices = [
  ...serviceGroups.map((g) => g.links[0]),
  ...serviceGroups.flatMap((g) => g.links.slice(1, 2)),
]
  .filter((s) => getServicePage(s.slug))
  .slice(0, 14);

const pages = [
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/reviews" },
  { label: "Articles", href: "/blog" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export async function SiteFooter() {
  const year = await buildYear();
  const tt = business.thumbtack;
  const [google, facebook] = business.profiles;
  const ways: { icon: LineIconName; label: string; value: string; href?: string }[] = [
    { icon: "text", label: "Text a photo", value: business.phone.display, href: smsHref },
    { icon: "call", label: "Call us", value: business.phone.display, href: telHref },
    { icon: "mail", label: "Email", value: business.email, href: `mailto:${business.email}` },
    { icon: "clock", label: "Hours", value: business.hours.label },
  ];

  return (
    <footer className="footer">
      {/* The copper pipe from the hero, run along the top edge (Seva, 2026-12-30: a fuller footer). */}
      <PipeLine />
      <div className="wrap">
        <ul className="foot-ways">
          {ways.map((w) => {
            const inner = (
              <>
                <span className="foot-icon">
                  <LineIcon name={w.icon} />
                </span>
                <span>
                  <small>{w.label}</small>
                  <b>{w.value}</b>
                </span>
              </>
            );
            return <li key={w.label}>{w.href ? <a href={w.href}>{inner}</a> : <div>{inner}</div>}</li>;
          })}
        </ul>

        <div className="cols">
          <div className="foot-brand">
            <Link className="logo" href="/" aria-label={`${business.brand} home`}>
              {/* Same copper logo as the header; it reads on the dark footer as it is. */}
              <Image src="/logo-copper.png" alt={business.brand} width={220} height={80} />
            </Link>
            <p>
              Owner-operated plumber in {business.address.city}, {business.address.region}. Leaks, clogs, toilets,
              faucets and pipe repairs across {business.serviceArea}.
            </p>
            <p className="foot-score">
              <span className="stars" aria-hidden="true">★★★★★</span>
              <span>
                <b>{tt.rating}</b> from {tt.reviewCount} reviews
              </span>
            </p>
            <ul className="foot-social" aria-label="Our profiles">
              {[
                { label: "Google", href: google },
                { label: "Facebook", href: facebook },
                { label: "Thumbtack", href: tt.url },
              ].map((x) => (
                <li key={x.label}>
                  <a href={x.href} target="_blank" rel="noopener">
                    {x.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="foot-services">
            <h2>Services</h2>
            <ul>
              {footerServices.map((s) => (
                <li key={s.slug}><Link href={serviceHref(s.slug)}>{s.label}</Link></li>
              ))}
            </ul>
            <p className="foot-all"><Link href="/services">All services</Link></p>
          </div>
          <div>
            <h2>Service areas</h2>
            <ul>
              {regions.map((r) => (
                <li key={r.slug}><Link href={areaHref(r.slug)}>{r.name}</Link></li>
              ))}
            </ul>
            <p className="foot-all"><Link href="/service-areas">See the map</Link></p>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              {pages.map((p) => (
                <li key={p.href}><Link href={p.href}>{p.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="foot-legal">
          <p>
            <span>© {year} {business.name}</span>
            <span>{business.address.city}, {business.address.region} {business.address.postalCode}</span>
            <span>PA HIC registration {business.registration.number}</span>
          </p>
          <p>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/sitemap">Site map</Link>
            {/* Seva, 2026-12-19: credit the studio that made the site, linked as on the studio's other client sites. */}
            <span>Website by <a href="https://seva-web-studio.com">Seva Web Studio</a></span>
          </p>
        </div>
      </div>
    </footer>
  );
}
