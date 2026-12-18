// Thumbtack reviews (src/data/reviews.json, built by scripts/build-reviews.mjs). Shown with their source.
import data from "@/data/reviews.json";

export type Review = { id: string; name: string; date: string; service: string; text: string };

export const reviewSource = data.source;
export const reviews = data.reviews as Review[];

export function getReview(name: string, date: string, quote?: string): Review {
  const r = reviews.find((x) => x.name === name && x.date === date);
  if (!r) throw new Error(`reviews.ts: no review by ${name} on ${date}`);
  // A quote is a cut, never a rewrite: every piece between "…" must appear word for word in the review.
  for (const piece of quote?.split("…").map((t) => t.trim()).filter(Boolean) ?? []) {
    if (!r.text.includes(piece)) throw new Error(`reviews.ts: quote from ${name} is not in the review: "${piece}"`);
  }
  return r;
}

// Off the site: reviews that mention gas work (we don't advertise it, plan/DIRECTION.md) and reviews that quote a
// dollar amount (no prices anywhere on the site). This hides 2 critical reviews (Autumn O., Lance S.): Seva confirmed hiding them, 2026-12-08.
export const publicReviews = reviews.filter(
  (r) => r.service !== "Gas Line Installation" && !/\bgas\b/i.test(r.text) && !/\$\s?\d/.test(r.text),
);

/** Dates like "Jul 21, 2026" parse; relative ones from the scrape ("3 weeks ago") don't and are shown without a date. */
export const hasDate = (r: Review) => !/ago$/.test(r.date);
const time = (r: Review) => (hasDate(r) ? Date.parse(r.date) : 0);
export const newestFirst = (a: Review, b: Review) => time(b) - time(a);

/** Letters for the round mark beside a reviewer's name: "Ansah K." → "AK". */
export const initials = (name: string) =>
  name
    .replace(/[^A-Za-z ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

/** Thumbtack category → our service page, so each review can link to the work it is about. */
const categoryPage: Record<string, string> = {
  "Plumbing Pipe Repair": "leak-repair",
  "Plumbing Pipe Installation or Replacement": "pipe-replacement",
  "Plumbing Drain Repair": "drain-clog-repair",
  "Toilet Repair": "toilet-repair",
  "Toilet Installation or Replacement": "toilet-repair",
  "Sink or Faucet Repair": "faucet-replacement",
  "Sink or Faucet Installation or Replacement": "faucet-replacement",
  "Shower and Bathtub Repair": "shower-valve-replacement",
  "Water Heater Repair or Maintenance": "water-heater-repair",
  "Sump Pump Installation or Replacement": "sump-pump-replacement",
  "Garbage Disposal Installation": "garbage-disposal-installation",
};
export const reviewServiceSlug = (r: Review): string | null => categoryPage[r.service] ?? null;

/** What clients bring up most, counted from the review text itself. Each review counts once per theme. */
const themes = [
  { label: "On time", test: /\bon time\b|punctual|\bprompt/i },
  { label: "Explained the problem", test: /explain/i },
  { label: "Quick", test: /\bquick|\bfast\b|right away|same day/i },
  { label: "Professional", test: /professional/i },
  { label: "Clean work", test: /\bclean/i },
  { label: "Knowledgeable", test: /knowledg/i },
  { label: "Honest", test: /\bhonest/i },
  { label: "Fair price", test: /reasonabl|fair price|fairly priced|affordable|fair and/i },
  { label: "Would recommend", test: /recommend/i },
];
export const reviewThemes = themes
  .map((t) => ({ label: t.label, count: publicReviews.filter((r) => t.test.test(r.text)).length }))
  .sort((a, b) => b.count - a.count);

export type ReviewPick = { name: string; date: string; quote?: string };

// Reviews for the row on the home, About and service pages. Read one by one and picked because they say
// what the job was and how it went. Left out: reviews that argue about the price and reviews about work
// we don't advertise (drywall, outlets, heating). The order mixes the kinds of work.
const rowPool = (
  [
    ["Ansah K.", "May 1, 2026"],
    ["Millie S.", "Sep 30, 2025"],
    ["Capricia W.", "Sep 5, 2025"],
    ["Michael F.", "Sep 28, 2026"],
    ["Vlad L.", "Oct 21, 2025"],
    ["Queen'S Q.", "Oct 23, 2025"],
    ["Trushti P.", "Oct 28, 2025"],
    ["Ray S.", "Jul 21, 2026"],
    ["Juanita B.", "Feb 16, 2026"],
    ["Melissa N.", "Mar 25, 2025"],
    ["KAMIA H.", "Oct 24, 2025"],
    ["Steven G.", "Jul 22, 2026"],
    ["Kristine L.", "Apr 7, 2025"],
    ["CARMEN R.", "Aug 6, 2026"],
    ["Mic S.", "Jul 9, 2026"],
    ["Pradeep G.", "May 6, 2026"],
    ["Marcella L.", "Apr 24, 2025"],
    ["Terry C.", "Feb 11, 2025"],
    ["Shrihari G.", "Mar 26, 2026"],
    ["Kelly A.", "Feb 16, 2026"],
    ["Arabinda P.", "Nov 5, 2024"],
    ["Janelle M.", "Dec 7, 2024"],
    ["Yelena M.", "Apr 28, 2026"],
    ["Amy P.", "Dec 14, 2024"],
    ["Jonathan W.", "Jan 29, 2026"],
    ["Suresh b.", "Jan 11, 2025"],
    ["Mike d.", "Jun 8, 2026"],
    ["Carlos L.", "Apr 4, 2025"],
    ["Tanya N.", "Dec 11, 2024"],
    ["Lori B.", "Apr 30, 2026"],
    ["Sheila B.", "Dec 18, 2025"],
    ["Isaree I.", "Mar 12, 2026"],
    ["Julia M.", "Aug 5, 2025"],
    ["Anny H.", "Jun 10, 2026"],
    ["Kayla O.", "Jun 4, 2026"],
    ["Venkata A.", "Jul 3, 2026"],
    ["Wi Y.", "Aug 5, 2026"],
  ] as const
).map(([name, date]) => {
  const r = getReview(name, date);
  if (!publicReviews.includes(r)) throw new Error(`reviews.ts: ${name} is not a public review`);
  return r;
});

/** The page's own picks first, then reviews about the same service, then the rest of the pool. */
export function reviewRow(picks: ReviewPick[], service?: string, total = 6): { review: Review; quote?: string }[] {
  const out: { review: Review; quote?: string }[] = picks.map((p) => ({
    review: getReview(p.name, p.date, p.quote),
    quote: p.quote,
  }));
  const seen = new Set(out.map((x) => x.review.id));
  const same = service ? rowPool.filter((r) => reviewServiceSlug(r) === service) : [];
  for (const r of [...same, ...rowPool]) {
    if (out.length >= total) break;
    if (seen.has(r.id)) continue;
    seen.add(r.id);
    out.push({ review: r });
  }
  return out;
}
