// Photos customers posted on our Thumbtack profile. Prepared by scripts/prepare-photos.mjs (no metadata).
import data from "@/data/customer-photos.json";
import { photoSize } from "@/lib/projects";

export type CustomerPhoto = { src: string; alt: string; width: number; height: number };

export const customerPhotos: CustomerPhoto[] = data.photos.map((p) => ({
  src: `/img/customers/${p.out}`,
  alt: p.alt,
  ...photoSize(p.out),
}));
