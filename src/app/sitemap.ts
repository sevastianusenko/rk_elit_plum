import type { MetadataRoute } from "next";
import { areaHref } from "@/lib/areas";
import { articleHref, articles } from "@/lib/blog";
import { cityPages, regionPages } from "@/lib/cities";
import { projectHref, projects } from "@/lib/projects";
import { servicePages } from "@/lib/service-pages";
import { serviceHref } from "@/lib/services";
import { abs } from "@/lib/site";

// Every published page. No lastModified on pages without a real date: a made-up date is worse than none.
// Project pages carry the month the job was done, articles their "updated" date.
const main = ["/", "/services", "/service-areas", "/projects", "/reviews", "/blog", "/about", "/contact", "/sitemap", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...main.map((p) => ({ url: abs(p) })),
    ...servicePages.map((s) => ({ url: abs(serviceHref(s.slug)) })),
    ...regionPages.map((r) => ({ url: abs(areaHref(r.slug)) })),
    ...cityPages.map((c) => ({ url: abs(areaHref(c.slug)) })),
    ...projects.map((p) => ({ url: abs(projectHref(p.slug)), ...(p.month ? { lastModified: `${p.month}-01` } : {}) })),
    ...articles.map((a) => ({ url: abs(articleHref(a.slug)), ...(a.updated ? { lastModified: a.updated } : {}) })),
  ];
}
