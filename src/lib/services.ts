// Service groups as they appear in the home page grid, the /services hub and the footer.
// Order follows the priority services in plan/DIRECTION.md: leaks, drains, toilets, faucets, repiping.
// Every slug matches a page in plan/SITE-STRUCTURE.md. Pages are built in stage 4.

import type { ServiceIconName } from "@/components/ServiceIcons";

export type ServiceLink = { label: string; slug: string };
/** intro: one line under the group heading on the /services hub. */
/** icon: drawing in src/components/ServiceIcons.tsx, shown in the card head on the home and area pages. */
export type ServiceGroup = { title: string; intro: string; icon: ServiceIconName; links: ServiceLink[] };

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Leaks & pipes",
    icon: "leak",
    intro: "Drips under a sink, a wet ceiling, a pipe split by a freeze, or a main valve that won't close.",
    links: [
      { label: "Leaking pipe repair", slug: "leak-repair" },
      { label: "Burst & frozen pipes", slug: "burst-pipe-repair" },
      { label: "Leaks under the kitchen sink", slug: "kitchen-sink-leak-repair" },
      { label: "Main shut-off valve", slug: "main-water-shut-off-valve-replacement" },
    ],
  },
  {
    title: "Drains & pumps",
    icon: "drain",
    intro: "Clogged sinks, tubs and main drains, and sump pumps in the basement.",
    links: [
      { label: "Clogged drains", slug: "drain-clog-repair" },
      { label: "Sump pumps", slug: "sump-pump-replacement" },
      { label: "All pump work", slug: "pumps" },
    ],
  },
  {
    title: "Toilets",
    icon: "toilet",
    intro: "Toilets that run, rock, clog or leak at the base.",
    links: [
      { label: "Toilet repair & install", slug: "toilet-repair" },
      { label: "Toilet leaking at the base", slug: "toilet-flange-replacement" },
      { label: "Upflush toilets", slug: "macerator-pump-repair" },
    ],
  },
  {
    title: "Faucets & fixtures",
    icon: "faucet",
    intro: "Kitchen and bathroom faucets, tub and shower valves, disposals and washer hookups.",
    links: [
      { label: "Faucet replacement", slug: "faucet-replacement" },
      { label: "Shower valves & tub spouts", slug: "shower-valve-replacement" },
      { label: "Garbage disposals", slug: "garbage-disposal-installation" },
      { label: "Washing machine boxes", slug: "washing-machine-box-installation" },
    ],
  },
  {
    title: "Pipe replacement",
    icon: "pipe",
    intro: "Old copper, galvanized and cast iron pipe, and the water line from the curb.",
    links: [
      { label: "Repiping", slug: "pipe-replacement" },
      { label: "Cast iron stacks", slug: "cast-iron-pipe-replacement" },
      { label: "Water service lines", slug: "water-line-replacement" },
    ],
  },
  {
    title: "Water heaters",
    icon: "heater",
    intro: "Electric tanks, heat pump and tankless heaters, and the valves and pipes around them.",
    links: [
      { label: "Water heater repair", slug: "water-heater-repair" },
      { label: "Water heater replacement", slug: "water-heater-replacement" },
      { label: "Tankless installation", slug: "tankless-water-heater-installation" },
    ],
  },
  {
    title: "Outdoor & water quality",
    icon: "outdoor",
    intro: "Outside faucets, yard water lines and whole house filters.",
    links: [
      { label: "Outdoor faucets", slug: "outdoor-faucet-replacement" },
      { label: "Outdoor plumbing & yard lines", slug: "outdoor-plumbing" },
      { label: "Water filters", slug: "water-filter-installation" },
    ],
  },
  {
    title: "Bigger jobs",
    icon: "build",
    intro: "New bathroom plumbing, and plumbing for businesses.",
    links: [
      { label: "Bathroom remodel plumbing", slug: "bathroom-plumbing-rough-in" },
      { label: "Emergency plumbing", slug: "emergency-plumbing" },
      { label: "Commercial plumbing", slug: "commercial-plumbing" },
    ],
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;
