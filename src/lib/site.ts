// Where the site lives and whether it is open to search engines. Both come from the environment at deploy:
//   NEXT_PUBLIC_SITE_URL  the domain, e.g. https://rkprimeplumb.com (question 9: registrar and access still unknown)
//   SITE_LIVE=true        only after Seva's "yes" to launch: turns on indexing in <meta robots> and robots.txt
// Until then every page is noindex and robots.txt blocks all crawlers.
// With no domain set, a Vercel build uses its own address, so the share image (og:image) and canonical links
// work on a temporary address too. Without that they would point at localhost and the link preview has no picture.
const vercelHost =
  process.env.VERCEL_ENV === "production" ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL;
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3107")
).replace(/\/$/, "");
export const siteLive = process.env.SITE_LIVE === "true";
export const abs = (path: string) => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
