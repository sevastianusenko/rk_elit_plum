// Tell Bing, Yandex and others (IndexNow) about every URL in the live sitemap. Run ONLY after launch, with Seva's OK:
//   node scripts/indexnow.mjs https://rkprimeplumb.com
// The key is the name of the .txt file in public/ (IndexNow checks it at https://<host>/<key>.txt).
import { readdirSync } from "node:fs";

const site = (process.argv[2] ?? "").replace(/\/$/, "");
if (!/^https:\/\//.test(site)) throw new Error("Pass the live site URL, e.g. https://rkprimeplumb.com");
const key = readdirSync(new URL("../public", import.meta.url)).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) throw new Error("No IndexNow key file in public/");

const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.every((u) => u.startsWith(site))) throw new Error("Sitemap URLs don't match the site: is NEXT_PUBLIC_SITE_URL set?");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
