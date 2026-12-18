import Image from "next/image";
import Link from "next/link";
import { MegaNav, type NavItem } from "@/components/MegaNav";
import { MobileMenu } from "@/components/MobileMenu";
import { areaHref, regions } from "@/lib/areas";
import { business, smsHref, telHref } from "@/lib/business";
import { citiesInRegion } from "@/lib/cities";
import { getServicePage } from "@/lib/service-pages";
import { serviceGroups, serviceHref } from "@/lib/services";

// Mega menu (Seva, 2026-12-17). Services: every group in services.ts, with the pages that exist. Service Areas: every region with
// the towns that have a page of their own (cities.ts), so a new town page shows up here by itself.
const nav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    mega: {
      // Only services that have a page yet, like the home grid and the /services hub.
      columns: serviceGroups
        .map((g) => ({
          title: g.title,
          links: g.links.filter((l) => getServicePage(l.slug)).map((l) => ({ label: l.label, href: serviceHref(l.slug) })),
        }))
        .filter((g) => g.links.length > 0),
      aside: {
        title: "Not sure what it is?",
        text: "Text us a photo of the leak, the drain or the part. We'll tell you what it looks like before anyone drives out.",
      },
      all: { label: "All services", href: "/services" },
    },
  },
  {
    label: "Service Areas",
    href: "/service-areas",
    mega: {
      columns: regions.map((r) => {
        const towns = citiesInRegion(r.slug).map((c) => ({ label: c.town, href: areaHref(c.slug) }));
        // A region without town pages yet (Bucks, Philadelphia) still gets a line, so its column isn't empty.
        return {
          title: r.name,
          href: areaHref(r.slug),
          links: towns.length ? towns : [{ label: "See jobs in this area", href: areaHref(r.slug) }],
        };
      }),
      aside: {
        title: `Based in ${business.address.city}, ${business.address.region}`,
        text: "We work across Bucks County, Philadelphia, the suburbs and New Jersey. The towns listed are the ones with jobs and photos to show.",
      },
      all: { label: "See every town on the map", href: "/service-areas" },
    },
  },
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="topbar">
        <div className="wrap">
          {/* Filled out (Seva, 2026-12-17): the bar had 2 short lines and looked empty. Everything here is a fact
              already shown elsewhere on the site. Narrow screens drop items from the middle (globals.css). */}
          <span className="tb-item">Owner-operated, based in {business.address.city}, {business.address.region}</span>
          <Link className="tb-rating" href="/reviews">
            <span className="tb-stars" aria-hidden="true">★★★★★</span>
            <b>{business.thumbtack.rating}</b> from {business.thumbtack.reviewCount} reviews on Thumbtack
          </Link>
          <div className="tb-right">
            <span className="tb-item tb-hours">Hours: {business.hours.label}</span>
            <a className="tb-cta" href={smsHref}>Text a photo before you book a visit</a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link className="logo" href="/" aria-label={`${business.brand} home`}>
            {/* Polished copper logo (Seva, 2026-12-17, kept). Original: assets/logo/2026-12-17/. A raster render, so
                next/image serves it resized as WebP/AVIF. It replaced the flat navy SVG, whose originals are in assets/logo/2026-12-09/. */}
            <Image src="/logo-copper.png" alt={business.brand} width={171} height={62} loading="eager" fetchPriority="high" />
          </Link>
          <MegaNav
            items={nav}
            cta={<a className="btn btn-primary" href={smsHref}>Text us a photo</a>}
          />
          <a className="phone" href={telHref}>
            <b>{business.phone.display}</b>
            <small>Call or text us</small>
          </a>
          <a className="btn btn-primary" href={smsHref}>Text a photo</a>
          <MobileMenu items={nav} />
        </div>
      </header>
    </>
  );
}
