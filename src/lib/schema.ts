// JSON-LD builders. One place for the business node, so every page points at the same @id.
// Rules (plan/BUILD-PLAN.md, stage 8): no AggregateRating, no license (the PA registration is not one), no street
// until Roman confirms it. Hours: Mon–Sat 8–6 (Seva, 2026-12-18), as on Google Business Profile.
import { business } from "@/lib/business";
import { regionPages } from "@/lib/cities";
import { photoSrc, projects, serviceLabel } from "@/lib/projects";
import { getServicePage, type ServicePage } from "@/lib/service-pages";
import { serviceGroups, serviceHref } from "@/lib/services";
import { abs, siteUrl } from "@/lib/site";

const businessId = `${siteUrl}/#business`;

/** Reference to the business node that the layout puts on every page. */
export const businessRef = { "@id": businessId };

/** The full business node, rendered once per page by the root layout. Pages point at it with businessRef. */
export function businessNode() {
  const sameAs = [business.thumbtack.url, ...business.profiles].filter(Boolean);
  return {
    "@type": "Plumber",
    "@id": businessId,
    name: business.brand,
    legalName: business.name,
    url: siteUrl,
    // Same copper logo as the header (529×192 PNG). Google wants a raster or SVG of at least 112px a side.
    logo: abs("/logo-copper.png"),
    image: abs(photoSrc(heroImage())),
    description: `Owner-operated plumbing company based in ${business.address.city}, ${business.address.region}. Leaks, faucets, toilets, water heaters, repiping and drains, with photos from real jobs.`,
    telephone: business.phone.e164,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      ...(business.address.street ? { streetAddress: business.address.street } : {}),
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    areaServed: regionPages.map((r) => ({ "@type": "AdministrativeArea", name: r.name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: business.hours.days.map((d) => `https://schema.org/${d}`),
      opens: business.hours.opens,
      closes: business.hours.closes,
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      name: "Pennsylvania Home Improvement Contractor Registration",
      credentialCategory: "registration",
      identifier: business.registration.number,
      expires: business.registration.expires,
      recognizedBy: { "@type": "GovernmentOrganization", name: business.registration.issuer },
      validIn: { "@type": "State", name: business.registration.state },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Plumbing services",
      itemListElement: serviceGroups.map((g) => ({
        "@type": "OfferCatalog",
        name: g.title,
        itemListElement: g.links
          .filter((l) => getServicePage(l.slug))
          .map((l) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: l.label, url: abs(serviceHref(l.slug)) } })),
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** A job photo for the business node: the after photo of the first service page. */
function heroImage() {
  const s = getServicePage("toilet-flange-replacement")!;
  const p = projects.find((x) => x.id === s.heroProject)!;
  return p.photos[s.heroPhotos ? s.heroPhotos[1] : p.photos.length - 1].out;
}

/** Business + website, for the root layout. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(),
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: business.brand,
        publisher: businessRef,
        inLanguage: "en-US",
      },
    ],
  };
}

/** Markdown-style [label](href) links in content strings, reduced to their label. */
const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

type Crumb = { name: string; path: string };

export function breadcrumbs(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

/** Service + BreadcrumbList + FAQPage for one service page, as a single @graph. */
export function serviceJsonLd(s: ServicePage, parent?: { slug: string }) {
  const url = abs(serviceHref(s.slug));
  const hero = projects.find((p) => p.id === s.heroProject);
  const after = hero && hero.photos[s.heroPhotos ? s.heroPhotos[1] : hero.photos.length - 1];
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    ...(parent ? [{ name: serviceLabel(parent.slug), path: serviceHref(parent.slug) }] : []),
    { name: serviceLabel(s.slug), path: serviceHref(s.slug) },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.h1,
        serviceType: serviceLabel(s.slug),
        description: s.metaDescription,
        url,
        ...(after ? { image: abs(photoSrc(after.out)) } : {}),
        provider: businessRef,
        areaServed: regionPages.map((r) => ({ "@type": "AdministrativeArea", name: r.name })),
      },
      { ...breadcrumbs(crumbs), "@id": `${url}#breadcrumbs` },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: s.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
        })),
      },
    ],
  };
}

/** The /services hub: the list of service pages plus breadcrumbs. */
export function servicesHubJsonLd(items: { name: string; slug: string }[]) {
  const url = abs("/services");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: "Plumbing services",
        about: businessRef,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: items.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.name,
            url: abs(serviceHref(it.slug)),
          })),
        },
      },
      { ...breadcrumbs([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]), "@id": `${url}#breadcrumbs` },
    ],
  };
}
