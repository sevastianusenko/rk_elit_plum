import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "@/components/MobileMenu";
import { business, smsHref, telHref } from "@/lib/business";

const nav = [
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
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
          <span>Owner-operated, based in {business.address.city}, {business.address.region}</span>
          <span className="right">Text a photo before you book a visit</span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Link className="logo" href="/" aria-label={`${business.brand} home`}>
            {/* Polished copper logo (Seva, 2026-12-17, kept). Original: assets/logo/2026-12-17/. A raster render, so
                next/image serves it resized as WebP/AVIF. It replaced the flat navy SVG, whose originals are in assets/logo/2026-12-09/. */}
            <Image src="/logo-copper.png" alt={business.brand} width={171} height={62} loading="eager" fetchPriority="high" />
          </Link>
          <nav className="nav" aria-label="Main">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </nav>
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
