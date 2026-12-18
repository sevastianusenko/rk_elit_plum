import { business } from "@/lib/business";
import { articleHref, articles } from "@/lib/blog";
import { regionPages } from "@/lib/cities";
import { areaHref } from "@/lib/areas";
import { getServicePage } from "@/lib/service-pages";
import { serviceGroups, serviceHref } from "@/lib/services";
import { abs } from "@/lib/site";

// llms.txt (llmstxt.org): a plain summary of the site for AI search tools, built from the same data as the pages.
// Same rules as the site: no prices, no street until Roman confirms it, no gas work. Hours are times only, no days yet.
export function GET() {
  const a = business.address;
  const lines = [
    `# ${business.brand}`,
    "",
    `> ${business.brand} (legal name ${business.name}) is an owner-operated plumbing company based in ${a.city}, ${a.region} ${a.postalCode}. It works in homes and small businesses across Bucks County, Philadelphia, the Pennsylvania suburbs and New Jersey. Customers usually start by texting a photo of the problem to ${business.phone.display}.`,
    "",
    `- Phone and text: ${business.phone.display}`,
    `- Hours: ${business.hours.label}`,
    `- Email: ${business.email}`,
    `- Thumbtack: ${business.thumbtack.rating} stars from ${business.thumbtack.reviewCount} reviews, hired ${business.thumbtack.hiredCount} times, ${business.thumbtack.award}`,
    `- Warranty: ${business.warranty}`,
    `- Pennsylvania home improvement contractor registration: ${business.registration.number}`,
    `- No subcontractors: the plumber who answers is the one who does the work`,
    "",
    "## Services",
    "",
    ...serviceGroups.flatMap((g) => {
      const links = g.links.filter((l) => getServicePage(l.slug));
      if (!links.length) return [];
      return [
        `### ${g.title}`,
        "",
        ...links.map((l) => `- [${l.label}](${abs(serviceHref(l.slug))}): ${getServicePage(l.slug)!.metaDescription}`),
        "",
      ];
    }),
    "## Service areas",
    "",
    ...regionPages.map((r) => `- [${r.name}](${abs(areaHref(r.slug))})`),
    "",
    "## Articles",
    "",
    ...articles.map((x) => `- [${x.title}](${abs(articleHref(x.slug))}): ${x.metaDescription}`),
    "",
    "## Optional",
    "",
    `- [Projects with before and after photos](${abs("/projects")})`,
    `- [Reviews](${abs("/reviews")})`,
    `- [About](${abs("/about")})`,
    `- [Contact](${abs("/contact")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
