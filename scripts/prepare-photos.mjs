// Prepares job photos for the site: resize, compress, rename, and strip all metadata.
// Client photos carry GPS of customers' homes, so nothing from EXIF may reach public/.
// Usage: npm run photos
//   - scripts/photos.manifest.json  -> public/img/            (hero and other one-off photos)
//   - src/data/projects.json        -> public/img/projects/   (every photo of every project)
//   - src/data/customer-photos.json -> public/img/customers/  (photos customers posted on Thumbtack)
// Also writes src/data/photo-sizes.json (width/height of each project photo, for next/image).

import { readFile, writeFile, mkdir, access, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(here, "..");
const projectRoot = path.resolve(siteRoot, "..");
const imgDir = path.join(siteRoot, "public", "img");
const projectsDir = path.join(imgDir, "projects");
const sizesFile = path.join(siteRoot, "src", "data", "photo-sizes.json");

const manifest = JSON.parse(await readFile(path.join(here, "photos.manifest.json"), "utf8"));
const projectData = JSON.parse(await readFile(path.join(siteRoot, "src", "data", "projects.json"), "utf8"));
const customerData = JSON.parse(await readFile(path.join(siteRoot, "src", "data", "customer-photos.json"), "utf8"));
const customersDir = path.join(imgDir, "customers");

const jobs = [
  // Photos customers posted on Thumbtack: public/img/customers/, sized for next/image.
  ...customerData.photos.map((p) => ({
    src: `assets/thumbtack/photos/from-customers/${p.file}`,
    out: p.out,
    dir: customersDir,
    maxSide: 1400,
    sized: true,
  })),
  ...manifest.photos.map((p) => ({ src: p.src, out: p.out, dir: imgDir, maxSide: p.maxSide ?? 1600, sized: false })),
  ...projectData.projects.flatMap((proj) =>
    proj.photos.map((ph) => ({
      src: ph.src ?? `assets/client-photos/${ph.file}`,
      out: ph.out,
      dir: projectsDir,
      maxSide: 1600,
      sized: true,
      crop: ph.crop,
      blur: ph.blur,
    })),
  ),
];

await mkdir(projectsDir, { recursive: true });
await mkdir(customersDir, { recursive: true });

const seen = new Set();
const sizes = {};
let failed = 0;
const onlyNew = process.argv.includes("--only-new");

for (const job of jobs) {
  if (!/^[a-z0-9-]+\.jpg$/.test(job.out)) {
    console.error(`bad name (lowercase words and dashes, .jpg): ${job.out}`);
    failed++;
    continue;
  }
  const key = path.join(job.dir, job.out);
  if (seen.has(key)) {
    console.error(`duplicate output name: ${job.out}`);
    failed++;
    continue;
  }
  seen.add(key);

  const out = key;
  const exists = await access(out).then(() => true, () => false);
  if (!(onlyNew && exists)) {
    // .rotate() applies the EXIF orientation before metadata is dropped. sharp writes no metadata unless asked.
    let input = sharp(path.join(projectRoot, job.src)).rotate();
    if (job.blur?.length) {
      // Blur boxes (fractions of the upright photo) hide labels, addresses and barcodes that can't be cropped out.
      const { data, info } = await input.toBuffer({ resolveWithObject: true });
      const patches = [];
      for (const b of job.blur) {
        const box = {
          left: Math.round(b.left * info.width),
          top: Math.round(b.top * info.height),
          width: Math.round(b.width * info.width),
          height: Math.round(b.height * info.height),
        };
        const patch = await sharp(data).extract(box).blur(40).toBuffer();
        patches.push({ input: patch, left: box.left, top: box.top });
      }
      input = sharp(await sharp(data).composite(patches).toBuffer());
    }
    if (job.crop) {
      // Crop (fractions of the upright photo) keeps only the work: no rooms, belongings or reflections.
      const { data, info } = await input.toBuffer({ resolveWithObject: true });
      const c = job.crop;
      input = sharp(data).extract({
        left: Math.round(c.left * info.width),
        top: Math.round(c.top * info.height),
        width: Math.round(c.width * info.width),
        height: Math.round(c.height * info.height),
      });
    }
    await input
      .resize({ width: job.maxSide, height: job.maxSide, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(out);
  }

  const meta = await sharp(out).metadata();
  if (meta.exif || meta.xmp || meta.iptc) {
    console.error(`metadata left in ${job.out}`);
    failed++;
  }
  if (job.sized) sizes[job.out] = { width: meta.width, height: meta.height };
  const kb = Math.round((await stat(out)).size / 1024);
  console.log(`${job.out}  ${meta.width}x${meta.height}  ${kb} KB  no metadata`);
}

await writeFile(sizesFile, JSON.stringify(sizes, null, 2) + "\n");
console.log(`${jobs.length} photos, sizes written to src/data/photo-sizes.json`);

if (failed) {
  console.error(`${failed} photo(s) failed`);
  process.exit(1);
}
