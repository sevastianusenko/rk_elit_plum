// Collects articles from plan/blog/*.json (see plan/blog/BRIEF.md) into src/data/blog.json.
// Drops the writer's `doubts` (notes for Roman, never shown) and checks every link target.
// Usage: node scripts/build-blog.mjs
import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, "..");
const blogDir = path.resolve(siteRoot, "..", "plan", "blog");
const projects = JSON.parse(await readFile(path.join(siteRoot, "src", "data", "projects.json"), "utf8")).projects;
const pageSlugs = new Set(projects.filter((p) => !p.gallery).map((p) => p.slug));
const servicesSrc = await readFile(path.join(siteRoot, "src", "lib", "services.ts"), "utf8");
const serviceSlugs = new Set([...servicesSrc.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]));

// Month the articles were written; shown as "Updated" on each article.
const UPDATED = "2026-12";

const files = (await readdir(blogDir)).filter((f) => /^[a-z]-.*\.json$/.test(f)).sort();
const articles = [];
for (const f of files) for (const a of JSON.parse(await readFile(path.join(blogDir, f), "utf8"))) {
  const { doubts, ...rest } = a;
  // A section may be only a list; the page expects paragraphs to exist.
  // Key order in the draft decides whether the list or the paragraphs come first.
  const sections = rest.sections.map((s) => {
    const keys = Object.keys(s);
    const listFirst = Boolean(s.list && s.paragraphs) && keys.indexOf("list") < keys.indexOf("paragraphs");
    return { h2: s.h2, paragraphs: s.paragraphs ?? [], ...(s.list ? { list: s.list } : {}), ...(listFirst ? { listFirst } : {}) };
  });
  articles.push({ ...rest, sections, updated: rest.updated ?? UPDATED });
}
const articleSlugs = new Set(articles.map((a) => a.slug));

const problems = [];
for (const a of articles) {
  if (!serviceSlugs.has(a.service)) problems.push(`${a.slug}: unknown service ${a.service}`);
  const text = JSON.stringify([a.sections, a.faq, a.excerpt]);
  for (const [, href] of text.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const [, kind, slug] = href.split("/");
    const ok =
      (kind === "services" && serviceSlugs.has(slug)) ||
      (kind === "projects" && pageSlugs.has(slug)) ||
      (kind === "blog" && articleSlugs.has(slug)) ||
      (kind === "service-areas");
    if (!ok) problems.push(`${a.slug}: broken link ${href}`);
  }
  if (!text.includes(`](/services/${a.service})`)) problems.push(`${a.slug}: no link to its service page`);
  for (const id of a.projects ?? []) if (!projects.some((p) => p.id === id && !p.gallery)) problems.push(`${a.slug}: project ${id} has no page`);
}

await writeFile(path.join(siteRoot, "src", "data", "blog.json"), JSON.stringify({ articles }, null, 2) + "\n");
const words = (a) => JSON.stringify([a.sections, a.faq]).replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").split(/\s+/).length;
for (const a of articles) console.log(`${a.slug.padEnd(36)} ${String(words(a)).padStart(5)} words  -> ${a.service}`);
console.log(`${articles.length} articles`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
