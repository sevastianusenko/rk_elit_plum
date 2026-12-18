// Regions from plan/SITE-STRUCTURE.md. Region pages are built in stage 3.

export const regions = [
  { name: "Bucks County, PA", slug: "bucks-county-pa" },
  { name: "Philadelphia, PA", slug: "philadelphia-pa" },
  { name: "Montgomery County, PA", slug: "montgomery-county-pa" },
  { name: "Main Line & Chester County, PA", slug: "main-line-chester-county-pa" },
  { name: "Delaware County, PA", slug: "delaware-county-pa" },
  { name: "South Jersey", slug: "south-jersey" },
  { name: "Princeton & Trenton, NJ", slug: "princeton-trenton-nj" },
] as const;

export const areaHref = (slug: string) => `/service-areas/${slug}`;
