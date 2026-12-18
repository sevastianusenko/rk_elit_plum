import { business } from "@/lib/business";
import type { Metadata } from "next";
import Link from "next/link";
import { areaHref } from "@/lib/areas";
import { articleHref, articles } from "@/lib/blog";
import { cityName, citiesInRegion, regionPages } from "@/lib/cities";
import { fullTitle, projectHref, projects } from "@/lib/projects";
import { getServicePage } from "@/lib/service-pages";
import { serviceGroups, serviceHref } from "@/lib/services";

// HTML site map: every published page, built from the same data as the pages themselves.
export const metadata: Metadata = {
  title: "Site map",
  description: `Every page on the ${business.brand} site: services, service areas, projects and articles.`,
  alternates: { canonical: "/sitemap" },
};

const main = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Service areas", href: "/service-areas" },
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/reviews" },
  { label: "Articles", href: "/blog" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of use", href: "/terms" },
];

export default function SitemapPage() {
  return (
    <section className="page">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
        </nav>
        <h1>Site map</h1>
        <div className="sitemap-cols">
          <div>
            <h2>Main pages</h2>
            <ul>
              {main.map((m) => (
                <li key={m.href}>
                  <Link href={m.href}>{m.label}</Link>
                </li>
              ))}
            </ul>
            <h2 className="sitemap-gap">Articles</h2>
            <ul>
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link href={articleHref(a.slug)}>{a.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Services</h2>
            {serviceGroups.map((g) => {
              const links = g.links.filter((l) => getServicePage(l.slug));
              if (!links.length) return null;
              return (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <ul>
                    {links.map((l) => (
                      <li key={l.slug}>
                        <Link href={serviceHref(l.slug)}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div>
            <h2>Service areas</h2>
            {regionPages.map((r) => (
              <div key={r.slug}>
                <h3>
                  <Link href={areaHref(r.slug)}>{r.name}</Link>
                </h3>
                <ul>
                  {citiesInRegion(r.slug).map((c) => (
                    <li key={c.slug}>
                      <Link href={areaHref(c.slug)}>{cityName(c)}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <h2 className="sitemap-gap">Projects</h2>
        <ul className="town-list">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={projectHref(p.slug)}>{fullTitle(p)}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
