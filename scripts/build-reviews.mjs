// Copies Thumbtack reviews into src/data/reviews.json for the site: name, date, service, text only.
// Thumbtack's "[person name: Roman]" redaction markers are turned back into the plain name.
// Usage: node scripts/build-reviews.mjs
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, "..");
const src = path.resolve(siteRoot, "..", "assets", "thumbtack", "reviews.json");
const raw = JSON.parse(await readFile(src, "utf8"));

const clean = (t) => t.replace(/\[person name: ([^\]]+)\]/g, "$1").replace(/\s+\n/g, "\n").trim();
const reviews = raw
  .filter((r) => r.text && r.text.trim().length > 0)
  .map((r, i) => ({ id: `tt-${i + 1}`, name: r.name, date: r.date, service: r.service, text: clean(r.text) }));

await writeFile(path.join(siteRoot, "src", "data", "reviews.json"), JSON.stringify({ source: "Thumbtack", reviews }, null, 2) + "\n");
console.log(`${reviews.length} reviews with text`);
