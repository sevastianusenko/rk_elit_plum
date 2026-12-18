import type { MetadataRoute } from "next";
import { abs, siteLive } from "@/lib/site";

// Before launch everything is blocked. After launch: open to all, with AI search crawlers named one by one
// (plan/SITE-STRUCTURE.md) so a blanket rule elsewhere can't shut them out by accident.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  if (!siteLive) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: aiCrawlers, allow: "/", disallow: "/api/" },
    ],
    sitemap: abs("/sitemap.xml"),
  };
}
