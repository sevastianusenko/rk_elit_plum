// Service landing pages (stage 4). Every service page is a full landing page on its own: people land on a
// narrow page straight from search. Nine blocks, in this order (layout: src/app/services/[slug]/page.tsx):
//   1 hero · 2 signs · 3 what the work includes · 4 our work · 5 why us (shared) · 6 reviews · 7 FAQ ·
//   8 where we work (shared map) · 9 request form (shared).
//
// Voice: the company, "we". Never Roman by name (Seva, 2026-12-08). FAQ questions stay in the reader's "I".
// Text rules: facts only from photos, reviews and general plumbing knowledge (Roman approves the FAQ
// answers before launch). No prices, no "licensed". Links use [label](href).

import type { SignIconName } from "@/components/SignIcons";
import { projects } from "@/lib/projects";
import { serviceHref } from "@/lib/services";

export type ServicePage = {
  slug: string;
  /** Parent service page, for the breadcrumb and the "related" block. */
  parent?: string;
  /** <title>: primary keyword first, then the place; at most 45 characters (the layout adds " | RK PrimePlumb"). */
  metaTitle: string;
  metaDescription: string;
  /** Small line above the H1: who and where, not a keyword repeat. */
  eyebrow: string;
  /** H1: the primary keyword from SEMANTIC-CORE.md, said the way a person would say it. */
  h1: string;
  /** H2s that carry a keyword or the place: our work, FAQ, where we work, related, form. The other blocks
   *  ("Why RK PrimePlumb", "Reviews") keep short fixed headings. */
  h2: { jobs: string; faq: string; where: string; related: string; request: string };
  lede: string;
  /** Project whose first and last photo make the before/after pair in the hero. */
  heroProject: string;
  /** Other photos of that project for the pair, by index, when the last one is not the best "after". */
  heroPhotos?: [number, number];
  signsTitle: string;
  /** 4 to 6 signs, shown as a list: icon, a short title, one line of text. */
  signs: { icon: SignIconName; title: string; text: string }[];
  /** Call to action tied to a symptom, shown after the signs. */
  symptomCta: { title: string; text: string };
  scopeTitle: string;
  scopeIntro: string;
  /** 4 to 6 steps. */
  scope: { title: string; text: string }[];
  /** Projects to show first; the rest of this service's projects follow. */
  featured: string[];
  /** Reviews to show, by reviewer name and date as in src/data/reviews.json. `quote`: a passage cut from the
   *  review itself (words unchanged, gaps marked with …) when the whole text is too long for a card. */
  reviews: { name: string; date: string; quote?: string }[];
  /** 4 to 5 questions. What used to be a separate "Good to know" block goes here as an answer. */
  faq: { q: string; a: string }[];
  /** Shown as a carousel of photo cards, one photo per service. */
  related: string[];
};

const pj = (id: string) => {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`service-pages.ts: no project page for ${id}`);
  return `/projects/${p.slug}`;
};
const sv = serviceHref;

export const servicePages: ServicePage[] = [
  {
    slug: "toilet-flange-replacement",
    parent: "toilet-repair",
    metaTitle: "Toilet flange replacement in Bucks County, PA",
    metaDescription:
      "Toilet leaking at the base, rocking or smelling of sewer? We pull the toilet, fix or replace the flange and wax ring, and set it back tight. Photos of real jobs in Philadelphia and nearby.",
    eyebrow: "Philadelphia, Bucks County & South Jersey",
    h1: "Toilet flange replacement and repair",
    h2: {
      jobs: "Toilet flange jobs we've done, with photos",
      faq: "Toilet flange questions",
      where: "Toilet flange replacement in Philadelphia and nearby towns",
      related: "Other toilet and drain work",
      request: "Send us a photo of the toilet base",
    },
    lede: "Toilet leaking at the base, or rocking when you sit? That almost always points to what's under it: a broken or rusted flange, or a wax ring that's been squashed flat. We pull the toilet, look at the flange and the pipe below it, fix what's bad and set the toilet back tight.",
    heroProject: "J5",
    signsTitle: "Toilet leaking at the base? Signs the flange is the problem",
    signs: [
      {
        icon: "water",
        title: "Water at the base after a flush",
        text: "The seal between the toilet and the drain isn't holding, and that water soaks into the subfloor.",
      },
      {
        icon: "rock",
        title: "The toilet rocks when you sit",
        text: "A cracked or rusted flange can't hold the bolts, and every bit of rocking breaks the wax seal a little more.",
      },
      {
        icon: "smell",
        title: "Sewer smell in the bathroom",
        text: "A smell near the toilet that comes back after cleaning often means a gap under the bowl.",
      },
      {
        icon: "stain",
        title: "A stain on the ceiling below",
        text: `In a Fishtown house the leak first showed up as a [stain in the ceiling under the bathroom](${pj("J47")}).`,
      },
      {
        icon: "bolt",
        title: "Bolts that spin or won't tighten",
        text: "The bolt heads have usually slipped out of broken slots in the flange.",
      },
      {
        icon: "wrench",
        title: "The toilet is already off",
        text: `New floor or new toilet: it's the time to check the flange. In Malvern the [old one had rusted to flakes](${pj("J5")}).`,
      },
    ],
    symptomCta: {
      title: "Toilet rocks or leaves water at the base?",
      text: "Text us a photo of the base and the floor around it. If there's a stain on the ceiling below, send that too. We'll tell you what it most likely is.",
    },
    scopeTitle: "What a toilet flange repair includes",
    scopeIntro: "Every flange job starts the same way, and then depends on what's under the toilet once it's off.",
    scope: [
      {
        title: "Pull the toilet and clean off the old wax",
        text: "Shut off the water, drain the tank and bowl, unbolt the toilet and lift it off. The old wax comes off the flange and the toilet horn so we can see everything.",
      },
      {
        title: "Check the flange and the pipe under it",
        text: "We look at what the flange is made of, whether it's cracked, rusted or broken at the slots, how it sits against the floor, and what the drain looks like below it.",
      },
      {
        title: "Repair ring, when the flange is mostly sound",
        text: `A stainless or plastic repair ring screws down over the old flange and gives the bolts something solid again, without breaking out tile. That's what we did in [Malvern](${pj("J5")}).`,
      },
      {
        title: "New flange, when the old one is too far gone",
        text: `The old flange comes out and a new one goes in, glued or fastened to the drain and screwed to the floor. In [Mt. Airy](${pj("J71")}) the new one has a stainless ring.`,
      },
      {
        title: "Drain replaced, when the pipe below has rotted",
        text: `Old cast iron can rot right under the flange. In [Kensington](${pj("J68")}) the cast iron bend under the toilet was replaced with PVC before the new flange went on. More on that on the [cast iron pipe page](${sv("cast-iron-pipe-replacement")}).`,
      },
      {
        title: "New bolts, new wax, toilet set back",
        text: `Brass bolts, a new wax ring, and the toilet set level and tightened down evenly. If the supply line or shut-off is old, it's a good time to [replace those too](${sv("toilet-repair")}).`,
      },
    ],
    featured: ["J71", "J5", "J68", "J47"],
    reviews: [
      {
        name: "Veerabhadra S.",
        date: "Mar 26, 2025",
        quote:
          "Right from the start, he demonstrated a deep understanding of the problem, quickly identifying the root cause and explaining everything in detail. … From repairing toilet lines and shower lines to replacing the toilet flange, he handled everything with precision and expertise.",
      },
      { name: "Melissa N.", date: "Mar 25, 2025" },
      { name: "Ruth S.", date: "Mar 13, 2025" },
    ],
    faq: [
      {
        q: "What causes a toilet to leak at the base?",
        a: "Most often the wax ring under the toilet has stopped sealing, usually because the toilet moved on a loose or broken flange. Less often it's a crack in the bowl, a loose tank bolt or a sweating supply line dripping down to the floor.",
      },
      {
        q: "Toilet wax ring replacement or a new flange: which do I need?",
        a: "A new wax ring is enough when the flange under it is solid, the bolts hold, and its top sits level with the finished floor or a little above it. A flange that's cracked, rusted through at the slots or loose on the floor will let the toilet move again, and the new ring fails the same way the old one did. When new tile has raised the floor, the flange ends up too low for one ring to reach, and a spacer or extender brings it up. That's why the flange is worth checking whenever the toilet comes off, not only the ring.",
      },
      {
        q: "Can a toilet flange be replaced without tearing up the floor?",
        a: "Usually, yes. A repair ring goes over the old flange, and many new flanges fit inside the existing pipe. Tile only has to come up when the pipe under the floor needs work.",
      },
      {
        q: "Is a toilet leaking at the base urgent?",
        a: "It's not a flood, but it's not something to leave. Every flush puts a little dirty water into the floor. Stop using that toilet if you can, and turn off its shut-off valve behind the bowl until it's fixed.",
      },
      {
        q: "Do I need a new toilet when the flange is replaced?",
        a: "No. As long as the bowl and tank aren't cracked, the same toilet goes back on with new bolts and a new wax ring.",
      },
    ],
    related: ["toilet-repair", "cast-iron-pipe-replacement", "drain-clog-repair", "leak-repair", "bathroom-plumbing-rough-in"],
  },
  {
    slug: "washing-machine-box-installation",
    parent: "faucet-replacement",
    metaTitle: "Washing machine box install in Bucks County",
    metaDescription:
      "Washer valves crusted, stuck or dripping? We replace the valves and hoses, or put in a new washing machine box with hammer arrestors. Photos of real jobs.",
    eyebrow: "Philadelphia, the Main Line & Chester County",
    h1: "Washing machine box and valve installation",
    h2: {
      jobs: "Washing machine box jobs we've done, with photos",
      faq: "Washer box and valve questions",
      where: "Washing machine box installation in Philadelphia and nearby towns",
      related: "Other valve and pipe work",
      request: "Send us a photo of the washer valves",
    },
    lede: "We replace worn washer valves and hoses, or put in a new washing machine box with its own hot and cold valve, and hook the washer back up. It's time when the old valves won't turn, or crust has built up around the hose ends.",
    heroProject: "J78",
    signsTitle: "Signs you need washing machine valve replacement",
    signs: [
      {
        icon: "valve",
        title: "Valves that won't turn",
        text: "A crusted or seized valve can't shut the water off on the day a washer hose lets go.",
      },
      {
        icon: "rust",
        title: "Rust on the hose couplings",
        text: `Crust at the threads means the joint is weeping. In Center City [both couplings had rusted](${pj("J78")}).`,
      },
      {
        icon: "hose",
        title: "Plain black rubber hoses",
        text: "Rubber swells and splits as it ages. Braided stainless hoses hold up better.",
      },
      {
        icon: "noise",
        title: "A bang when the washer stops filling",
        text: "The washer shuts its valves fast and the water slams to a stop. Hammer arrestors take up that shock.",
      },
      {
        icon: "water",
        title: "Water on the floor behind the washer",
        text: "Check the valve stems and the hose ends. A slow drip there soaks into the wall and floor.",
      },
      {
        icon: "wrench",
        title: "One lever, or the wall is open",
        text: `An old single-lever box is worth replacing while the wall is open. In Malvern [it was both](${pj("J86")}).`,
      },
    ],
    symptomCta: {
      title: "Washer valves crusted or hard to turn?",
      text: "Text us a photo of the valves and hoses behind the washer, and one of the wall around them. We'll tell you if new valves will do or the box should be replaced.",
    },
    scopeTitle: "What installing washer hookups includes",
    scopeIntro: "The valves come first. What happens next depends on what's behind them.",
    scope: [
      {
        title: "Shut off the water and pull the washer out",
        text: "We turn off the water, move the washer and take off both hoses. The old valves and the pipe they sit on are then in plain view.",
      },
      {
        title: "Check the valves, the pipe and the drain",
        text: "We look at what the valves are threaded or soldered onto, whether the old box is cracked, and how the washer hose drains into the box or standpipe.",
      },
      {
        title: "New valves, when the pipe is sound",
        text: `The old valves come off and new ones go on the same lines. In [Center City](${pj("J78")}) brass adapters went on the copper stubs and new brass hose valves threaded into them.`,
      },
      {
        title: "New washer box, when the old one is done",
        text: `The old box comes out and a new one mounts between the studs, with a hot and a cold valve and a drain opening. In [Malvern](${pj("J86")}) we ran new copper to it with press fittings.`,
      },
      {
        title: "Hammer arrestors, when the pipes bang",
        text: "Small capped cylinders on top of each valve. They take up the shock when the washer shuts its water off, so the pipes don't bang in the wall.",
      },
      {
        title: "New hoses and the washer hooked back up",
        text: `Braided stainless hoses, hot to hot and cold to cold, then water back on and every joint checked. If the main shut-off wouldn't close for the job, [that valve can be replaced too](${sv("main-water-shut-off-valve-replacement")}).`,
      },
    ],
    featured: ["J78", "J86"],
    reviews: [
      { name: "IL K.", date: "Nov 11, 2025" },
      {
        name: "Camille H.",
        date: "May 9, 2025",
        quote:
          "He asked for me to send him pictures and explain more in detail. He later texted me back with convenient times. … He explained how to keep the system running properly. I would definitely recommend Prime!",
      },
      { name: "Ray S.", date: "Jul 21, 2026" },
    ],
    faq: [
      {
        q: "Who installs washer and dryer hookups?",
        a: "A plumber does the washer side: the hot and cold valves, the box in the wall and the drain. A dryer has no water lines. It needs a vent and power.",
      },
      {
        q: "Can I just replace the washer valves, or do I need a new box?",
        a: "New valves are enough when the pipe they sit on is sound and the box, if there is one, isn't cracked. A single lever for both hot and cold, a broken box, or a wall that's already open are good reasons to put in a new box. A box also gives the valves and the drain hose a neat spot recessed in the wall.",
      },
      {
        q: "How are washer hookups installed in a new spot?",
        a: "A washer box mounts between the studs, with hot and cold lines run to its valves. Its drain ties into the house drain through a trap, and like any fixture drain it has to be vented. The box sits high enough that the washer's drain hose hooks into it from above.",
      },
      {
        q: "How often should I replace washing machine hoses?",
        a: "Rubber hoses weaken with age, and most washer makers suggest new ones about every 5 years. Braided stainless hoses last longer, but not forever. A bulge, a crack or rust at a coupling means now. Turning off both washer valves when you leave for more than a few days is a cheap habit.",
      },
      {
        q: "Why do my pipes bang when the washer stops filling?",
        a: "That's water hammer. The washer's valves snap shut, and the moving water stops all at once and jolts the pipes. Hammer arrestors on top of the washer valves absorb that shock right where it starts.",
      },
    ],
    related: [
      "faucet-replacement",
      "main-water-shut-off-valve-replacement",
      "leak-repair",
      "water-heater-replacement",
      "pipe-replacement",
    ],
  },
  {
    slug: "main-water-shut-off-valve-replacement",
    parent: "leak-repair",
    metaTitle: "Main shut-off valve replacement, PA & NJ",
    metaDescription:
      "Main valve won't turn, won't stop the water or drips at the stem? We cut out the old valve and put in a quarter-turn ball valve. Photos of jobs near Philadelphia.",
    eyebrow: "Philadelphia, the Main Line & Princeton area",
    h1: "Main water shut off valve replacement",
    h2: {
      jobs: "Main shut-off valve jobs we've done, with photos",
      faq: "Main water shut-off valve questions",
      where: "Main water shut off valve replacement in Philadelphia and nearby towns",
      related: "Other water line work",
      request: "Send us a photo of your main shut-off valve",
    },
    lede: "In an older house the main shut-off is usually a gate valve nobody has touched in years, and the day you need it, it won't turn or it spins without stopping the water. We cut it out and put in a quarter-turn ball valve that closes when you need it to.",
    heroProject: "J42",
    signsTitle: "Main water shut off valve broken or leaking? Signs it needs replacing",
    signs: [
      {
        icon: "valve",
        title: "The handle turns, the water doesn't stop",
        text: "On an old gate valve the wedge inside can break off the stem. The wheel spins and the water keeps running.",
      },
      {
        icon: "clock",
        title: "Stuck after years untouched",
        text: "Most mains never get turned until a pipe bursts. By then the stem has often seized, and forcing it can snap it.",
      },
      {
        icon: "drip",
        title: "A drip at the packing nut",
        text: "A drip under the handle is the packing. If a small snug on the nut doesn't stop it, the valve is due.",
      },
      {
        icon: "rust",
        title: "Green or white crust on the body",
        text: `In [South Philadelphia](${pj("J15")}) the brass had gone green, with white crust built up around the stem.`,
      },
      {
        icon: "meter",
        title: "Old wheel valves on both sides of the meter",
        text: `In [West Windsor](${pj("J42")}) both gate valves at the meter were crusted green, so both came out in one visit.`,
      },
      {
        icon: "wrench",
        title: "Other plumbing work coming up",
        text: "Most repairs start by shutting off the house. It's easier when the main is a valve you can trust.",
      },
    ],
    symptomCta: {
      title: "Main valve stuck, spinning or dripping?",
      text: "Text us a photo of the valve and the pipe on both sides of it, with the meter in the shot if it's close by. We'll tell you what it most likely needs.",
    },
    scopeTitle: "What main water shut off valve replacement includes",
    scopeIntro: "The valve swap itself is short. Most of the thinking goes into stopping the water ahead of a valve that may not close.",
    scope: [
      {
        title: "Look at the valve, the meter and the pipe",
        text: "We check what kind of valve it is, which side of the meter it sits on, and what the pipe is made of. A good photo shows most of this ahead of time.",
      },
      {
        title: "Get the water off ahead of it",
        text: "If there's a working valve on the street side of the meter, that one does it. If not, the water has to be shut at the curb stop out by the street. Some utilities want to do that themselves, so it can mean a call to them first.",
      },
      {
        title: "Cut out the old valve and the pipe it sits on",
        text: `The old valve comes out with the short piece of pipe around it, back to clean copper. In [South Philadelphia](${pj("J15")}) that was the run between the elbow off the meter and a union lower down.`,
      },
      {
        title: "New ball valve on press fittings",
        text: `A brass quarter-turn ball valve goes in on new copper. Press fittings go on without a torch, even with a little water still in the line, which often happens at the main. In a [basement wall chase](${pj("T-123")}) the new valves are lead-free Watts press ball valves.`,
      },
      {
        title: "A valve on each side of the meter, when it makes sense",
        text: `With a valve on both sides, the meter or the pressure reducing valve can be closed off on its own. In [West Windsor](${pj("J42")}) both old gate valves were replaced in one visit.`,
      },
      {
        title: "Water back on, joints checked",
        text: `The new valve is opened slowly and every joint gets checked. Lever along the pipe is open, across is closed. If the trouble is the pipe from the street, that's [water line replacement](${sv("water-line-replacement")}).`,
      },
    ],
    featured: ["J15", "J42", "T-123", "J86"],
    reviews: [
      {
        name: "Mr Z.",
        date: "Oct 1, 2026",
        quote:
          "He explained everything clearly, gave me a good understanding of what to expect, and came back the very next day to complete the job. … We expected the water to be shut off for a significant amount of time, but Roman was able to get everything completed with far less downtime than anticipated. That made a big difference.",
      },
      { name: "Jonathan W.", date: "Jan 29, 2026" },
      {
        name: "Donald S.",
        date: "Jul 1, 2025",
        quote:
          "I contacted this company for a valve replacement in my crawl space. … The repairman took pictures of the damaged pipe and explained why it needed to be repaired as soon as possible. They were able to complete the valve repair and the additional repair swiftly so our water was turned back on quickly in my house.",
      },
    ],
    faq: [
      {
        q: "Who is responsible for replacing the main water shut off valve?",
        a: "The valves inside your house, on either side of the meter, are usually the owner's to keep up and replace. The meter often belongs to the water utility, and the buried curb stop out by the street can be yours or theirs, depending on the utility. Before any work out at the curb, call the number on your water bill and ask where their part ends.",
      },
      {
        q: "Why is my main shut off valve leaking?",
        a: "A drip right where the stem comes out, under the handle, usually comes from worn packing under the packing nut. A small snug on that nut often stops it. Turn it a little, not a lot. A leak from the valve body or the joints on either side, or heavy green or white crust, means the valve should be replaced.",
      },
      {
        q: "Gate valve or ball valve: which should my main be?",
        a: "A gate valve has a round wheel that takes many turns, and inside, a metal wedge drops into the flow. After years without use the stem seizes or the wedge comes loose, and the wheel turns while the water keeps running. A ball valve closes with a quarter turn, and the lever shows at a glance whether it's open. That's why old wheel valves on the main come out and ball valves go in.",
      },
      {
        q: "How often should shut off valves be replaced?",
        a: "There's no set schedule. Replace a valve when it won't turn, won't stop the water, or leaks. Turning your main off and back on once a year tells you it still works before an emergency does.",
      },
      {
        q: "Where is my main water shut off?",
        a: "In most houses it's where the water pipe comes through the foundation, right beside the meter. In a basement, start on the wall that faces the street. With no basement, check a crawlspace near the foundation, a utility closet, near the water heater, or a meter pit by the curb.",
      },
    ],
    related: ["water-line-replacement", "burst-pipe-repair", "leak-repair", "pipe-replacement", "water-heater-replacement"],
  },
  {
    slug: "kitchen-sink-leak-repair",
    parent: "leak-repair",
    metaTitle: "Kitchen sink leak repair in Bucks County, PA",
    metaDescription:
      "Water in the cabinet under the sink? We find the leaking joint and replace the trap, tailpiece or supply lines. Photos of real jobs in Philadelphia and NJ.",
    eyebrow: "Philadelphia & Central New Jersey",
    h1: "Fixing a leak under the kitchen sink",
    h2: {
      jobs: "Kitchen sink leak jobs we've done, with photos",
      faq: "Leak under the sink questions",
      where: "Kitchen sink leak repair in Philadelphia and nearby towns",
      related: "Other leak and drain work",
      request: "Send us a photo of the pipes under the sink",
    },
    lede: "Water in the cabinet under the sink? Most often the drain is leaking: a slip nut that has backed off, or a metal trap or tailpiece that has corroded through. We find the joint that's leaking, replace the worn parts, and check the rest while we're under there.",
    heroProject: "J28",
    heroPhotos: [0, 1],
    signsTitle: "Leak under the kitchen sink? Signs it's the drain or the supply",
    signs: [
      {
        icon: "water",
        title: "Wet only when the sink drains",
        text: "Then it's the drain side: the trap, a tailpiece or the strainer in the sink hole.",
      },
      {
        icon: "drip",
        title: "Wet even with the sink off",
        text: "Water that's there when nobody used the sink points to the supply lines, the shut-off valves or the faucet.",
      },
      {
        icon: "stain",
        title: "Stains on the cabinet floor",
        text: `In Hillsborough the [back wall and floor of the cabinet were water-stained](${pj("J76")}) under a corroded drain.`,
      },
      {
        icon: "rust",
        title: "Crust on a chrome or brass trap",
        text: `Metal traps corrode from the inside. In West Philadelphia the [chrome trap under the disposal](${pj("J28")}) was caked in it.`,
      },
      {
        icon: "smell",
        title: "A musty smell in the cabinet",
        text: "A slow drip soaks into the cabinet floor long before it leaves a puddle you'd notice.",
      },
      {
        icon: "wrench",
        title: "A new drain that leaks",
        text: "Usually a slip nut that isn't seated, or a strainer set without putty or a gasket under it.",
      },
    ],
    symptomCta: {
      title: "Water in the cabinet under the sink?",
      text: "Empty the cabinet and text us a photo of the pipes under the sink. A close shot of the wet spot helps too. We'll tell you what's most likely leaking.",
    },
    scopeTitle: "What kitchen sink drain and P-trap repair includes",
    scopeIntro: "Under a sink, most of the work is finding the one joint that's wet. The fix depends on what that joint is made of.",
    scope: [
      {
        title: "Empty the cabinet and find the wet joint",
        text: "We dry everything off, run water in each bowl, and watch the strainers, tailpieces, trap and supply lines one at a time.",
      },
      {
        title: "Reset the joint, when the parts are sound",
        text: "A plastic slip nut that has backed off or a washer that has slipped out of place often only needs to be taken apart and seated again.",
      },
      {
        title: "New trap and arm, when the metal is corroded",
        text: `Chrome traps are thin metal under the plating. In [West Philadelphia](${pj("J28")}) the crusted chrome trap under the disposal came out and a white plastic J-bend and arm went in.`,
      },
      {
        title: "New tailpieces and the dishwasher branch",
        text: `In [Hillsborough](${pj("J76")}) a corroded brass tailpiece with a soldered copper stub was swapped for plastic with a molded dishwasher branch. In [Malvern](${pj("J86")}) we did the same under a bathroom vanity.`,
      },
      {
        title: "Strainer or supply lines, when they're the source",
        text: "A strainer leaking around the sink hole gets pulled and reset on new putty or a gasket. Old supply tubes get replaced with braided connectors.",
      },
      {
        title: "Run water and check every joint",
        text: `Both bowls filled and drained, and every joint checked dry. If the drip comes from the faucet, see [faucet replacement](${sv("faucet-replacement")}). Leaks from the disposal itself are on the [disposal page](${sv("garbage-disposal-installation")}).`,
      },
    ],
    featured: ["J28", "J76"],
    reviews: [
      {
        name: "Shrihari G.",
        date: "Mar 26, 2026",
        quote:
          "They fixed a leakage under my kitchen sink and replaced the pipe efficiently. The quality of work was excellent, and everything was done neatly.",
      },
      {
        name: "Terry B.",
        date: "Mar 3, 2026",
        quote:
          "He explained that there was a slow leak and followed it to the basement, repaired that and replaced all pipes, hoses, p trap, strainer and gasket with new water hoses.",
      },
      { name: "Anny H.", date: "Jun 10, 2026" },
    ],
    faq: [
      {
        q: "What causes leaks under a sink?",
        a: "Most often the drain: a slip nut that has worked loose, a washer that has gone hard, or a metal trap that has corroded through. Less often it's a supply line or shut-off valve, or the faucet leaking down through the counter hole.",
      },
      {
        q: "Why is my new sink drain leaking?",
        a: "Usually one slip joint isn't seated. The nut went on cross-threaded, or the washer is in backwards or missing. A strainer that wasn't bedded in putty or a gasket leaks around the sink hole. Plastic slip nuts need only hand-tight plus a little, and too much force can crack them.",
      },
      {
        q: "P-trap replacement or just tighten it: which do I need?",
        a: "Tightening helps when the trap is plastic and the nut has only backed off. A chrome or brass trap with crust on it is corroding from the inside, and a rusted nut can snap when you turn it. Then the trap, and often the tailpiece above it, gets replaced with plastic, which can't rust and comes apart by hand for cleaning.",
      },
      {
        q: "My sink drain is leaking at the wall. What does that mean?",
        a: "The trap arm joins the wall pipe with a slip nut and washer, or a threaded adapter in older houses. A leak there is often just that washer. If tightening doesn't stop it, the fitting or the pipe inside the wall may be cracked or corroded and needs a look.",
      },
      {
        q: "Is a slow leak under the sink urgent?",
        a: "It won't flood the house, but it won't stop on its own either. Drips soak into the cabinet floor and can rot it before you see a puddle. Put a bowl under the wet spot, and if it's the supply side, close the shut-off valves under the sink.",
      },
    ],
    related: ["leak-repair", "faucet-replacement", "garbage-disposal-installation", "drain-clog-repair", "pipe-replacement"],
  },
  {
    slug: "shower-valve-replacement",
    parent: "faucet-replacement",
    metaTitle: "Shower valve replacement in Bucks County, PA",
    metaDescription:
      "Tub spout dripping with the water off, or a stiff shower handle? We replace cartridges, spouts, trims or the whole valve, often without retiling. Real job photos.",
    eyebrow: "Montgomery County & South Jersey",
    h1: "Shower valve replacement and repair",
    h2: {
      jobs: "Shower valve jobs we've done, with photos",
      faq: "Shower valve and tub spout questions",
      where: "Shower valve replacement in Philadelphia and nearby towns",
      related: "Other bathroom and leak work",
      request: "Send us a photo of the shower handle and spout",
    },
    lede: "Tub spout dripping when the water is off? That points to the valve in the wall behind the handle, and so does a handle that's gone stiff or loose. We find out if a new cartridge or stem will fix it or the valve has to come out. When it does, we work through a small cut under the new trim or from the back of the wall, so the tile can stay.",
    heroProject: "J66",
    heroPhotos: [0, 1],
    signsTitle: "Tub spout leaking when the water is off? Signs it's the shower valve",
    signs: [
      {
        icon: "drip",
        title: "Spout drips with the handle off",
        text: "Water is getting past a worn cartridge or washer in the valve, and the spout is the lowest way out.",
      },
      {
        icon: "wrench",
        title: "Handle stiff, loose or turning too far",
        text: "A worn cartridge or stem often shows up in how the handle feels before it starts to drip.",
      },
      {
        icon: "water",
        title: "Spout runs during a shower",
        text: "More than a thin stream from the spout means the diverter in it is worn. A new spout fixes that.",
      },
      {
        icon: "rust",
        title: "Rust or mildew around the plate",
        text: `Shower spray is getting in behind the trim. In Easton it left [a ring of rust on the tile](${pj("J55")}).`,
      },
      {
        icon: "stain",
        title: "Ceiling stain under the tub",
        text: `It can be the valve, a supply joint or the drain. [Leak repair](${sv("leak-repair")}) starts with finding which one.`,
      },
      {
        icon: "valve",
        title: "An old knob you're tired of",
        text: `A lever is easier with wet, soapy hands. In [King of Prussia](${pj("J66")}) a clear acrylic knob came off for a Delta lever.`,
      },
    ],
    symptomCta: {
      title: "Tub spout dripping or the shower handle acting up?",
      text: "Text us a photo of the handle, the trim plate and the spout. If there's a brand name on any of them, get it in the shot. We'll tell you if it looks like a cartridge or the whole valve.",
    },
    scopeTitle: "What a shower valve replacement includes",
    scopeIntro: "We take the trim off first. How far into the wall the job goes depends on what's worn.",
    scope: [
      {
        title: "Shut off the water and take off the trim",
        text: "We shut off the water to that bathroom, or the main if the valve has no stops of its own. Then the handle, trim plate and spout come off.",
      },
      {
        title: "Find what's worn",
        text: `We check the cartridge or stems, the valve body and the pipes going into it. In [Willingboro](${pj("J75")}) white crust and green on one copper riser showed a joint by the valve had been seeping for a while.`,
      },
      {
        title: "Shower cartridge replacement, when the valve is sound",
        text: "A new cartridge in a single-handle valve, or new stems, washers and seats in an older two- or three-handle one. All of that comes out the front, so the tile stays.",
      },
      {
        title: "New valve, when the old one is too far gone",
        text: `A cracked or corroded body, or no parts made for it anymore, means the valve comes out. In [Easton](${pj("J55")}) we cut a square opening small enough to hide under the new trim plate.`,
      },
      {
        title: "From behind, when the tub wall backs onto a closet or room",
        text: `In [Willingboro](${pj("J75")}) we opened the wall behind the tub and tied the new valve into the old copper with PEX and brass adapters. When the pipes past the valve are corroded too, that's a [pipe replacement](${sv("pipe-replacement")}) job.`,
      },
      {
        title: "New trim and tub spout",
        text: `The trim has to match the valve, and its plate goes on with a gasket so spray stays out. In [King of Prussia](${pj("J66")}) the spout, overflow plate and drain stopper were replaced along with the trim.`,
      },
    ],
    featured: ["J66", "J75", "J55"],
    reviews: [
      {
        name: "Shreya A.",
        date: "Oct 16, 2025",
        quote:
          "We had an issue with our shower faucet and were incredibly impressed with Prime plumb work; professional, punctual, and clearly experienced. They diagnosed the problem quickly, explained everything in simple terms, and had the repair done efficiently with no mess left behind. … The faucet works perfectly now",
      },
      { name: "Brett K.", date: "Aug 20, 2025" },
      {
        name: "Lina S.",
        date: "Dec 21, 2024",
        quote:
          "We had a shower crisis as our shower arm snapped clean off, leaving the threading inside the pipe. … He was also so polite, responsive and courteous; he wore shoe covers every time he entered our home.",
      },
    ],
    faq: [
      {
        q: "Can my shower valve be repaired, or does it need replacing?",
        a: "Most can be repaired. A single-handle valve usually takes a new cartridge, and an older two- or three-handle valve can often be rebuilt with new stems, washers and seats. Replacement makes sense when parts aren't made anymore, the valve body is cracked or corroded, or the pipes right around it are in bad shape. A trim is matched to its valve, so a new valve usually means new trim too.",
      },
      {
        q: "Why does my tub spout leak when the water is off?",
        a: "The valve in the wall isn't closing all the way, and the water that slips by runs out the lowest opening, which is the spout. A few drops right after a shower are normal while the pipe drains. A spout still dripping an hour later needs a new cartridge or washers, not a new spout.",
      },
      {
        q: "When should I replace my tub spout?",
        a: "When its diverter leaks, so more than a thin stream comes out while the shower runs, or when the spout is cracked or loose on the wall. Spouts either screw onto a threaded pipe or slip over a plain one and lock with a set screw underneath. The new spout has to match the pipe coming out of your wall.",
      },
      {
        q: "How do you replace a 3 handle shower faucet?",
        a: "If the valve body is sound, new stems, washers and seats bring it back and nothing changes on the wall. To go to a single handle, the old valve comes out of the wall and a new one goes in. The 3 old handle holes then need a cover plate made for this, or tile repair.",
      },
      {
        q: "Will you have to tear out my tile to replace the valve?",
        a: "Usually not. Cartridges and stems come out from the front. A whole valve can often come out through a cut small enough to hide under the new trim plate, or from a closet or room behind the tub.",
      },
    ],
    related: ["leak-repair", "faucet-replacement", "pipe-replacement", "bathroom-plumbing-rough-in", "main-water-shut-off-valve-replacement"],
  },
  {
    slug: "outdoor-faucet-replacement",
    parent: "outdoor-plumbing",
    metaTitle: "Outdoor faucet replacement in Bucks County",
    metaDescription:
      "Outside faucet leaking or split by a freeze? We replace the hose bib, can add a shut-off inside, and fit frost-free spigots. Photos of real jobs.",
    eyebrow: "Philadelphia, Montgomery County & New Jersey",
    h1: "Outdoor faucet replacement and repair",
    h2: {
      jobs: "Outdoor faucet jobs we've done, with photos",
      faq: "Outdoor faucet and hose bib questions",
      where: "Outdoor faucet replacement in Philadelphia and nearby towns",
      related: "Other outdoor and pipe work",
      request: "Send us a photo of the outside faucet",
    },
    lede: "We replace leaking hose bibs, can add a shut-off inside, and can fit a frost-free spigot that drains itself when you close it. Most of the time the old faucet is simply worn out, or a freeze split it or the pipe behind it. A split pipe can put water inside the wall every time the hose is on.",
    heroProject: "J50",
    signsTitle: "Outside faucet leaking? Signs the hose bib needs replacing",
    signs: [
      {
        icon: "drip",
        title: "The spout drips with the handle closed",
        text: `A worn washer or seat. In [Trenton](${pj("J50")}) the old faucet ran a steady stream onto the concrete.`,
      },
      {
        icon: "wrench",
        title: "A leak around the handle",
        text: "Water seeping at the stem while it's on is the packing. A snug on the packing nut sometimes stops it.",
      },
      {
        icon: "freeze",
        title: "Water inside the house when it's on",
        text: "A wet wall or a puddle in the basement usually means a freeze split the faucet body or the pipe behind it.",
      },
      {
        icon: "rust",
        title: "A green, crusted faucet",
        text: `Old brass and copper go green, then start to weep. In [Wynnefield](${pj("J26")}) rust stains ran down the stone below it.`,
      },
      {
        icon: "valve",
        title: "No shut-off inside, or a crusted one",
        text: `In [Pennsauken](${pj("J73")}) the inside stop valve hung on galvanized pipe, crusted green at both joints.`,
      },
      {
        icon: "water",
        title: "Wet ground under the faucet",
        text: `In [Mt. Airy](${pj("J25")}) the dirt under a green, rusted hose bib was wet, with puddles standing.`,
      },
    ],
    symptomCta: {
      title: "Outside faucet dripping, or leaking inside?",
      text: "Text us a photo of the faucet outside, and of the pipe behind it inside the house if you can get to it. We'll tell you what it most likely needs.",
    },
    scopeTitle: "What hose bib replacement includes",
    scopeIntro: "Most of an outdoor faucet job happens inside the house, where the pipe and its shut-off are.",
    scope: [
      {
        title: "Find the pipe and the shut-off behind the faucet",
        text: "We look at how the faucet is attached. Some thread onto a pipe at the wall. Others are soldered or pressed onto copper inside, and those are reached from inside the house.",
      },
      {
        title: "Open the wall, when the pipe is hidden",
        text: `Behind finished drywall, a small opening gets us to the pipe. In [Trenton](${pj("J50")}) a square cut behind the faucet showed the copper, with no valve on it.`,
      },
      {
        title: "New shut-off inside",
        text: `A quarter-turn ball valve right behind the faucet lets you drain it for winter without shutting off the house. In [Pennsauken](${pj("J73")}) it took the place of a crusted valve on galvanized pipe.`,
      },
      {
        title: "Standard hose bib or frost-free spigot",
        text: `A faucet that threads onto the pipe can go straight on, as in [Mt. Airy](${pj("J25")}). A frost-free spigot has a long body that shuts the water off inside the warm house, like the one in [Collegeville](${pj("J27")}).`,
      },
      {
        title: "Split or green pipe replaced",
        text: `A freeze split often runs along the length of the copper. At a [backflow device in West Windsor](${pj("J18")}) we replaced the split piece and the green riser beside it. A pipe that burst inside the house is [burst pipe repair](${sv("burst-pipe-repair")}) first.`,
      },
      {
        title: "Faucet fixed to the wall, water back on",
        text: "The flange gets screwed or mortared to the wall, so turning the handle can't twist the pipe inside. Then the water goes back on and we check for drips inside and out.",
      },
    ],
    featured: ["J50", "J73", "J27", "J26"],
    reviews: [
      { name: "Marcella L.", date: "Apr 24, 2025" },
      { name: "Maxwell F.", date: "Oct 3, 2025" },
      {
        name: "Jonathan A.",
        date: "Jul 2, 2025",
        quote:
          "Roman quickly helped me identify a water leak that was causing my utility bill to rise. Leak occurred outdoor under the deck and I would have never found it. Once identified, he quickly diagnose the problem and suggested a solution.",
      },
    ],
    faq: [
      {
        q: "Why is my outside faucet leaking?",
        a: "Where the water comes out tells you. A drip from the spout with the handle closed is a worn washer or seat, and a leak at the handle is the packing. Spray at the hose threads is usually just a bad hose washer. Water inside the house when the faucet is on usually means a freeze split the faucet or the pipe behind it.",
      },
      {
        q: "What is a frost free spigot?",
        a: "It's an outdoor faucet with a long body that runs through the wall. The handle is outside, but the part that stops the water sits at the inside end, in the heated house, so the outside part drains when you close it. It's set with a slight slope toward the outside, and it only works if no hose is left on over winter.",
      },
      {
        q: "Is it hard to replace an outdoor spigot?",
        a: "A faucet that threads onto a pipe at the wall is a simple swap once the water is off. One that's soldered or pressed on inside the wall, or a frost-free faucet, means working from inside the house. That can be from an open basement ceiling or through a small opening in the drywall.",
      },
      {
        q: "Outside faucet repair or replacement: which do I need?",
        a: "A drip from the spout or a leak at the handle can often be fixed with a new washer or packing, if the faucet is otherwise sound. Replace it when the body is green or cracked, it's loose in the wall, a freeze split it, or the spout still drips after a new washer. If there's no shut-off inside, add one at the same time.",
      },
      {
        q: "Should I leave my outside faucet open in winter?",
        a: "Yes, once the inside valve that feeds it is closed. That lets the last bit of pipe drain. Take the hose off too, even on a frost-free spigot, because a hose left on holds water in the body.",
      },
    ],
    related: ["burst-pipe-repair", "main-water-shut-off-valve-replacement", "outdoor-plumbing", "leak-repair", "pipe-replacement"],
  },
  {
    slug: "cast-iron-pipe-replacement",
    parent: "pipe-replacement",
    metaTitle: "Cast iron pipe replacement in Bucks County",
    metaDescription:
      "Cracked or rusted cast iron stack or drain? We cut out the bad section and tie new pipe into the sound cast iron. Photos of real jobs near Philadelphia.",
    eyebrow: "Philadelphia, the Main Line & South Jersey",
    h1: "Cast iron pipe replacement and repair",
    h2: {
      jobs: "Cast iron pipe jobs we've done, with photos",
      faq: "Cast iron pipe questions",
      where: "Cast iron pipe replacement in Philadelphia and nearby towns",
      related: "Other drain and pipe work",
      request: "Send us a photo of the cast iron pipe",
    },
    lede: "Old cast iron rusts from the inside and rarely goes all at once, so most of the time only a section has to be replaced. We find where the sound pipe starts again, cut out the bad section and tie new pipe into the old with a coupling made for that joint. Look for a crack down the stack, rust weeping at a joint, or a sewer smell you can't trace.",
    heroProject: "J79",
    signsTitle: "Cracked cast iron pipe? Signs the stack or drain is failing",
    signs: [
      {
        icon: "crack",
        title: "A line running along the pipe",
        text: `What looks like a seam may be a crack. In [Chestnut Hill](${pj("J39")}) one ran down the stack from just below a joint.`,
      },
      {
        icon: "rust",
        title: "Rust at joints or under paint",
        text: `Watch for paint bubbling in one spot. The [painted stack in Bellmawr](${pj("J79")}) looked fine until the saw went in.`,
      },
      {
        icon: "smell",
        title: "A sewer smell you can't trace",
        text: "A cracked stack can let sewer gas into the house even when nothing is dripping.",
      },
      {
        icon: "stain",
        title: "Stain along the stack's path",
        text: `In [Ardmore](${pj("J53")}) paint on a first floor wall bubbled and streaked from the baseboard up.`,
      },
      {
        icon: "slowdrain",
        title: "A drain that keeps clogging",
        text: `Rust scale closes cast iron from the inside. In [Ewing](${pj("J17")}) a 1-1/2-inch line was down to a small hole.`,
      },
      {
        icon: "water",
        title: "Toilet base keeps leaking",
        text: `The cast iron under it may be rotted. In [Kensington](${pj("J68")}) the bend under the toilet had a hole through its side.`,
      },
    ],
    symptomCta: {
      title: "Crack, rust or a smell near the stack?",
      text: "Text us a photo of the pipe, one up close and one from a few feet back. Show the base of the stack and any joint that looks wet or rusty. We'll tell you what it most likely is.",
    },
    scopeTitle: "What cast iron pipe replacement includes",
    scopeIntro: "Cast iron fails in sections, so the job is finding where the bad pipe ends and replacing only that.",
    scope: [
      {
        title: "Find where the sound pipe starts",
        text: "We look along the whole run: the base of the stack, the bends and every hub we can reach. That tells us where the cuts go.",
      },
      {
        title: "Get to the pipe",
        text: `Stacks often run inside plaster walls. In [Chestnut Hill](${pj("J39")}) and [Ardmore](${pj("J53")}) the wall was opened floor to ceiling, and in [Darby](${pj("J23")}) the rotted drain came up through the floor.`,
      },
      {
        title: "Support the stack, then cut",
        text: "Cast iron is heavy. The pipe above a cut has to be held with a riser clamp first, so it can't drop or pull its joints apart.",
      },
      {
        title: "Cast iron pipe repair: clamp or new section",
        text: "A rubber-lined clamp or epoxy over a crack can stop a drip for now. We treat that as a stopgap, because rust keeps working on the pipe around it. The repair that lasts is cutting the bad section out.",
      },
      {
        title: "New PVC, or new cast iron where noise matters",
        text: `Most sections go back in PVC, joined to the old cast iron with banded rubber couplings, like the 4-inch Fernco in [Ardmore](${pj("J53")}). For a drain near living space, [no-hub cast iron](${pj("T-023")}) is much quieter.`,
      },
      {
        title: "Branches tied back in, cleanout at the base",
        text: `Every line that fed the old pipe gets reconnected. A cleanout gives a cable a way in later: in [Bellmawr](${pj("J79")}) the cap faces into the open basement. If a line is also clogged, see [drain clog repair](${sv("drain-clog-repair")}).`,
      },
    ],
    featured: ["J53", "J23", "J79", "J17"],
    reviews: [
      {
        name: "Alex G.",
        date: "May 17, 2025",
        quote:
          "After buying our first home, what we thought was a small leak turned out to be a major repair. … He found the cause of the problem, made sure we understood and saw for ourselves the major cracks in our pipes and came up with quick and effective solutions. … We are very pleased with the outcome and his diligence.",
      },
      {
        name: "Terry C.",
        date: "Feb 11, 2025",
        quote:
          "Our house is over 100 years old + I was concerned that the structure was starting to fail. Not only was I reassured of what was happening but also what I could expect him in the future. … I will absolutely be using them in the future and I cannot recommend their services enough.",
      },
      { name: "Anthony P.", date: "Apr 9, 2025" },
    ],
    faq: [
      {
        q: "Can a cracked cast iron pipe be repaired?",
        a: "Yes. A clamp or epoxy over the crack will slow a leak, but rust keeps eating the pipe around it, so the next crack tends to show up close by. The repair that lasts is cutting out the bad section and putting in new pipe, joined to the old cast iron with a coupling made for that joint.",
      },
      {
        q: "How do I patch a cracked cast iron pipe until it's fixed?",
        a: "A rubber-lined repair clamp or epoxy putty over the crack can stop a drip for now. Until it's properly fixed, go easy on the sinks, tub and toilets that drain into that line. Don't hit, pry or try to cut an old stack yourself, because the pipe above a cut has to be supported first.",
      },
      {
        q: "Do I have to replace all the cast iron in my house?",
        a: "Usually not. Cast iron fails in sections, so one length can be split open while the pipe a few feet away is still solid. The bad part gets cut out and new pipe is tied into the good cast iron on each end.",
      },
      {
        q: "Can PVC be connected to old cast iron?",
        a: "Yes. It's done with a rubber transition coupling, often with steel bands, made for joining two different pipe materials. The cast iron at that joint has to be solid enough to clamp onto.",
      },
      {
        q: "Should my cast iron be replaced with PVC or new cast iron?",
        a: "Most sections we replace go back in PVC. It doesn't rust and it's far lighter. New no-hub cast iron is the better pick where a drain runs in a wall or ceiling next to a bedroom or living room, because water running through it is much quieter.",
      },
    ],
    related: ["drain-clog-repair", "toilet-flange-replacement", "pipe-replacement", "leak-repair", "bathroom-plumbing-rough-in"],
  },
  {
    slug: "leak-repair",
    metaTitle: "Leaking pipe repair in Bucks County, PA",
    metaDescription:
      "Stain on the ceiling or water under the tub? We find where the water starts, cut out the cracked fitting or corroded pipe and put in new. Real job photos.",
    eyebrow: "Philadelphia, Montgomery County & South Jersey",
    h1: "Leaking pipe repair",
    h2: {
      jobs: "Leak repair jobs we've done, with photos",
      faq: "Leaking pipe questions",
      where: "Leaking pipe repair in Philadelphia and nearby towns",
      related: "Other leak and pipe work",
      request: "Send us a photo of the leak",
    },
    lede: "Most often a leak comes down to one fitting or one short piece of pipe that has cracked or corroded through, whether it shows up as a ceiling stain, water under the tub or a drip under the vanity. We find where the water starts, cut out the bad part, and put in new pipe and fittings.",
    heroProject: "J47",
    heroPhotos: [0, 1],
    signsTitle: "Leaking pipe in the ceiling or wall? Signs of a hidden leak",
    signs: [
      {
        icon: "stain",
        title: "A stain on the ceiling",
        text: `In Fishtown a [brown stain under the bathroom](${pj("J47")}) led to a cracked drain elbow above the drywall.`,
      },
      {
        icon: "water",
        title: "Wet only after a bath",
        text: `Baths but not showers points to the tub overflow, like the [brass one in Chestnut Hill](${pj("J38")}).`,
      },
      {
        icon: "drip",
        title: "Wet every time the tub drains",
        text: `Then it's the drain under the tub. In Collingswood the [brass drain shoe](${pj("J31")}) was green at the joints.`,
      },
      {
        icon: "rust",
        title: "White or green crust on a joint",
        text: "Water seeps out a drop at a time and dries, leaving its minerals behind. That joint has leaked for a while.",
      },
      {
        icon: "cabinet",
        title: "A soft cabinet floor or musty smell",
        text: `A sink drain can rot through and drip into the vanity. [One in Chester Springs](${pj("J9")}) had a hole in its side.`,
      },
      {
        icon: "meter",
        title: "The meter moves with nothing running",
        text: "Read the water meter, use no water for two hours, then read it again. If it moved, water is going somewhere.",
      },
    ],
    symptomCta: {
      title: "Stain on the ceiling, or water where it shouldn't be?",
      text: "Text us a photo of the wet spot, and of any pipes you can see near it. Tell us when it gets wet: after a shower, after a flush, or all the time. We'll tell you what it most likely is.",
    },
    scopeTitle: "What leaking pipe repair includes",
    scopeIntro: "Every leak job starts with finding where the water actually comes from, which is often not right above the stain.",
    scope: [
      {
        title: "Find where the water starts",
        text: "We look at what's above and around the wet spot, run the fixtures one at a time, and check the pipes we can see. Water runs along pipes and joists, so a stain can sit a few feet from the leak.",
      },
      {
        title: "Shut off the water to that line",
        text: "A supply leak means closing the nearest valve, or the main if that line has none. For a drain leak, the fixtures above it just stay unused until the repair is done.",
      },
      {
        title: "Open the ceiling, wall or floor at the leak",
        text: `In [Chestnut Hill](${pj("J38")}) the tub overflow was reached through an opening at floor level beside the tub. In [Collingswood](${pj("J31")}) the tub drain was replaced from below, between the joists, with the tub left in place.`,
      },
      {
        title: "Cut out the cracked fitting or rotted pipe",
        text: `The bad part comes out back to sound pipe. In [Fishtown](${pj("J47")}) a new 3-inch PVC elbow was glued in on couplings. Under a floor in [Darby](${pj("J23")}) rotted cast iron came out, and the new PVC joins the old pipe with a banded rubber coupling.`,
      },
      {
        title: "Old brass and chrome swapped for plastic",
        text: `Corroded brass and chrome drain parts under tubs and sinks get replaced with plastic, which can't rust. In [Lafayette Hill](${pj("J85")}) a crusted chrome trap became plastic, and the toilet valve on a rusty pipe stub became a quarter-turn stop tight to the wall.`,
      },
      {
        title: "Water back on, every joint checked",
        text: `We run the fixtures and check each new joint for drips. If the old pipe is failing in many places, see [pipe replacement](${sv("pipe-replacement")}). Leaks under a kitchen sink have their own page: [kitchen sink leak repair](${sv("kitchen-sink-leak-repair")}).`,
      },
    ],
    featured: ["J47", "J31", "J85", "J9"],
    reviews: [
      {
        name: "Ansah K.",
        date: "May 1, 2026",
        quote:
          "I had a persistent leak that three other plumbers couldn't locate. Roman came in and figured it out quickly where others had failed.",
      },
      {
        name: "Fatima W.",
        date: "Feb 1, 2026",
        quote:
          "He assessed the problem of where the leak was coming from. He cut into the drywall. Found the leak. The pro than turned the water in my home completely off. The pro immediately started working on the leak.",
      },
      { name: "Tanya N.", date: "Dec 11, 2024" },
    ],
    faq: [
      {
        q: "Do plumbers fix water leaks?",
        a: "Yes. Leaks from water pipes, drains, valves and fixtures are plumbing work. A roof leak or water seeping through a foundation wall is a job for a roofer or a waterproofing company. If you can't tell which it is, a stain that grows after someone uses a bathroom points to the plumbing.",
      },
      {
        q: "How do I fix a leaking pipe in the ceiling?",
        a: "If the stain is dripping or growing, shut off the main water and put a bucket under it. Drywall that sags with water can be drained by poking a small hole in the low spot. The repair itself means opening the ceiling under the leak, replacing the cracked fitting or the bad piece of pipe, and patching the drywall once it's dry.",
      },
      {
        q: "What causes pinhole leaks in copper pipes?",
        a: `Corrosion that starts as a tiny pit inside the pipe and eats through the wall. The best-supported causes are the water's chemistry, water moving too fast, and leftovers from installation like extra solder flux. One pinhole is usually a small repair. More in our article on [pinhole leaks in copper pipe](/blog/pinhole-leaks-copper-pipe).`,
      },
      {
        q: "Can I just put a clamp or tape on a leaking pipe?",
        a: "A repair clamp can hold a small leak until the pipe is fixed, and that's all it should do. Tape on a drain loosens over time, and corrosion keeps working on the pipe around a clamp. The repair that lasts is cutting out the bad piece and putting in new pipe.",
      },
      {
        q: "Repair the leak or replace the pipe: which do I need?",
        a: `One leak in otherwise sound pipe gets repaired: the bad fitting or a short piece comes out and new pipe goes in. When the pipe around it is green or crusted along a long stretch, or leaks keep showing up in new spots on the same line, replacing that run makes more sense than patching it again. That's [pipe replacement](${sv("pipe-replacement")}).`,
      },
    ],
    related: ["kitchen-sink-leak-repair", "burst-pipe-repair", "pipe-replacement", "cast-iron-pipe-replacement", "shower-valve-replacement"],
  },
  {
    slug: "burst-pipe-repair",
    parent: "leak-repair",
    metaTitle: "Burst and frozen pipe repair in Bucks County",
    metaDescription:
      "Pipe split by a freeze, or spraying as it thaws? Shut off the main first. We cut out the split pipe and put in new copper on press fittings. Real job photos.",
    eyebrow: "Philadelphia, Princeton & Trenton, NJ",
    h1: "Burst and frozen pipe repair",
    h2: {
      jobs: "Burst pipe jobs we've done, with photos",
      faq: "Frozen and burst pipe questions",
      where: "Burst pipe repair in Philadelphia and nearby towns",
      related: "Other leak and pipe work",
      request: "Send us a photo of the split pipe",
    },
    lede: "If water is spraying, shut off the main first. Water expands as it freezes, and copper or steel pipe can split open along its length. The split often shows only as the pipe thaws, as a spray or a wet wall after the first warm day. We cut out the split piece, check the pipe around it, and put in new pipe.",
    heroProject: "J18",
    signsTitle: "Frozen pipe or burst pipe? Signs to look for",
    signs: [
      {
        icon: "pressure",
        title: "Weak flow on a freezing morning",
        text: "A faucet that's usually strong and now only trickles is often the first sign its pipe is starting to freeze.",
      },
      {
        icon: "freeze",
        title: "No water at one faucet",
        text: "The rest of the house has water, so the line to that faucet has likely frozen along an outside wall.",
      },
      {
        icon: "crack",
        title: "A crack running along the pipe",
        text: `A freeze split runs lengthwise. In [West Windsor](${pj("J18")}) one sat just under a joint, below a backflow device.`,
      },
      {
        icon: "water",
        title: "Water spraying as it thaws",
        text: "A split pipe often holds while it's frozen. The water comes when the ice melts.",
      },
      {
        icon: "stain",
        title: "A wet ceiling, wall or floor",
        text: "Near a pipe on an outside wall, in a crawlspace or under a bathroom, after a cold night.",
      },
      {
        icon: "hose",
        title: "Water inside when the outdoor faucet opens",
        text: `A freeze split the faucet or the pipe behind it. See [outdoor faucet replacement](${sv("outdoor-faucet-replacement")}).`,
      },
    ],
    symptomCta: {
      title: "Pipe split, or frozen and not running?",
      text: "Shut off the main water first. Then text us a photo of the pipe, one close on the split if you can see it and one from a few feet back. We'll tell you what it most likely needs.",
    },
    scopeTitle: "What burst pipe repair includes",
    scopeIntro: "A burst pipe is two jobs: stopping the water, then fixing the pipe so the same spot doesn't split again.",
    scope: [
      {
        title: "Water off, line drained",
        text: "The main gets shut, or the valve on that line if there is one. A faucet opened on the lowest floor lets what's left in the pipes drain out.",
      },
      {
        title: "Find every split",
        text: "A freeze rarely hits one spot only. We look along the run that froze, at the joints near the split, and at the other pipes in the same cold space.",
      },
      {
        title: "Thaw what's frozen but not split",
        text: "Those pipes get warmed slowly, never with a flame, with a faucet open so melting water has somewhere to go.",
      },
      {
        title: "Cut out the split and the weak pipe beside it",
        text: `The split piece comes out back to sound pipe. In [West Windsor](${pj("J18")}) that was the split copper under the backflow device, and the tall riser beside it that had gone green along most of its length.`,
      },
      {
        title: "New copper on press fittings",
        text: "Press fittings go on without a torch, so nothing next to a wall or ceiling gets heated. In West Windsor the same backflow device and hose faucet went back on the new copper.",
      },
      {
        title: "Water back on, cold spot dealt with",
        text: `Every joint is checked with the water on. Then the reason it froze: a valve inside for an outdoor line, like the one added in [Trenton](${pj("J50")}), a [frost-free faucet](${pj("J27")}), or foam insulation on pipes in a cold space.`,
      },
    ],
    featured: ["J18", "J50", "J27"],
    reviews: [
      { name: "Steven G.", date: "Jul 22, 2026" },
      { name: "Tony Q.", date: "Mar 19, 2025" },
      {
        name: "Mohammed S.",
        date: "Feb 27, 2025",
        quote:
          "After my basement flooded due to a burst internal sewage pipe, I had a lot to sort out to get things back in order. … He thoroughly tested the issue, confirmed the problem, and got straight to work. He took his time to ensure everything was properly sealed, checked, and tested.",
      },
    ],
    faq: [
      {
        q: "How do I fix a frozen pipe?",
        a: `Open the faucet it feeds, then warm the pipe slowly with a hair dryer, a heating pad or towels soaked in hot water. Never use a torch or any open flame. Watch the pipe as it thaws, and if water comes out of a crack, shut off the main right away. More in our article on [keeping pipes from freezing](/blog/winterize-plumbing-frozen-pipes).`,
      },
      {
        q: "What should I do first when a pipe bursts?",
        a: "Shut off the main water, then open a faucet on the lowest floor to drain the pipes. Stay out of any room where water is near outlets, cords or the electrical panel. Move what you can out of the wet area, and take photos before anything is torn out.",
      },
      {
        q: "Why do pipes burst when they freeze?",
        a: "Water expands as it turns to ice. In copper or steel pipe, pressure builds between the ice and the closed faucet until the pipe gives, most often with a split running along its length. So the split can show up a few feet from where the pipe froze.",
      },
      {
        q: "Should I let my faucets drip when it's freezing?",
        a: "On the coldest nights, yes, for faucets on outside walls. Moving water has a harder time freezing. Open the cabinet doors under those sinks too, and keep the heat at the same setting day and night during a cold snap.",
      },
      {
        q: "Patch the split or replace the pipe: which do I need?",
        a: `A repair clamp can stop the water for now. A freeze split is often longer than it looks, and the pipe right next to it went through the same freeze. The repair that lasts is cutting out the split piece with some pipe on each side and putting in new. When the pipe around it is old and green, like the riser in [West Windsor](${pj("J18")}), it can be replaced in the same visit.`,
      },
    ],
    related: ["leak-repair", "outdoor-faucet-replacement", "main-water-shut-off-valve-replacement", "pipe-replacement", "outdoor-plumbing"],
  },
  {
    slug: "faucet-replacement",
    metaTitle: "Faucet replacement in Bucks County, PA",
    metaDescription:
      "Faucet dripping, loose or green at the base? We replace kitchen and bathroom faucets, with new shut-offs and supply lines when the old ones are worn. Job photos.",
    eyebrow: "Philadelphia, Bucks County & New Jersey",
    h1: "Kitchen and bathroom faucet replacement",
    h2: {
      jobs: "Faucet replacement jobs we've done, with photos",
      faq: "Faucet replacement questions",
      where: "Faucet replacement in Philadelphia and nearby towns",
      related: "Other sink and fixture work",
      request: "Send us a photo of your faucet",
    },
    lede: "Faucet dripping with the handle off? Once the finish wears through and the parts inside wear out, a new faucet is often the better fix. We take the old one off, replace the shut-offs and supply lines under the sink when they're worn, and set the new faucet so nothing drips on top or below.",
    heroProject: "J48",
    signsTitle: "Leaky faucet repair or a new one? Signs it's time to replace",
    signs: [
      {
        icon: "drip",
        title: "Drips with the handle off",
        text: "A worn cartridge or washer lets water past. On an old faucet, the next part is usually not far behind.",
      },
      {
        icon: "wrench",
        title: "A handle that's loose or gone",
        text: `In Warrington the [handle was missing](${pj("J48")}) and the top of the faucet had worn bare.`,
      },
      {
        icon: "stain",
        title: "Finish worn through",
        text: `Once the plating wears off, the metal under it corrodes. In Collingswood the [spout and base had worn through](${pj("J84")}).`,
      },
      {
        icon: "rust",
        title: "Green tails or rusted nuts below",
        text: `Look under the sink too. In Malvern the [faucet tails were green and the nuts rusted solid](${pj("J86")}).`,
      },
      {
        icon: "valve",
        title: "Shut-offs that won't turn",
        text: "Old round-handle stops often stick or won't close all the way. A faucet swap is the time to replace them.",
      },
      {
        icon: "cabinet",
        title: "A new sink going in",
        text: `New sink, new faucet and new connections go in together. A [concrete utility sink](${pj("T-156")}) got a black pull-down faucet.`,
      },
    ],
    symptomCta: {
      title: "Faucet dripping, loose or crusted?",
      text: "Text us a photo of the faucet, and one of the pipes under the sink with the cabinet emptied. If you've already bought the new faucet, send a photo of the box too. We'll tell you what the swap involves.",
    },
    scopeTitle: "What a faucet replacement includes",
    scopeIntro: "Most of a faucet job happens under the sink, where the old nuts, valves and lines are.",
    scope: [
      {
        title: "Shut off the water and empty the cabinet",
        text: "We close the shut-off valves under the sink, or the main if they won't close, and open the faucet to let the pressure off.",
      },
      {
        title: "Take the old faucet off",
        text: `The supply lines come off first, then the mounting nuts under the sink. In [Malvern](${pj("J86")}) those nuts had rusted solid to the faucet tails.`,
      },
      {
        title: "Match the new faucet to the holes",
        text: `Most sinks have 1 to 4 holes, and a deck plate covers the ones a faucet doesn't use. In [Warrington](${pj("J48")}) a chrome pull-down went in the middle hole and the side sprayer stayed.`,
      },
      {
        title: "New shut-offs and supply lines, when they're worn",
        text: `In [Collingswood](${pj("J84")}) a round-handle valve gave way to a new BrassCraft angle stop, with braided lines on both sides. Old rigid tubes get the same swap.`,
      },
      {
        title: "Drain parts, while the sink is open",
        text: `A corroded pop-up, tailpiece or trap is easy to reach with the faucet out. In [Hillsborough](${pj("J76")}) both tailpieces went to plastic, and in [Montgomery Township](${pj("J21")}) a ribbed flex trap came out for a PVC P-trap. More on the [sink leak page](${sv("kitchen-sink-leak-repair")}).`,
      },
      {
        title: "Water on and every joint checked",
        text: `The stops open slowly, hot and cold both run, and we check the base and every connection below. A tub or shower handle is a [shower valve](${sv("shower-valve-replacement")}) job, and an outside spigot is on the [outdoor faucet page](${sv("outdoor-faucet-replacement")}).`,
      },
    ],
    featured: ["J48", "J84", "J76", "J21"],
    reviews: [
      { name: "Vlad L.", date: "Oct 21, 2025" },
      { name: "Suresh b.", date: "Jan 11, 2025" },
      { name: "Jennifer p.", date: "Aug 29, 2025" },
    ],
    faq: [
      {
        q: "Do plumbers install faucets?",
        a: "Yes. Swapping a faucet is plumbing work: the water gets shut off, the old faucet and its lines come off, and the new one goes on so it doesn't leak at the base or under the sink. While the sink is open, a plumber also sees worn shut-off valves and drain parts that are worth replacing at the same time.",
      },
      {
        q: "Faucet repair or replacement: which do I need?",
        a: "A drip from a faucet that's otherwise in good shape can often be fixed with a new cartridge or washer, as long as parts are still made for it. Replace the faucet when the finish has worn through, there's green crust at the base, a handle has broken off, or parts can't be found. On an old faucet, once one part wears out, the others usually follow.",
      },
      {
        q: "Why is my faucet leaking at the base?",
        a: "On a single-handle kitchen faucet, water around the base usually means worn O-rings in the spout or body. Water under the sink is different. That's most often a supply line connection or a corroded faucet tail, and it can run down the outside of the pipes for a while before you see it.",
      },
      {
        q: "Will a new faucet fit my old sink?",
        a: "Usually. Count the holes under the sink first. A single-hole faucet can cover extra holes with a deck plate, and a spare hole can keep a side sprayer or soap pump. Bathroom faucets come in spreads too: a centerset fits holes 4 inches apart, and a widespread faucet needs them farther apart, most often 8 inches.",
      },
      {
        q: "Should the shut-off valves be replaced with the faucet?",
        a: "If they're old round-handle valves that stick or don't close all the way, yes. The faucet is off and the water is shut down anyway, so it's the easy time. Close and open each valve under your sinks once a year so they don't seize.",
      },
    ],
    related: [
      "kitchen-sink-leak-repair",
      "shower-valve-replacement",
      "outdoor-faucet-replacement",
      "washing-machine-box-installation",
      "garbage-disposal-installation",
    ],
  },
  {
    slug: "garbage-disposal-installation",
    parent: "faucet-replacement",
    metaTitle: "Garbage disposal installation in Bucks County",
    metaDescription:
      "Disposal humming, dead or dripping from the bottom? We free jams where we can, and replace rusted-out units with the dishwasher hose and trap hooked up.",
    eyebrow: "South Jersey & Philadelphia",
    h1: "Garbage disposal installation and replacement",
    h2: {
      jobs: "Our garbage disposal work, with photos",
      faq: "Garbage disposal repair questions",
      where: "Garbage disposal installation in Philadelphia and nearby towns",
      related: "Other kitchen sink work",
      request: "Send us a photo of the disposal under the sink",
    },
    lede: "A disposal that hums or stays silent at the switch is often an easy fix: a jam or a tripped reset. One that leaks from its body has rusted or worn through inside, and that one has to be replaced. We take the old unit down, hang the new one on the sink mount, and hook the dishwasher hose and the drain back up.",
    heroProject: "J57",
    signsTitle: "Garbage disposal repair or replacement? Signs to check",
    signs: [
      {
        icon: "noise",
        title: "Hums but won't turn",
        text: "Usually a jam. Something is wedged between the spinning plate and the ring around it.",
      },
      {
        icon: "wrench",
        title: "Silent when you flip the switch",
        text: "Push the red reset button on the bottom once. If it still won't run, the motor may be done.",
      },
      {
        icon: "drip",
        title: "Water dripping from the bottom",
        text: "The seals inside have failed or the body has rusted through. That can't be repaired.",
      },
      {
        icon: "rust",
        title: "Rust at the ports",
        text: `In Berlin the [dishwasher inlet had rusted down to a stub](${pj("J57")}) with a hole through it.`,
      },
      {
        icon: "hose",
        title: "A leak at the dishwasher hose",
        text: "Often just the clamp on the inlet. If the inlet itself is rusted, the unit needs replacing.",
      },
      {
        icon: "slowdrain",
        title: "Slow drain on the disposal side",
        text: `Grease, coffee grounds and peels pack the trap and pipe below it. That's a [drain clog](${sv("drain-clog-repair")}), not the disposal.`,
      },
    ],
    symptomCta: {
      title: "Disposal humming, dripping or dead?",
      text: "Text us a photo of the disposal from below, with the dishwasher hose and the trap in the shot. If there's a label on the side, get that too. We'll tell you if it looks like a jam or a new unit.",
    },
    scopeTitle: "What garbage disposal replacement includes",
    scopeIntro: "The first question on a disposal call is whether the unit can be saved. The rest follows from the answer.",
    scope: [
      {
        title: "Check for a jam, a reset or a leak",
        text: "A hum means a jam, silence often means the reset tripped, and water from the body means the unit is done. A jam can usually be freed with a hex key in the socket on the bottom.",
      },
      {
        title: "Disconnect the power, drain and dishwasher hose",
        text: "The disposal gets unplugged or its circuit turned off. Then the outlet elbow and the dishwasher hose come off.",
      },
      {
        title: "Take the old unit down",
        text: `A disposal hangs on a mounting ring under the sink and twists off it. In [Berlin](${pj("J57")}) the old one was already down, rusted through at the dishwasher inlet and broken open at the outlet.`,
      },
      {
        title: "New disposal on the sink mount",
        text: `In [Berlin](${pj("J57")}) a new InSinkErator Badger 100 went up on the sink mount. A new disposal comes with its own ring and sink flange, so a worn or leaking mount can be replaced at the same time.`,
      },
      {
        title: "Dishwasher hose and drain hooked up",
        text: `On a new unit, the plug inside the dishwasher inlet has to be knocked out before the hose goes on. In [Berlin](${pj("J57")}) the hose went on with a steel worm clamp, and a black plastic elbow drops into a plastic P-trap.`,
      },
      {
        title: "Water on, disposal on, joints checked",
        text: `We run water, run the disposal and check every joint, the dishwasher hose too. A crusted chrome trap like [this one in West Philadelphia](${pj("J28")}) is worth replacing while the drain is apart. More on the [sink leak page](${sv("kitchen-sink-leak-repair")}).`,
      },
    ],
    featured: ["J57"],
    reviews: [
      { name: "Julia M.", date: "Aug 5, 2025" },
      { name: "Jason H.", date: "Aug 26, 2025" },
      { name: "Mian D.", date: "Dec 18, 2024" },
    ],
    faq: [
      {
        q: "Can a garbage disposal be repaired?",
        a: "Often, yes, when it's jammed or the reset tripped. With the power off, turn the hex socket on the bottom with the key that came with it or a 1/4-inch Allen wrench, then push the red reset button. A disposal that leaks from its body, or still hums and won't turn after that, has to be replaced.",
      },
      {
        q: "Garbage disposal repair or replacement: which do I need?",
        a: "Repair makes sense for a jam, a tripped reset, or a leak at a connection. A drip at the dishwasher hose or the outlet elbow is often just a clamp or a gasket, and a leak at the sink flange may only need new putty. Replace the disposal when water comes from the body itself, the housing has rusted through, or the motor won't run after a reset.",
      },
      {
        q: "Why is my garbage disposal leaking?",
        a: "Where the water shows tells you. At the top, it's the sink flange or the mount. At the side, it's the dishwasher hose or the outlet elbow and its gasket. From the bottom of the unit, the seals inside have failed, and the disposal needs replacing.",
      },
      {
        q: "What shouldn't go down a garbage disposal?",
        a: "Grease, coffee grounds, eggshells and stringy peels like celery cause most of the clogs below a disposal. Grease is the worst, because it cools and sticks to the pipe walls. Run cold water while grinding and for a little while after, so the waste gets carried through the trap.",
      },
      {
        q: "Does a new disposal work with my dishwasher?",
        a: "Most disposals have a dishwasher inlet on the side. On a new one, a plastic plug inside that inlet has to be knocked out first, or the dishwasher won't drain. The hose also needs a high loop under the counter or an air gap, depending on local code, so dirty sink water can't run back into the dishwasher.",
      },
    ],
    related: ["kitchen-sink-leak-repair", "drain-clog-repair", "faucet-replacement", "leak-repair"],
  },
  {
    slug: "toilet-repair",
    metaTitle: "Toilet repair and installation, Bucks County",
    metaDescription:
      "Toilet running, rocking, clogged or leaking? We fix tank parts, the shut-off or the seal under it, or set a new toilet. Photos of real jobs near Philadelphia.",
    eyebrow: "Montgomery, Delaware & Chester County",
    h1: "Toilet repair and installation",
    h2: {
      jobs: "Toilet repair jobs we've done, with photos",
      faq: "Toilet repair questions",
      where: "Toilet repair in Philadelphia and nearby towns",
      related: "Other toilet and drain work",
      request: "Send us a photo of the toilet",
    },
    lede: "Most toilet trouble comes down to a few parts: the flapper and fill valve in the tank, the shut-off behind the toilet, or the seal under it. We find which one has failed and fix it, and set a new toilet when the old one is cracked or worn out.",
    heroProject: "J74",
    signsTitle: "Toilet running, clogged or leaking? Signs of what needs fixing",
    signs: [
      {
        icon: "clock",
        title: "The tank refills on its own",
        text: "Water is slipping past the flapper, or the fill valve won't shut off. It often shows up first on the water bill.",
      },
      {
        icon: "slowdrain",
        title: "It clogs again and again",
        text: "Something may be stuck in the toilet's trap. If other drains are slow too, the clog is further down the line.",
      },
      {
        icon: "water",
        title: "Water at the base",
        text: `The wax seal under the toilet has stopped holding. That's covered on the [toilet flange page](${sv("toilet-flange-replacement")}).`,
      },
      {
        icon: "rock",
        title: "It rocks when you sit",
        text: "Loose bolts or a broken flange. Every bit of rocking works the seal under the toilet looser.",
      },
      {
        icon: "drip",
        title: "A drip under the tank",
        text: "Tank bolts, the supply nut or a crack in the tank. Wipe it dry and watch where the water comes back.",
      },
      {
        icon: "valve",
        title: "A shut-off that won't turn",
        text: `In [Springfield](${pj("J74")}) the stop valve and the pipe behind it had both gone green.`,
      },
    ],
    symptomCta: {
      title: "Toilet running, leaking or rocking?",
      text: "Text us a photo of the toilet from the side, one inside the tank with the lid off, and one of the valve behind it. We'll tell you what it most likely needs.",
    },
    scopeTitle: "What toilet repair and installation includes",
    scopeIntro: "Most toilet problems don't need a new toilet. The job is finding the part that's failing.",
    scope: [
      {
        title: "Shut off the water and find the failing part",
        text: "We close the stop behind the toilet, lift the tank lid and check the flapper, the fill valve, the bolts and the base. For a clog, we find out if it's in the toilet or further down the drain.",
      },
      {
        title: "Running toilet repair: flapper and fill valve",
        text: "A flapper that no longer seals or a fill valve that won't shut off gets replaced. Then the water level is set so nothing spills into the overflow tube.",
      },
      {
        title: "Clogged toilet: auger first, then the drain",
        text: `A toilet auger reaches through the bowl into the trap without scratching the porcelain. When the clog is past the toilet, it's [drain clog repair](${sv("drain-clog-repair")}).`,
      },
      {
        title: "Toilet shut off valve replacement",
        text: `A crusted or seized stop comes off, and a quarter-turn stop goes on clean pipe. In [Springfield](${pj("J74")}) the green stub-out was replaced too. In [Lafayette Hill](${pj("J85")}) the new stop sits tight to the wall instead of on a long rusty nipple.`,
      },
      {
        title: "Seal and flange, when it leaks at the base or rocks",
        text: `The toilet comes off, the old wax comes off, and the flange under it gets checked. That work has its own page: [toilet flange replacement](${sv("toilet-flange-replacement")}).`,
      },
      {
        title: "Toilet installation, when the old one is done",
        text: `A cracked tank or bowl means a new toilet, set with new bolts, a new wax ring and a braided supply. In [Phoenixville](${pj("J36")}) a stainless ring went over the drain first. A [skirted Kohler](${pj("T-001")}) mounts on a kit made for that model.`,
      },
    ],
    featured: ["T-001", "J74", "J36", "J85"],
    reviews: [
      { name: "Leilani L.", date: "May 21, 2025" },
      { name: "Chandan D.", date: "Mar 18, 2026" },
      { name: "George M D.", date: "Feb 25, 2025" },
    ],
    faq: [
      {
        q: "How do I fix a toilet that keeps running?",
        a: "Lift the tank lid. If water spills into the overflow tube, the fill valve isn't shutting off or the water level is set too high. If the water stays below the tube and the tank still refills by itself, the flapper is leaking. Both are common parts that swap out with the water off, and our article on [how to stop a running toilet](/blog/how-to-stop-a-running-toilet) walks through it.",
      },
      {
        q: "Is it easy to fix a running toilet?",
        a: "Usually, yes. Most of the time it's a new flapper or fill valve, or the float set lower. It gets harder when the stop behind the toilet won't close, or the seat under the flapper is chipped so even a new flapper can't seal.",
      },
      {
        q: "Should I repair my toilet or replace it?",
        a: "Repair it when the bowl and tank are sound. Tank parts, the stop, the seal and the flange can each be replaced on their own. Replace it when the tank or bowl is cracked, or parts for it aren't made anymore. Before you buy a new one, measure from the finished wall to the center of the bolts: most toilets are 12 inches, but older bathrooms can have 10 or 14.",
      },
      {
        q: "Why does my toilet keep clogging?",
        a: "Most often too much paper at once, or wipes, even the ones sold as flushable. Something dropped in can also sit in the trap and catch everything after it. If other drains are slow too, or water comes up in the tub when you flush, the clog is in the drain line, not the toilet.",
      },
      {
        q: "Why is my toilet leaking at the base?",
        a: `Water around the base after a flush usually means the wax ring has stopped sealing, often because the toilet rocks or the flange under it is broken. A new wax ring alone won't hold if the flange is cracked or rusted. That job is on the [toilet flange page](${sv("toilet-flange-replacement")}). Water that shows up between flushes is more often the supply line or the tank bolts.`,
      },
    ],
    related: ["toilet-flange-replacement", "drain-clog-repair", "leak-repair", "main-water-shut-off-valve-replacement", "bathroom-plumbing-rough-in"],
  },
  {
    slug: "drain-clog-repair",
    metaTitle: "Clogged drain plumber in Bucks County, PA",
    metaDescription:
      "Sink, tub or floor drain backing up? We find where the clog is, clear it, and replace the trap or old drain pipe when that's what keeps clogging. Job photos.",
    eyebrow: "Montgomery County, PA & Central New Jersey",
    h1: "Clogged drain plumber: cleaning and snaking",
    h2: {
      jobs: "Drain cleaning and clog jobs we've done, with photos",
      faq: "Clogged drain questions",
      where: "Drain cleaning service in Philadelphia and nearby towns",
      related: "Other drain and pipe work",
      request: "Send us a photo of the clogged drain",
    },
    lede: "Sink holding water, or a tub that drains slower every month? Most clogs are hair and soap close to the drain. In older houses the pipe itself can be closed up with scale. We find where the clog is, clear it, and replace the trap or the old pipe when that's what keeps causing it.",
    heroProject: "J21",
    heroPhotos: [1, 2],
    signsTitle: "Clogged drain? Signs of where the clog is",
    signs: [
      {
        icon: "slowdrain",
        title: "One sink drains slowly",
        text: `The clog is usually close, at the stopper or in the trap. In [Montgomery Township](${pj("J21")}) it was hair wrapped around a toothbrush.`,
      },
      {
        icon: "water",
        title: "Standing water in the tub",
        text: `Hair and soap at the drain, most often. Under an old tub it can be a [drum trap closed up with scale](${pj("J37")}).`,
      },
      {
        icon: "noise",
        title: "Gurgling after it drains",
        text: "Air is pulling through a partly blocked line, or through a trap that's being sucked dry.",
      },
      {
        icon: "smell",
        title: "A sewer smell from the drain",
        text: "Sludge sitting in a trap, or a trap that has dried out in a drain nobody uses.",
      },
      {
        icon: "pressure",
        title: "Several drains back up at once",
        text: "Water rising in the tub when the toilet flushes points past the fixtures, to the main drain.",
      },
      {
        icon: "rust",
        title: "Clogs that keep coming back",
        text: `Old metal drain pipe closes up from the inside. In [Ewing](${pj("J17")}) a 1-1/2-inch line was down to a small hole.`,
      },
    ],
    symptomCta: {
      title: "Drain slow, stopped or backing up?",
      text: "Text us a photo of the drain and of the pipes under it if you can see them. Tell us which other drains are slow too. We'll tell you where the clog most likely is.",
    },
    scopeTitle: "What drain cleaning and drain snaking include",
    scopeIntro: "Every clog starts with finding where it sits, because a clog in a trap and one in the main line are different jobs.",
    scope: [
      {
        title: "Find where the clog is",
        text: "We check which drains are slow and which aren't. One slow sink means a clog near it. Several at once, or water coming up in the lowest drain, points to the main line.",
      },
      {
        title: "Pull the stopper and open the trap",
        text: `Most sink and tub clogs sit within a foot or two of the drain. In [Montgomery Township](${pj("J21")}) the trap came off and a long rope of hair came out with it.`,
      },
      {
        title: "Drain snaking, when the clog is further down",
        text: `A drain cable goes in through the drain, a cleanout or the trap opening and cuts through the clog. Behind a [bar](${pj("T-039")}) we fed a drum machine down a flooded floor drain until the water ran off on its own.`,
      },
      {
        title: "New trap, when the old one catches everything",
        text: `A ribbed flex trap snags hair on every rib. In [Montgomery Township](${pj("J21")}) we replaced it with a smooth PVC P-trap that comes apart by hand.`,
      },
      {
        title: "Old drain pipe replaced, when scale has closed it",
        text: `Brass and cast iron narrow from the inside. In [Ambler](${pj("J37")}) the drum trap and brass drain under the tub came out, and a PVC waste and P-trap went in. A rusted stack is [cast iron pipe replacement](${sv("cast-iron-pipe-replacement")}).`,
      },
      {
        title: "Run water through every fixture on the line",
        text: `Each sink, tub or floor drain on that line gets run hard, and every joint we opened gets checked dry. A clogged toilet is on the [toilet repair page](${sv("toilet-repair")}).`,
      },
    ],
    featured: ["J21", "J37"],
    reviews: [
      { name: "Millie S.", date: "Sep 30, 2025" },
      { name: "Juanita B.", date: "Feb 16, 2026" },
      { name: "Shehab K.", date: "May 3, 2025" },
    ],
    faq: [
      {
        q: "Do plumbers unblock drains?",
        a: "Yes. Clearing clogs is everyday plumbing work. A plumber can also fix what keeps causing them, like a flex trap that catches hair, an old drum trap, or a pipe closed up with scale. A drain machine reaches past the fixture into the branch lines and the main drain.",
      },
      {
        q: "What are the signs my main drain is clogged?",
        a: "More than one drain is slow at the same time. Water comes up in the tub or shower when the toilet flushes or the washer drains. The basement floor drain backs up. A clog in one fixture only affects that fixture, so several at once point to the main line.",
      },
      {
        q: "Why is my bathtub drain clogged?",
        a: "Almost always hair caught on the stopper or in the trap, held together by soap scum. In older houses the tub may drain through a brass drum trap or old metal pipe that narrows with buildup inside. Our article on [a shower drain with standing water](/blog/shower-drain-standing-water) shows what you can try yourself first.",
      },
      {
        q: "Should I pour chemical drain cleaner in it?",
        a: "We'd skip it. If it doesn't clear the clog, you're left with caustic water in the sink or tub to plunge or bail out, and it can splash back out of a blocked drain. A plunger or a plastic hair tool is the safer first try.",
      },
      {
        q: "Drain cleaning or a new drain pipe: which do I need?",
        a: "Cleaning is enough when the clog is hair, grease or something dropped in, and the pipe itself is sound. When the same drain clogs again within months, the trap or the pipe is usually the reason. Replacing that piece fixes what cleaning only clears for a while.",
      },
    ],
    related: ["kitchen-sink-leak-repair", "cast-iron-pipe-replacement", "toilet-repair", "pipe-replacement", "garbage-disposal-installation"],
  },
  {
    slug: "water-heater-repair",
    parent: "water-heater-replacement",
    metaTitle: "Water heater repair in Bucks County, PA",
    metaDescription:
      "Water heater leaking, relief pipe dripping or no hot water? We find where the trouble starts and fix the valve, fitting or element. Photos of real jobs.",
    eyebrow: "Philadelphia, the Main Line & Chester County",
    h1: "Water heater repair",
    h2: {
      jobs: "Water heater repair jobs we've done, with photos",
      faq: "Water heater repair questions",
      where: "Water heater repair in Philadelphia and nearby towns",
      related: "Other water heater and valve work",
      request: "Send us a photo of your water heater",
    },
    lede: "A water heater that leaks or stops heating often has a sound tank and one bad part around it: a fitting, a valve or an element. We find where the trouble starts, fix that part, and tell you straight if the tank itself is done.",
    heroProject: "J86",
    heroPhotos: [3, 4],
    signsTitle: "Water heater leaking or no hot water? Signs of what needs repair",
    signs: [
      {
        icon: "drip",
        title: "The relief valve pipe drips",
        text: "Usually high house pressure or no working expansion tank. Never cap that pipe to stop it.",
      },
      {
        icon: "valve",
        title: "Cold valve crusted or stuck",
        text: `In Malvern the [ball valve on the heater's line](${pj("J86")}) was crusted over, so it was cut out for a new one.`,
      },
      {
        icon: "water",
        title: "Water at the base",
        text: "Check the drain valve and the fittings on top first. Water running down the side can look like a tank leak.",
      },
      {
        icon: "temp",
        title: "No hot water, or not enough",
        text: "On an electric heater that's often an element or a thermostat, especially if the breaker or reset keeps tripping.",
      },
      {
        icon: "noise",
        title: "Popping or rumbling as it heats",
        text: "Sediment on the bottom of the tank. Flushing it out through the drain valve can help.",
      },
      {
        icon: "smell",
        title: "Rotten egg smell in the hot water",
        text: "In some water the anode rod reacts and makes that smell. The rod can be replaced.",
      },
    ],
    symptomCta: {
      title: "Water by the heater, or no hot water?",
      text: "Text us a photo of the label on the heater, the pipes on top, and wherever you see water. We'll tell you what it most likely is and if it looks like a repair.",
    },
    scopeTitle: "What water heater repair includes",
    scopeIntro: "The fix depends on which part failed, so finding it is most of the job.",
    scope: [
      {
        title: "Make it safe and find the source",
        text: "The breaker goes off and the cold valve is closed. Then everything gets dried off and watched: the fittings on top, the cold valve, the drain valve, and the relief valve and its pipe.",
      },
      {
        title: "Shut-off valve on the cold line",
        text: `A valve that won't turn or leaks at its stem gets cut out. In [Malvern](${pj("J86")}) the crusted ball valve came out and a yellow-handle ball valve went in on press fittings.`,
      },
      {
        title: "Relief valve and expansion tank",
        text: "A dripping relief pipe is usually about pressure, so the pressure is worth checking before a new valve goes on. A thermal expansion tank on the cold line gives heated water room to grow.",
      },
      {
        title: "Drain valve, sediment and anode rod",
        text: "A drain valve that drips or won't seal gets replaced. Sediment can be flushed out through it, and a worn anode rod can be swapped for a new one.",
      },
      {
        title: "Elements and thermostats on electric heaters",
        text: "With no hot water or not enough, the elements and thermostats get tested and the failed one is replaced. An element only comes out once the tank is drained.",
      },
      {
        title: "Small tanks under a sink too",
        text: `A point-of-use tank has the same relief valve and connections, just smaller. Under [this vanity](${pj("T-097")}) the mini tank has a brass relief valve on top. When the tank itself leaks, that's [water heater replacement](${sv("water-heater-replacement")}).`,
      },
    ],
    featured: ["J86", "T-097"],
    reviews: [
      {
        name: "Z z.",
        date: "Jun 19, 2026",
        quote:
          "He carefully inspected multiple areas, including the roof, water lines, and water heater system, until he successfully identified the source of the problem. … Highly recommend his services to anyone looking for an honest, knowledgeable, and reliable plumber.",
      },
      {
        name: "Joseph V.",
        date: "Jul 31, 2025",
        quote:
          "I saw that my pressure relief valve on my water heater was leaking today. … He also noted another valve was leaking on the water heater … About a half hour later, everything was done. … No fuss, no muss just good quality workmanship.",
      },
      { name: "Jai Y.", date: "Jan 10, 2025" },
    ],
    faq: [
      {
        q: "No hot water: what should I check first?",
        a: "On an electric heater, check its breaker at the panel. If hot water ran out after heavy use, give the tank time to recover. A breaker or reset that keeps tripping points to a failed element or thermostat, and the covers on the tank hide live wiring, so leave those to a plumber.",
      },
      {
        q: "Should I repair or replace my water heater?",
        a: "Repair it when the leak or fault is at a part that threads or bolts on: a fitting, the drain valve, the relief valve, the cold shut-off, an element or a thermostat. Replace it when the tank itself leaks, because a rusted-through tank can't be fixed. A tank that only sweats while it heats up is fine.",
      },
      {
        q: "Why is my water heater leaking?",
        a: "Most leaks start at a fitting on top, the cold valve, the drain valve or the relief valve pipe, and those can be fixed. If all of those are dry and water still shows up at the bottom, the tank is likely leaking. Our article on [why a water heater leaks](/blog/water-heater-leaking) walks through how to tell.",
      },
      {
        q: "Should I replace the relief valve if it drips?",
        a: "Not before finding out why. The valve opens when pressure or heat gets too high, so a drip usually means high house pressure or a missing or failed expansion tank. A new valve alone rarely stops it. Never cap or plug that pipe.",
      },
      {
        q: "Why is my water heater rumbling?",
        a: "Sediment from the water settles on the tank bottom, and water trapped under it pops and rumbles as it heats. Flushing the tank through the drain valve can clear it if it hasn't hardened. On an old tank, loud rumbling often comes with other signs that it's near the end.",
      },
    ],
    related: [
      "water-heater-replacement",
      "tankless-water-heater-installation",
      "main-water-shut-off-valve-replacement",
      "leak-repair",
      "pipe-replacement",
    ],
  },
  {
    slug: "water-heater-replacement",
    metaTitle: "Water heater replacement in Bucks County, PA",
    metaDescription:
      "Tank leaking or past its age? We replace electric and heat pump water heaters, with the shut-off, expansion tank and relief pipe around them. Photos of real jobs.",
    eyebrow: "Philadelphia, Bucks County & South Jersey",
    h1: "Water heater replacement and installation",
    h2: {
      jobs: "Water heater replacement jobs we've done, with photos",
      faq: "Water heater replacement questions",
      where: "Water heater replacement in Philadelphia and nearby towns",
      related: "Other water heater and valve work",
      request: "Send us a photo of your water heater and its label",
    },
    lede: "Once the tank itself leaks, it can't be fixed, and that's when it's time for a new heater. Rusty hot water and a heater well past its age are the other signs. We take out the old heater, set the new one, and redo the valves and connections around it.",
    heroProject: "T-144",
    heroPhotos: [1, 2],
    signsTitle: "Water heater leaking or worn out? Signs it's time to replace it",
    signs: [
      {
        icon: "water",
        title: "Water around the base of the tank",
        text: "If the fittings and valves above it are dry, the tank has likely rusted through. A leaking tank can't be repaired.",
      },
      {
        icon: "rust",
        title: "Rusty water from the hot taps only",
        text: "Rust in the hot water alone can mean the inside of the tank is corroding.",
      },
      {
        icon: "temp",
        title: "Hot water runs out sooner",
        text: "Sediment fills the bottom of an old tank. On an electric heater it can also be a failed element.",
      },
      {
        icon: "noise",
        title: "Popping or rumbling while it heats",
        text: "That's sediment on the tank bottom. In an older heater it often shows up with other signs on this list.",
      },
      {
        icon: "clock",
        title: "Past its age on the label",
        text: "The serial number usually tells the year it was made. Many tanks last roughly 8 to 12 years.",
      },
      {
        icon: "valve",
        title: "No pan, no expansion tank, a stuck valve",
        text: `A new heater is the time to add them. In a [laundry closet](${pj("T-144")}) the new tank went in a metal pan with both.`,
      },
    ],
    symptomCta: {
      title: "Water heater leaking or near the end?",
      text: "Text us a photo of the label on the heater and of the pipes on top. If there's water on the floor, show where it is. We'll tell you if it looks like a repair or a new heater.",
    },
    scopeTitle: "What water heater replacement includes",
    scopeIntro: "Setting the new tank is only part of the job. The rest is the valves, pipes and drain around it.",
    scope: [
      {
        title: "Look at the old heater and the space",
        text: "We check its size and type, how it's piped, the shut-off on the cold line and where the relief valve pipe runs. A photo of the label and the top of the tank shows most of this ahead of time.",
      },
      {
        title: "Shut off, drain and take out the old tank",
        text: `The breaker goes off, the cold valve is closed, and the tank drains through its drain valve. If that cold valve won't close, the house main does it, and a crusted valve gets replaced, like the [one in Malvern](${pj("J86")}).`,
      },
      {
        title: "New heater set in a drain pan",
        text: `A metal pan under the tank catches a leak before it reaches the floor. In a [laundry closet](${pj("T-144")}) a Rheem electric tank went into one right next to the washer and dryer.`,
      },
      {
        title: "Connections, shut-off and expansion tank",
        text: `Copper risers go onto the tank with press fittings and tie into the house pipe. In [the same closet](${pj("T-144")}) we added a ball valve on the cold line and a thermal expansion tank on a tee.`,
      },
      {
        title: "Relief valve piped down, condensate drained",
        text: `The relief valve gets a pipe that runs down toward the floor or the pan, so hot water goes somewhere safe if it opens. On a [heat pump water heater in a closet](${pj("T-105")}) it drains into the pan, and a PVC line carries off the condensate.`,
      },
      {
        title: "Fill the tank, check joints, then power",
        text: `The tank fills with a hot tap open to push the air out, and every joint gets checked dry. Power comes last, because an electric element switched on in an empty tank burns out. For a heater with no tank at all, see [tankless installation](${sv("tankless-water-heater-installation")}).`,
      },
    ],
    featured: ["T-144", "T-105", "T-097"],
    reviews: [
      {
        name: "Z z.",
        date: "Jun 19, 2026",
        quote:
          "We discovered a water leak in our restroom that had been running continuously for several hours. … The issue turned out to be a small water heater above the restroom that was leaking. He quickly diagnosed the problem, explained everything clearly, and helped us resolve it.",
      },
      { name: "Hanum M.", date: "Oct 31, 2025" },
      { name: "KAMIA H.", date: "Oct 24, 2025" },
    ],
    faq: [
      {
        q: "Do I need a permit to install a water heater?",
        a: "Often, yes. Many cities and townships count a water heater swap as plumbing work that needs a permit, and some want an inspection after. The rules are local, so ask your building office what yours requires.",
      },
      {
        q: "How do I tell how old my water heater is?",
        a: "Look at the label on the side of the tank. Most makers put the year, and often the month, into the serial number, each in its own way. The maker's website or support line can read it for you.",
      },
      {
        q: "Do I need an expansion tank with a new water heater?",
        a: "If your main has a check valve or a pressure reducing valve, yes. Heated water expands, and in that kind of closed system it has nowhere to go, so pressure climbs each time the heater runs. A small tank on the cold line gives it room and keeps the relief valve from dripping.",
      },
      {
        q: "Will a heat pump water heater work in my closet?",
        a: "It can, if the closet gives it enough air. A heat pump heater pulls heat from the air around it, so a small closet usually needs a louvered door or ducting, per the maker's minimum space. It also makes condensate, so it needs a drain line, and a pan under it.",
      },
    ],
    related: [
      "tankless-water-heater-installation",
      "main-water-shut-off-valve-replacement",
      "leak-repair",
      "pipe-replacement",
      "water-heater-repair",
    ],
  },
  {
    slug: "tankless-water-heater-installation",
    parent: "water-heater-replacement",
    metaTitle: "Electric tankless water heater install, PA",
    metaDescription:
      "Electric tankless water heaters, installed with a service valve on each line so the unit can be flushed and descaled later. Photos of a real install.",
    eyebrow: "Philadelphia, Bucks County & South Jersey",
    h1: "Tankless water heater installation",
    h2: {
      jobs: "Tankless water heater installations we've done, with photos",
      faq: "Tankless water heater questions",
      where: "Tankless water heater installation in Philadelphia and nearby towns",
      related: "Other water heater work",
      request: "Send us a photo of your water heater",
    },
    lede: "Hot water that runs out halfway through a shower, or a tank taking up room you'd like back? A tankless heater hangs on the wall and heats water only as it flows through. We install electric units: we mount it, pipe the hot and cold lines, and put a service valve on each so it can be shut off and flushed later without cutting pipe.",
    heroProject: "T-010",
    heroPhotos: [0, 1],
    signsTitle: "Tankless water heater: signs it's a good fit for your house",
    signs: [
      {
        icon: "clock",
        title: "Your tank is near the end",
        text: "Replacing an old tank is the natural time to choose between another tank and tankless.",
      },
      {
        icon: "cabinet",
        title: "Little room for a tank",
        text: `A tankless unit hangs on the wall. In a [utility room](${pj("T-010")}) it went between the open studs.`,
      },
      {
        icon: "temp",
        title: "Hot water runs out mid-shower",
        text: "A tankless heater doesn't run out. It has a flow limit instead, so too many taps at once cool the water.",
      },
      {
        icon: "bolt",
        title: "A panel with room to spare",
        text: "Electric tankless units draw a lot of power at once. The panel has to have room for the circuits first.",
      },
      {
        icon: "pressure",
        title: "Less hot water flow than before",
        text: "On a tankless you already have, scale inside cuts flow and heat. It's due for descaling.",
      },
      {
        icon: "valve",
        title: "No service valves under the unit",
        text: "Without them there's nothing to hook a descaling pump to. They can be added to an existing heater.",
      },
    ],
    symptomCta: {
      title: "Hot water running short, or a tankless due for service?",
      text: "Text us a photo of your water heater and its label, and of the pipes where it connects. A photo of the electrical panel with the door open helps too. We'll tell you what it would take.",
    },
    scopeTitle: "What electric tankless water heater installation includes",
    scopeIntro: "Most of the planning happens before the unit goes on the wall: power, flow and where the pipes come in.",
    scope: [
      {
        title: "Check the power, the flow and the spot",
        text: "Whole-house electric units need large circuits, so the panel comes first. Then how many showers and taps run at the same time, and where the hot and cold lines can reach the wall.",
      },
      {
        title: "Old tank drained and taken out",
        text: "If a tank heater is being replaced, it's drained through its drain valve and taken out, and the pipes that fed it are cut back to where the new lines start.",
      },
      {
        title: "Mount the unit on the wall",
        text: `In a [utility room](${pj("T-010")}) a Rheem Performance electric tankless went between open studs. Inside it are 4 copper heating chambers, each with its own element.`,
      },
      {
        title: "A service valve on hot and on cold",
        text: `Under [that unit](${pj("T-010")}) there's a valve set on each line, red on hot and blue on cold, each with a drain port. With them the heater can be shut off and flushed without cutting into the pipe.`,
      },
      {
        title: "Hot and cold lines run to the house pipe",
        text: "From the valves the lines tie into the house supply. That job used red and blue PEX.",
      },
      {
        title: "Water on, air out, then power",
        text: `The lines fill and the air is run out at a hot tap before the power goes on. That unit came up reading 50C, about 122F. If hard water builds scale fast, a [softener or filter](${sv("water-filter-installation")}) slows it down.`,
      },
    ],
    featured: ["T-010"],
    reviews: [
      {
        name: "Joseph V.",
        date: "Jul 31, 2025",
        quote:
          "He arrived promptly at 4;30 as promised and went right to work. … No fuss, no muss just good quality workmanship.",
      },
      { name: "Janelle M.", date: "Dec 7, 2024" },
      { name: "Robin M.", date: "Jan 5, 2026" },
    ],
    faq: [
      {
        q: "Tankless or a new tank: which do I need?",
        a: "A tankless heater never runs out, but it can only heat so many gallons a minute, and less in winter when the water coming in is colder. A whole-house electric unit also needs a lot of power from the panel. A tank stores hot water and needs much less power at once. If several showers run at the same time or the panel has no room, a tank is often the simpler pick.",
      },
      {
        q: "How often should you descale a tankless water heater?",
        a: "As often as your heater's manual says. Many makers land between every six months and once a year, sooner with hard water. There's more in our [article on descaling](/blog/descale-tankless-water-heater).",
      },
      {
        q: "Do I need a permit to install a tankless water heater?",
        a: "Usually, yes. A water heater change is plumbing work, and an electric tankless unit often needs new circuits too, which many towns permit on their own. Ask your city or township building office what it requires.",
      },
      {
        q: "Can a homeowner install a tankless water heater?",
        a: "Hanging it on the wall is the easy part. The hard parts are the electrical supply, sizing it for how much hot water you use at once, and piping it with service valves for flushing. Many makers also tie the warranty to an install that follows their manual.",
      },
      {
        q: "Why is my tankless water heater running cold?",
        a: "Too many taps open at once can pass more water than it can heat. Scale inside, a clogged inlet screen or a failed element cut its heat too, and winter makes every unit a little weaker. If it's been a while since the last descaling, start there.",
      },
    ],
    related: [
      "water-heater-replacement",
      "water-filter-installation",
      "main-water-shut-off-valve-replacement",
      "pipe-replacement",
      "leak-repair",
    ],
  },
  {
    slug: "pipe-replacement",
    metaTitle: "Repiping and pipe replacement, Bucks County",
    metaDescription:
      "Old galvanized or corroded copper failing? We replace the failing runs with copper or PEX and redo old steel drains in PVC. Photos of real partial repipes.",
    eyebrow: "Philadelphia & South Jersey",
    h1: "Repiping and old pipe replacement",
    h2: {
      jobs: "Pipe replacement jobs we've done, with photos",
      faq: "Repiping questions",
      where: "Repiping in Philadelphia and nearby towns",
      related: "Other pipe and valve work",
      request: "Send us a photo of the old pipes",
    },
    lede: "When pipe wears out along its length, fixing one leak at a time stops making sense. We replace the runs that are failing, in copper, PEX or both, and tie them into the pipe that's still sound. The signs are brown water from the cold tap, weak flow at more than one faucet, or green crust along a long stretch of copper.",
    heroProject: "T-123",
    signsTitle: "Signs it's time to replace the pipes in your house",
    signs: [
      {
        icon: "pressure",
        title: "Weak flow at several faucets",
        text: "One weak faucet is usually the faucet. A whole floor with weak flow points to the pipe.",
      },
      {
        icon: "water",
        title: "Brown water from the cold tap",
        text: "Worst first thing in the morning. It often comes from galvanized steel rusting inside.",
      },
      {
        icon: "rust",
        title: "Gray threaded pipe, rusty at the joints",
        text: "Galvanized steel rusts from the inside and is thinnest at the threads, so that's where it lets go first.",
      },
      {
        icon: "stain",
        title: "Crust along the copper, not at one joint",
        text: `In a [basement wall chase](${pj("T-123")}) the copper around an old tee and valve was dark, rough and crusted.`,
      },
      {
        icon: "wrench",
        title: "Tape and clamps on the pipe",
        text: `Each one marks a spot that already leaked. In [Collingswood](${pj("J35")}) a taped PVC stub sat on old threaded steel.`,
      },
      {
        icon: "drip",
        title: "Leak after leak on the same lines",
        text: "A second or third repair on one run means the pipe between the repairs is going too.",
      },
    ],
    symptomCta: {
      title: "Not sure what your pipes are made of?",
      text: "Text us photos of the pipe where it comes in at the meter, under a sink and near the water heater. We'll tell you what you have and which runs look like they're due.",
    },
    scopeTitle: "What a partial repipe includes",
    scopeIntro: "Repiping doesn't have to mean the whole house. It starts with deciding which runs go and where the new pipe ties into the old.",
    scope: [
      {
        title: "Trace the pipe from the meter",
        text: "We follow the lines from the main to the fixtures and note what each run is made of, where it's crusted or patched, and where it's still sound.",
      },
      {
        title: "Water off, walls or floor opened where needed",
        text: `Pipe in an open basement is the easy part. In [Willingboro](${pj("J75")}) the wall behind the tub was opened from the back side, so the tile stayed. For a [new kitchen sink spot](${pj("T-034")}) the floor came up along one joist bay.`,
      },
      {
        title: "Copper where pipe runs exposed",
        text: `Copper holds up to heat and light, so it suits basements and chases. In a [basement wall chase](${pj("T-123")}) the corroded copper and valve came out, and new copper went in on press fittings with a lead-free ball valve on each side of the tee.`,
      },
      {
        title: "PEX where it has to bend through walls",
        text: "PEX bends, so it runs through walls and floors with few fittings. It joins old copper with brass adapters, the way the new tub valve in Willingboro ties back into the copper.",
      },
      {
        title: "Old steel drains redone in PVC",
        text: `In [Collingswood](${pj("J35")}) threaded steel up a block wall became one length of PVC. In a [stone crawlspace](${pj("T-014")}) a new PVC line with a cleanout runs out through the foundation. Cast iron has its own page: [cast iron pipe replacement](${sv("cast-iron-pipe-replacement")}).`,
      },
      {
        title: "Tie-ins, valves, water back on",
        text: `Each spot where new pipe meets old gets a transition fitting made for it, and a valve where a branch should shut off on its own. Then the water goes back on and every joint is checked. If the trouble is the pipe from the street, that's [water line replacement](${sv("water-line-replacement")}).`,
      },
    ],
    featured: ["T-123", "J75", "J35", "T-014"],
    reviews: [
      {
        name: "Mary M.",
        date: "May 5, 2025",
        quote:
          "The bathroom had no access panel and he had to cut the wall to access the pipes. Not only was the connection to the faucet leaking but the joint to the connection in the wall was also leaking. He did an excellent job replacing the copper as well as replacing the wallboard.",
      },
      {
        name: "Susan s.",
        date: "Jul 25, 2025",
        quote: "Roman seemed very knowledgeable and replaced my broken rotting pipes.",
      },
      {
        name: "Lori B.",
        date: "Apr 30, 2026",
        quote: "Quickly and efficiently repaired my sink which was loose as well as replaced corroded pipes.",
      },
    ],
    faq: [
      {
        q: "Is repiping worth it?",
        a: `When the pipe keeps failing, yes. Galvanized steel that's rusting shut, copper with pinholes in more than one spot, or a line that's more clamps than pipe is worth replacing rather than patching again. One leak in otherwise sound copper is a repair, and the pipe stays. More in our article on [copper vs PEX repiping](/blog/copper-vs-pex-repipe).`,
      },
      {
        q: "When should I replace the pipes in my house?",
        a: "Weak flow at several fixtures at once, brown water from the cold tap, repeat leaks on the same lines, or green crust along long stretches of copper. A remodel that opens the walls is also a good time, even if the old pipe is only getting close.",
      },
      {
        q: "Does galvanized pipe need to be replaced?",
        a: "Sooner or later, yes. It rusts from the inside, the opening gets smaller every year, and once the flow drops it can't be cleaned out. If yours still works, plan for it before it starts leaking at the threads.",
      },
      {
        q: "PEX or copper: which should I repipe with?",
        a: "Both are good pipe. PEX bends, needs fewer fittings and handles a freeze better, but it shouldn't sit in sunlight, even through a basement window. Copper suits pipe that runs exposed or near heat. Many partial repipes use both, joined with brass adapters.",
      },
      {
        q: "Can you repipe just part of a house?",
        a: "Yes, and it's common. One bathroom, one floor or the pipe off the main can be replaced, and the new pipe ties into the old with brass adapters or press fittings. The old pipe has to be sound where the new pipe joins it.",
      },
    ],
    related: ["leak-repair", "cast-iron-pipe-replacement", "water-line-replacement", "main-water-shut-off-valve-replacement", "shower-valve-replacement"],
  },
  {
    slug: "water-line-replacement",
    metaTitle: "Water service line replacement, Bucks County",
    metaDescription:
      "Wet yard, low pressure or an old line from the street? We dig down to the curb stop and run a new copper water service to the house. Photos of a real job.",
    eyebrow: "Philadelphia & nearby towns in PA and NJ",
    h1: "Water service line replacement",
    h2: {
      jobs: "Water line jobs we've done, with photos",
      faq: "Water service line questions",
      where: "Water line replacement in Philadelphia and nearby towns",
      related: "Other water line and valve work",
      request: "Send us a photo of the pipe where it comes in",
    },
    lede: "The pipe from the curb to your house can leak underground where you don't see it. We dig down to the curb stop, run new copper, and tie it in at both ends. Watch for a wet patch in the yard that won't dry, low pressure at every faucet, or a water bill that jumped with nothing running.",
    heroProject: "T-151",
    signsTitle: "Main water line leaking? Signs the service line needs replacing",
    signs: [
      {
        icon: "water",
        title: "A wet patch in the yard",
        text: "Soggy ground or a strip of greener grass between the street and the house, in dry weather.",
      },
      {
        icon: "meter",
        title: "The meter moves with nothing running",
        text: "If your meter sits in a pit at the curb, a leak on the line to the house shows up there.",
      },
      {
        icon: "pressure",
        title: "Low pressure at every faucet",
        text: "When the whole house is weak at once, an old steel or lead line from the street can be part of it.",
      },
      {
        icon: "rust",
        title: "Rusty water at every tap",
        text: "Brown water from all the faucets, not just one, can come from an old steel service line.",
      },
      {
        icon: "valve",
        title: "A curb stop nobody can find or turn",
        text: `On [this job](${pj("T-151")}) the brass curb stop sat at the bottom of the hole, dull and caked with soil.`,
      },
      {
        icon: "wrench",
        title: "Soft gray pipe where the water comes in",
        text: "If a key scratch shows shiny silver and a magnet won't stick, it may be lead. Ask your water utility.",
      },
    ],
    symptomCta: {
      title: "Wet yard, low pressure or a high water bill?",
      text: "Text us a photo of the pipe where it comes through the basement wall, with the meter and valve in the shot, and one of any wet spot outside. We'll tell you what it most likely is.",
    },
    scopeTitle: "What water service line replacement includes",
    scopeIntro: "The new pipe is the short part of the job. Most of the work is getting to the line at each end and making those connections right.",
    scope: [
      {
        title: "Call the utility and 811 first",
        text: "Your water utility says where its part of the line ends and what it wants at the curb. A call to 811 gets other buried utility lines marked before anyone digs.",
      },
      {
        title: "Dig down to the curb stop",
        text: `On [this job](${pj("T-151")}) the hole went down in the strip between the curb and a fence, through red clay, gravel and broken brick, to the brass curb stop.`,
      },
      {
        title: "Water off at the curb",
        text: "The curb stop shuts water to the one house. Some utilities want to turn it themselves, so that can mean a visit from them first.",
      },
      {
        title: "New soft copper from the curb stop",
        text: "Soft copper comes in coils, so it runs underground with few joints. On this line it ties into the curb stop with a bronze elbow and a compression fitting with a bolted grip.",
      },
      {
        title: "Meter pit, when the meter goes outside",
        text: `A meter pit is a buried barrel with a lid, deep enough to keep the pipes below the frost line. On [the same job](${pj("T-151")}) a Ford Meter Box pit went in by the curb, with the copper coming in at its base through a Ford brass elbow.`,
      },
      {
        title: "Tie in at the house, water back on",
        text: `At the house the new line comes through the foundation to the main valve. If that valve is old, it makes sense to [replace the main shut-off](${sv("main-water-shut-off-valve-replacement")}) at the same time. Then the water goes back on and every joint is checked while it's still in view.`,
      },
    ],
    featured: ["T-151"],
    reviews: [
      {
        name: "Prerit D.",
        date: "Oct 28, 2025",
        quote: "Roman was polite and did a good job on replacing the water line and the valve.",
      },
      { name: "Michael F.", date: "Sep 28, 2026" },
      { name: "Trushti P.", date: "Oct 28, 2025" },
    ],
    faq: [
      {
        q: "Who pays for water line repair?",
        a: "It depends on the utility. In many towns the homeowner owns the service line at least from the curb stop to the house, and sometimes all the way from the main in the street. The utility usually owns the main and often the meter. Call the number on your water bill and ask where their part ends.",
      },
      {
        q: "Does homeowners insurance cover main water line replacement?",
        a: "Often not for a line that simply wore out, since most policies leave out wear and age. Some cover damage a sudden break causes inside the house, and some insurers and utilities sell separate service line coverage. Read your policy or call your agent before the work starts.",
      },
      {
        q: "Can I replace my own water main?",
        a: "The pipe on your side is yours, but the job means digging to the curb stop, shutting water off at the street, and making connections the utility may want to see or make itself. Many towns also want a permit and an inspection for a new service line. Ask your utility first: some have rules on the pipe material and on who works at the curb.",
      },
      {
        q: "How do I know if I have a lead service line?",
        a: "Look at the pipe where it comes through the basement wall, before the meter or main valve. Lead is dull gray and soft, a key scratch shows shiny silver, and a magnet won't stick to it. Your water utility can usually tell you what your line is made of.",
      },
      {
        q: "Water line repair or replacement: which do I need?",
        a: "One leak on a line that's otherwise sound can be dug up and repaired at that spot. An old galvanized or lead line, one that has leaked before, or one with low flow along its length is better replaced from the curb to the house. Copper is still a common pick for the new line because it holds up well underground.",
      },
    ],
    related: ["main-water-shut-off-valve-replacement", "pipe-replacement", "leak-repair", "outdoor-plumbing", "burst-pipe-repair"],
  },
  {
    slug: "outdoor-plumbing",
    metaTitle: "Outdoor plumbing & yard water lines, PA & NJ",
    metaDescription:
      "Leaking yard line, split outside faucet, or water wanted at the patio or garage? We replace buried lines and hose bibs and run new ones. Real job photos.",
    eyebrow: "Philadelphia, Montgomery County & New Jersey",
    h1: "Outdoor plumbing and yard water lines",
    h2: {
      jobs: "Outdoor plumbing jobs we've done, with photos",
      faq: "Outdoor plumbing questions",
      where: "Outdoor plumbing in Philadelphia and nearby towns",
      related: "Other outdoor and water line work",
      request: "Send us a photo of the faucet or the spot outside",
    },
    lede: "Pipe outdoors has to get through winter, so it's either drained before a freeze or buried below the frost line. We replace hose bibs and the pipe behind them, run water out to a patio sink, shower or garage, and replace buried lines between the curb and the house.",
    heroProject: "T-151",
    signsTitle: "Outdoor plumbing problems? Signs it's the faucet or the line underground",
    signs: [
      {
        icon: "drip",
        title: "Outside faucet dripping or split",
        text: `A worn washer, or a freeze that split the body. That's [outdoor faucet replacement](${sv("outdoor-faucet-replacement")}).`,
      },
      {
        icon: "water",
        title: "A wet spot in the yard",
        text: "Soggy or extra-green ground along the water line, even in dry weeks, can mean a leak underground.",
      },
      {
        icon: "meter",
        title: "The meter moves with everything off",
        text: "Turn off every tap and watch the meter. If its leak dial still turns, water is going somewhere.",
      },
      {
        icon: "freeze",
        title: "A line to the garage that froze",
        text: "Pipe above the frost line that wasn't drained for winter splits in the first hard freeze.",
      },
      {
        icon: "slowdrain",
        title: "Every drain slow at once",
        text: "When all the drains back up together, the trouble is often in the line out to the street.",
      },
      {
        icon: "valve",
        title: "A curb stop buried in dirt",
        text: `The curb stop shuts off water to one house. [This one](${pj("T-151")}) sat by the sidewalk, dull and caked with soil.`,
      },
    ],
    symptomCta: {
      title: "Outside faucet, yard line or a wet spot in the grass?",
      text: "Text us a photo of the faucet or the spot outside, and one of where the pipe comes into the house. We'll tell you what it most likely is and what it takes to get to it.",
    },
    scopeTitle: "What outdoor plumbing work includes",
    scopeIntro: "Outdoor work comes down to getting to the pipe, and keeping it from freezing once it's back in place.",
    scope: [
      {
        title: "Find where the line runs",
        text: "We start inside, where the pipe leaves the house, and follow it out. Before anyone digs, 811 has to mark the buried utility lines in the yard. The call is free.",
      },
      {
        title: "Outside faucets and the pipe behind them",
        text: `A hose bib needs a shut-off inside, so it can be drained for winter. On one stone house, new PEX ran to a brass elbow set in fresh mortar, and the new hose bib was mortared into the wall. More on the [outdoor faucet page](${sv("outdoor-faucet-replacement")}).`,
      },
      {
        title: "Water out to a patio sink, shower or garage",
        text: "A new line leaves the house with its own shut-off inside. It's buried below the frost line, or run so it can be drained each fall. An outdoor sink or shower also needs a drain, and where that can go depends on the town.",
      },
      {
        title: "Dig to the buried pipe",
        text: `Short repairs get a hole, long runs get a trench. In [one job](${pj("T-151")}) the hole went down beside the curb through red clay, gravel and broken brick. In [another](${pj("T-141")}) the trench ran beside a gravel driveway from the street to the house.`,
      },
      {
        title: "New water service at the curb",
        text: `New soft copper runs to the curb stop, joined with brass and bronze fittings. In [that curb job](${pj("T-151")}) a new meter pit with a cast lid keeps the meter outside, where it can be read or swapped. More on [water line replacement](${sv("water-line-replacement")}).`,
      },
      {
        title: "New drain pipe in the trench",
        text: `Pipe in a trench needs firm, even bedding and a steady slope the whole way. In the [driveway trench](${pj("T-141")}) new service weight cast iron went in hub and spigot, with a gasket sealing each joint.`,
      },
    ],
    featured: ["T-151", "T-141"],
    reviews: [
      {
        name: "Jonathan A.",
        date: "Jul 2, 2025",
        quote:
          "Roman quickly helped me identify a water leak that was causing my utility bill to rise. Leak occurred outdoor under the deck and I would have never found it. Once identified, he quickly diagnose the problem and suggested a solution.",
      },
      { name: "Marcella L.", date: "Apr 24, 2025" },
      { name: "Maxwell F.", date: "Oct 3, 2025" },
    ],
    faq: [
      {
        q: "How do I get water to a detached garage or shed?",
        a: "A line leaves the house through the foundation or a wall, with a shut-off valve inside. From there it's buried below the frost line out to the building, or run where it can be drained each fall if it's only used in summer. PEX or polyethylene pipe is common underground.",
      },
      {
        q: "Can I have an outdoor shower or sink plumbed?",
        a: "Yes. It needs a cold line, and a hot one if you want warm water, each with a shut-off inside the house so the outside part can be drained for winter. It also needs a drain. Where that drain water may go depends on your town, so ask before you plan it.",
      },
      {
        q: "How deep should an outdoor water line be buried?",
        a: "Below the frost line, so the ground around the pipe never freezes. That depth is set by local code and changes from place to place. Your town's building department can tell you the number. A line that can't go that deep has to be one you drain before winter.",
      },
      {
        q: "Who owns the water line between the street and my house?",
        a: "In many towns you own the line from the curb stop to the house, and sometimes all the way from the main in the street. The utility owns the main and often the meter. Call the number on your water bill and ask where their part ends.",
      },
      {
        q: "How do I winterize outdoor plumbing?",
        a: "Close the inside shut-off for each outside faucet or line, then open the outside faucet so the pipe drains. Take the hoses off, even on frost-free spigots. Lines to a garage, sink or shower that aren't buried deep get drained the same way, from a drain valve at the low point.",
      },
    ],
    related: [
      "outdoor-faucet-replacement",
      "water-line-replacement",
      "burst-pipe-repair",
      "main-water-shut-off-valve-replacement",
      "pipe-replacement",
    ],
  },
  {
    slug: "water-filter-installation",
    metaTitle: "Whole house water filter installation, PA",
    metaDescription:
      "Putting in a whole house filter or softener? We pipe the tanks into the main line with shut-off valves around them and run their drain lines. Job photos.",
    eyebrow: "Philadelphia, Bucks County & South Jersey",
    h1: "Whole house water filter installation",
    h2: {
      jobs: "Our water treatment work, with photos",
      faq: "Whole house water filter questions",
      where: "Whole house water filter installation in Philadelphia and nearby towns",
      related: "Other water line work",
      request: "Send us a photo of where your water comes in",
    },
    lede: "A water test tells you which filter or tank you need, because white crust on the faucets, orange stains in the tub and a sulfur smell each have their own fix. We set the tanks on the main line and pipe them in with shut-off valves around them, so they can be serviced without cutting water to the house.",
    heroProject: "T-147",
    signsTitle: "Signs you need a whole house water filter or water softener",
    signs: [
      {
        icon: "stain",
        title: "White crust and spots",
        text: "Scale on faucets, showerheads and glasses means hard water. A softener is the tank for that.",
      },
      {
        icon: "rust",
        title: "Orange or brown stains",
        text: "Stains in the tub, toilet or laundry usually point to iron in the water.",
      },
      {
        icon: "smell",
        title: "A rotten egg smell",
        text: "Sulfur in the water smells on both taps. If it's only on the hot side, the water heater is the likelier source.",
      },
      {
        icon: "pressure",
        title: "Pressure dropping over time",
        text: "Scale and sediment build up in aerators and pipes. A filter cartridge that's never changed does the same.",
      },
      {
        icon: "temp",
        title: "Scale in the water heater",
        text: "Hard water leaves minerals in the tank. A rumbling heater is often that scale.",
      },
      {
        icon: "valve",
        title: "A system with no valves around it",
        text: `Then servicing it means shutting off the house. On [this basement job](${pj("T-147")}) each tank has a ball valve on both sides.`,
      },
    ],
    symptomCta: {
      title: "Not sure what's in your water?",
      text: "Text us a photo of where the main comes into the house, with the meter or well tank in the shot. Add any water test results you have. We'll tell you where a filter or tank would fit.",
    },
    scopeTitle: "What water filtration system installation includes",
    scopeIntro: "The tanks are the simple part. Most of the work is the piping around them, so the water can be shut off, bypassed and drained.",
    scope: [
      {
        title: "Start with what's in the water",
        text: "A softener takes out hardness. Other tanks remove iron, sulfur smell or sediment. A water test decides which one, before any equipment is bought.",
      },
      {
        title: "Pick the spot on the main line",
        text: "Usually right after the main shut-off and the meter, or the pressure tank on a well, before the line splits to the water heater. The spot needs floor space, a drain nearby and an outlet for tanks with control heads.",
      },
      {
        title: "Set the tanks and run the copper",
        text: `In a [block-wall basement](${pj("T-147")}) two fiberglass tanks went along the wall, and the new copper ran under low ducts and old pipes to reach their control heads.`,
      },
      {
        title: "Valves on both sides of each tank",
        text: `On [that job](${pj("T-147")}) each leg got a brass ball valve, with brass unions at the heads. Either tank can be shut off at its head when it needs service.`,
      },
      {
        title: "Drain lines from the heads",
        text: `Most treatment tanks flush themselves on a schedule, so each head needs a drain line. On [that job](${pj("T-147")}) both drains tie into white plastic pipe along the wall.`,
      },
      {
        title: "Water back on, joints checked",
        text: `The water goes back on slowly and every joint gets checked. If the main valve won't close for the job, [it can be replaced](${sv("main-water-shut-off-valve-replacement")}) first. Old pipe around the main is [pipe replacement](${sv("pipe-replacement")}) work.`,
      },
    ],
    featured: ["T-147"],
    reviews: [
      { name: "Queen'S Q.", date: "Oct 23, 2025" },
      { name: "Sheila B.", date: "Dec 18, 2025" },
      { name: "CARMEN R.", date: "Aug 6, 2026" },
    ],
    faq: [
      {
        q: "Where should a whole house water filter be installed?",
        a: "On the main line, after the main shut-off and the meter, or after the pressure tank on a well. It goes before the line splits, so the water heater and every tap get treated water. Outside faucets are often left on untreated water. Leave room around it for service, and a drain close by for tanks that flush.",
      },
      {
        q: "How long does it take to install a water filtration system?",
        a: "An under sink filter is a short job. A whole house filter or softener takes longer, mostly for cutting into the main line and running the drain. How long depends on how easy the main is to reach and how much pipe has to run. A photo of your main gives a good idea ahead of time.",
      },
      {
        q: "Water softener or whole house filter: which do I need?",
        a: "A softener is built for hardness, the minerals that leave scale. It isn't made to take out sediment or chlorine taste. A sediment filter catches sand and grit, and a carbon filter takes out chlorine taste and smell. Iron and sulfur often need their own tank. A water test tells you which problem you have, and some houses need two tanks in a row.",
      },
      {
        q: "Can an under sink water filter go on any sink?",
        a: "Most kitchen sinks, yes. The filter hangs inside the cabinet and tees into the cold line, and its small faucet usually needs a hole in the sink or the counter. Leave room to change the cartridges, and for a disposal or a pull-down hose if you have them.",
      },
      {
        q: "Does a water softener need a drain?",
        a: "Yes. A softener flushes itself on a schedule and sends that water to a drain, so it needs a floor drain, laundry sink or standpipe nearby. Most whole house filters with a control head do the same. A cartridge filter in a housing doesn't, but it needs room below to unscrew the housing.",
      },
    ],
    related: [
      "main-water-shut-off-valve-replacement",
      "water-heater-replacement",
      "tankless-water-heater-installation",
      "pipe-replacement",
      "water-line-replacement",
    ],
  },
  {
    slug: "sump-pump-replacement",
    metaTitle: "Sump pump replacement in Bucks County, PA",
    metaDescription:
      "Sump pump humming, running nonstop or not starting? We fix the float or check valve, or replace the pump, basin and discharge line. Photos of real jobs.",
    eyebrow: "Philadelphia & South Jersey",
    h1: "Sump pump replacement and installation",
    h2: {
      jobs: "Sump pump jobs we've done, with photos",
      faq: "Sump pump questions",
      where: "Sump pump replacement in Philadelphia and nearby towns",
      related: "Other basement and drain work",
      request: "Send us a photo of the sump pit",
    },
    lede: "Sump pump running every few minutes, or sitting still while the water rises? Sometimes it's only a stuck float. Often the pump is worn out, or the discharge pipe above it has rusted. We fix the switch or valve when that's the problem, replace the pump when it's done, and redo the basin or the discharge line when they need it.",
    heroProject: "J46",
    heroPhotos: [1, 2],
    signsTitle: "Sump pump not working? Signs it needs repair or replacement",
    signs: [
      {
        icon: "noise",
        title: "Hums but doesn't empty the pit",
        text: "The motor runs and the water stays. That's a jammed impeller, a blocked intake or a worn-out pump.",
      },
      {
        icon: "clock",
        title: "Runs every few minutes",
        text: "Often a stuck float, or a check valve that lets the water in the pipe fall back into the pit.",
      },
      {
        icon: "water",
        title: "Water near the top of the pit",
        text: "The float should start the pump well before that. If it doesn't, the switch or the pump has quit.",
      },
      {
        icon: "rust",
        title: "A rusted discharge line",
        text: `In Collingswood the [old metal line above the pit](${pj("J46")}) was rust brown from end to end.`,
      },
      {
        icon: "drip",
        title: "Wet joints when it runs",
        text: "Every cycle pushes water up the riser under pressure. A weeping joint leaves a puddle beside the pit.",
      },
      {
        icon: "crack",
        title: "A cracked or open pit",
        text: `Dirt falling in can jam the float. In Mt. Airy a [new square basin went into the floor](${pj("J25")}).`,
      },
    ],
    symptomCta: {
      title: "Sump pump not starting, or running nonstop?",
      text: "Text us a photo looking down into the pit with the cover off, and one of the pipe going up from it. We'll tell you if it looks like the switch, the pump or the line.",
    },
    scopeTitle: "What sump pump replacement includes",
    scopeIntro: "A sump job begins in the pit, then follows the water up the pipe and out of the house.",
    scope: [
      {
        title: "Look at the pit, the pump and the switch",
        text: "We check how deep the pit is and what it's lined with, what kind of float the pump has, and what it's plugged into.",
      },
      {
        title: "Sump pump repair, when the pump itself is fine",
        text: "A float caught on the pit wall, a clogged intake screen or a failed check valve can be fixed, and the pump stays.",
      },
      {
        title: "New pump, when the old one is done",
        text: `The new pump sits level on the pit floor, with its float clear of the walls and the pipe. In [Mt. Airy](${pj("J25")}) it's an Everbilt, with a float on a rod beside it that switches it on as the water rises.`,
      },
      {
        title: "Sump pump installation in a new basin",
        text: `When the pit itself is the problem, a new basin goes into the floor. In [Mt. Airy](${pj("J25")}) a square black basin went in, with fresh concrete smoothed around it up to the stone foundation.`,
      },
      {
        title: "Discharge line redone in PVC",
        text: `In [Collingswood](${pj("J46")}) the rusted metal line came out and PVC went in, with a ball valve on each branch and a banded rubber coupling down to the pump riser. On the same visit a new PVC drain stack went up on another wall, which is [pipe replacement](${sv("pipe-replacement")}) work.`,
      },
      {
        title: "Fill the pit and watch it cycle",
        text: `Water goes into the pit until the float lifts. The pump should start, empty the pit and shut off on its own. If a basement floor drain is backing up too, see [drain clog repair](${sv("drain-clog-repair")}).`,
      },
    ],
    featured: ["J46", "J25"],
    reviews: [
      {
        name: "Vishal d.",
        date: "Jul 3, 2025",
        quote:
          "I recently had Roman from Prime Plumb install a new sump pump, and I couldn’t be more pleased with the experience. He showed up on time, got straight to work, and had the installation done quickly and efficiently. Roman was professional, courteous, and clearly knew what he was doing.",
      },
      {
        name: "Sam K.",
        date: "Mar 25, 2025",
        quote:
          "I needed my sewage ejector pump replaced, which was a big and messy job. Roman took care of everything … I will absolutely be using his services again!",
      },
      {
        name: "Ronak D.",
        date: "Aug 2, 2026",
        quote:
          "Roman from PRIME_PLUMB did an excellent job replacing the macerator pump in our basement bathroom. … took the time to verify compatibility between the existing and new pump before starting the installation. The replacement was completed efficiently, everything was tested thoroughly, and the work area was left spotless.",
      },
    ],
    faq: [
      {
        q: "Can I replace a sump pump myself?",
        a: "Often, yes, when it's a straight swap: the same kind of pump in the same pit, with the discharge pipe lining up. Unplug the old pump first, and set the new one so its float can't catch on the pit wall. It gets harder when the pit has to be dug out or replaced, or the discharge line is rusted in place and has to be redone.",
      },
      {
        q: "Sump pump repair or replacement: which do I need?",
        a: "A stuck float switch, a clogged intake or a bad check valve can be fixed and the pump kept. A pump that hums without moving water, runs hot or is rusted through is usually replaced. Many sump pumps last somewhere around 7 to 10 years, so an old pump with a new problem is often worth replacing.",
      },
      {
        q: "Why does my sump pump run all the time?",
        a: "Most often the float is stuck up, or the check valve has failed and the water in the pipe falls back into the pit every time the pump stops. In a wet season it can simply be a lot of groundwater. If it runs while the pit is empty, the switch is stuck.",
      },
      {
        q: "Is a sewage ejector pump the same as a sump pump?",
        a: "No. A sump pump moves groundwater out of a pit in the basement floor. A sewage ejector sits in a sealed basin and pumps waste from a basement toilet, shower or laundry up to the sewer line. They wear out in similar ways, but an ejector basin has to stay sealed and vented.",
      },
      {
        q: "Where should my sump pump discharge go?",
        a: "Outside and away from the foundation, so the water doesn't soak back down next to the basement wall. Many towns don't allow sump water into the sanitary sewer, because groundwater can overload the treatment plant during storms. Ask your town before tying it into a house drain.",
      },
    ],
    related: ["drain-clog-repair", "pipe-replacement", "cast-iron-pipe-replacement", "outdoor-faucet-replacement", "leak-repair"],
  },
  {
    slug: "bathroom-plumbing-rough-in",
    metaTitle: "Bathroom remodel plumbing in Bucks County, PA",
    metaDescription:
      "Remodeling a bathroom or adding one? We run new drains and PEX water lines while the floor is open, set the flange, then hook up the fixtures. Real job photos.",
    eyebrow: "Philadelphia, Bucks County & South Jersey",
    h1: "Plumber for your bathroom remodel",
    h2: {
      jobs: "Bathroom rough-in jobs we've done, with photos",
      faq: "Bathroom remodel plumbing questions",
      where: "Bathroom remodel plumbing in Philadelphia and nearby towns",
      related: "Other bathroom work",
      request: "Send us a photo of the bathroom",
    },
    lede: "The plumbing for a new or rearranged bathroom goes in while the floor and walls are still open. We run the new drains and water lines to where each fixture will sit, then set the toilet, vanity and sink once the floor is down. That covers gutting a bathroom, moving a toilet, or adding a half bath.",
    heroProject: "T-158",
    heroPhotos: [0, 2],
    signsTitle: "Planning a bathroom remodel? Signs the plumbing has to change",
    signs: [
      {
        icon: "wrench",
        title: "The floor is already open",
        text: `Bare joists are the time to run new pipe. On [one bathroom](${pj("T-029")}) the drains and PEX went in through cut-out planks.`,
      },
      {
        icon: "slowdrain",
        title: "The toilet is moving",
        text: "Its drain is the biggest pipe in the room and needs slope back to the stack. Moving it means opening the floor.",
      },
      {
        icon: "water",
        title: "A new shower or tub spot",
        text: "A new shower drain needs its own trap under the floor and a vent close enough to it.",
      },
      {
        icon: "rust",
        title: "Old pipe under the bathroom",
        text: "Galvanized water lines and old metal drains are easier to replace before the tile goes down than after.",
      },
      {
        icon: "cabinet",
        title: "A new vanity or sink",
        text: `Supply stubs and the drain must land inside the cabinet. In a [stone-walled room](${pj("T-156")}) they come up through the floor.`,
      },
      {
        icon: "temp",
        title: "A half bath far from the heater",
        text: `A distant sink waits a long time for hot water. In one [small bathroom](${pj("T-097")}) a mini tank under the vanity feeds it.`,
      },
    ],
    symptomCta: {
      title: "Planning a bathroom remodel?",
      text: "Text us a photo of the room as it is now, with the floor and the wall behind the toilet in the shot, and a sketch of where each fixture should go. We'll tell you what the plumbing will take.",
    },
    scopeTitle: "What bathroom plumbing rough-in includes",
    scopeIntro: "Rough-in is everything that goes in before the floor and walls close. The fixtures go on at the end.",
    scope: [
      {
        title: "Lay out where each fixture goes",
        text: `Toilet center, sink center, shower drain: each one sets where a pipe comes up. On a [kitchen sink job](${pj("T-034")}) the spot was marked in blue tape before any planks were cut.`,
      },
      {
        title: "Open the floor and run the drains",
        text: `Drains need steady slope back to the stack, so they go in first. On [one bathroom](${pj("T-029")}) we ran a 3-inch PVC drain down a joist bay to the toilet spot, with the sink drain turning down to meet it.`,
      },
      {
        title: "Run the water lines in PEX",
        text: `Red and blue PEX goes through drilled joists on brass crimp fittings, and each line ends capped at its fixture. In that [bathroom](${pj("T-029")}) the toilet supply ends in a copper stub-out on a 2x4 block.`,
      },
      {
        title: "Test before anything is closed",
        text: "Drains and water lines get tested while they're still in sight. A bad joint found now takes minutes to fix. Found after the tile is down, it means tearing it back up.",
      },
      {
        title: "Set the flange on the finished floor",
        text: `Once the floor is in, the flange goes on top of it. On a [flagstone floor](${pj("T-158")}) it was screwed straight into the stone, and on [vinyl plank](${pj("T-097")}) a 1/4-inch spacer brought it up. More on the [toilet flange page](${sv("toilet-flange-replacement")}).`,
      },
      {
        title: "Toilet, vanity and sink hooked up",
        text: `Stops, braided supplies, traps and the toilet go on last. A new shower valve has its own page: [shower valve replacement](${sv("shower-valve-replacement")}).`,
      },
    ],
    featured: ["T-029", "T-158", "T-097", "T-034"],
    reviews: [
      {
        name: "Mohammed S.",
        date: "Feb 27, 2025",
        quote:
          "One major task was adding a sewage pipe to a toilet that never had one … He took his time to ensure everything was properly sealed, checked, and tested.",
      },
      { name: "Kenneth K.", date: "Feb 5, 2026" },
      { name: "Andrew S.", date: "Mar 5, 2025" },
    ],
    faq: [
      {
        q: "Do plumbers do bathroom renovations?",
        a: "A plumber does the plumbing part: drains, vents and water lines in the floor and walls, then the toilet, sink and shower valve at the end. Tile, drywall and cabinets are usually other trades. On a remodel the plumber comes in once the room is opened up, and again once the floor and walls are finished.",
      },
      {
        q: "Can I move or relocate my toilet drain?",
        a: "Usually, yes, if the floor can be opened. The drain needs steady slope back to the stack and a vent, so how far it can move depends on where the stack is and which way the joists run. Moving it along the joists is simpler than moving it across them.",
      },
      {
        q: "What is a bathroom plumbing rough-in?",
        a: "It's the plumbing that goes in before the walls and floor are closed: drains, vents and water lines, each stopped and capped where a fixture will go. Setting the fixtures is the finish work, done after tile and paint.",
      },
      {
        q: "When should the new plumbing be tested?",
        a: "Before anything covers it. Drains are filled with water or air and watched for a drop, and water lines are put under pressure. Where the work needs a permit, the inspector usually wants to see it open too, so plan for that before the walls close.",
      },
      {
        q: "What goes into a shower drain installation?",
        a: "A trap under the floor, a vent within a set distance of that trap, and slope back to the main drain. The shower pan or base has to sit level and fully supported, and the drain has to fit that pan. Get the drain height right before tile, because it's hard to change after.",
      },
    ],
    related: ["toilet-flange-replacement", "shower-valve-replacement", "faucet-replacement", "pipe-replacement", "cast-iron-pipe-replacement"],
  },
  {
    slug: "commercial-plumbing",
    metaTitle: "Commercial plumber in Bucks County, PA",
    metaDescription:
      "Floor drain backed up behind the bar, or restroom fixtures to replace? We clear commercial floor drains and put in new flanges, toilets and sinks. Job photos.",
    eyebrow: "Businesses in Philadelphia & New Jersey",
    h1: "Commercial plumber for floor drains and restrooms",
    h2: {
      jobs: "Commercial plumbing jobs we've done, with photos",
      faq: "Commercial plumbing questions",
      where: "Commercial plumbing in Philadelphia and New Jersey",
      related: "Other drain and fixture work",
      request: "Send us a photo of the drain or fixture",
    },
    lede: "In a business, a backed-up floor drain or a rocking restroom toilet sits right where customers and staff see it. We clear floor drains with a drum machine, and replace restroom flanges, toilets, sinks and faucets.",
    heroProject: "T-039",
    signsTitle: "Floor drain backing up? Signs a commercial drain or restroom needs work",
    signs: [
      {
        icon: "water",
        title: "Water coming up at the floor drain",
        text: `Behind one bar the [floor was under gray water](${pj("T-039")}), and the drain body was full to the top.`,
      },
      {
        icon: "slowdrain",
        title: "Floor drain slow after mopping",
        text: "Paper, straws and grit swept toward a drain build up in its trap until a busy night backs it up.",
      },
      {
        icon: "smell",
        title: "Sewer smell near a floor drain",
        text: "A trap that rarely gets water dries out and lets sewer gas through. A bucket of water refills it.",
      },
      {
        icon: "rock",
        title: "A restroom toilet that rocks",
        text: `Usually a loose or broken flange. Each rock breaks the wax seal a bit more. See [toilet flange replacement](${sv("toilet-flange-replacement")}).`,
      },
      {
        icon: "wrench",
        title: "A sink loose on the wall",
        text: `A wall-hung sink needs solid backing, because people lean on it. In [this restroom](${pj("T-169")}) a new one hangs beside the old stack.`,
      },
      {
        icon: "drip",
        title: "A faucet that drips all day",
        text: "In a restroom used all day, a worn cartridge wastes water around the clock. A new faucet is often a short job.",
      },
    ],
    symptomCta: {
      title: "Floor drain backing up, or a restroom fixture failing?",
      text: "Text us a photo of the drain with the grate off, or of the toilet or sink and the floor around it. We'll tell you what it most likely is.",
    },
    scopeTitle: "What commercial drain cleaning and restroom work includes",
    scopeIntro: "The jobs on this page are of two kinds: drains backing up onto the floor, and restroom fixtures that need replacing.",
    scope: [
      {
        title: "Find where the water is backing up",
        text: "We look at which drains are backed up and which still run. One floor drain full points to its own line. Several at once point further down, toward the main.",
      },
      {
        title: "Floor drain cleaning with a drum machine",
        text: `The grate comes off and the cable goes down the drain body, even under standing water. Behind [one bar](${pj("T-039")}) we fed an electric drum machine straight down the open drain and ran it into the line.`,
      },
      {
        title: "Grate back in, water running off",
        text: `In [that bar](${pj("T-039")}) the water ran off the tile and down through the grate on its own. A strainer in the drain and sweeping paper up before mopping help keep it open.`,
      },
      {
        title: "Restroom toilet flange and toilet",
        text: `In [one restroom](${pj("T-169")}) a new PVC flange went into the tile floor, screwed down at 4 points, with brass closet bolts and the gap patched flush to the tile. Then a 2-piece elongated toilet went on, with an open-front seat.`,
      },
      {
        title: "Wall-hung sink and faucet",
        text: `A wall-hung sink has no legs or cabinet, so it hangs on whatever is behind the wall. In [the same restroom](${pj("T-169")}) we hung a ceramic sink with a black single-handle faucet and a black pop-up drain. See also [faucet replacement](${sv("faucet-replacement")}).`,
      },
      {
        title: "Lines that keep backing up",
        text: `When the same drain backs up again and again, the pipe itself may be the problem. More on [drain clog repair](${sv("drain-clog-repair")}) and [cast iron pipe replacement](${sv("cast-iron-pipe-replacement")}).`,
      },
    ],
    featured: ["T-039", "T-169"],
    reviews: [
      {
        name: "Z z.",
        date: "Jun 19, 2026",
        quote:
          "We discovered a water leak in our restroom that had been running continuously for several hours. The plumber was very professional, patient, and thorough. He carefully inspected multiple areas, including the roof, water lines, and water heater system, until he successfully identified the source of the problem. … He quickly diagnosed the problem, explained everything clearly, and helped us resolve it.",
      },
      {
        name: "Mr Z.",
        date: "Oct 1, 2026",
        quote:
          "He explained everything clearly, gave me a good understanding of what to expect, and came back the very next day to complete the job. … We expected the water to be shut off for a significant amount of time, but Roman was able to get everything completed with far less downtime than anticipated. That made a big difference.",
      },
      {
        name: "Brett K.",
        date: "Aug 20, 2025",
        quote:
          "I found a leak from my bathroom into my office below. He quickly diagnosed the problem, made a plan, and gave us an estimate! The next week once things dried out he took care of sealing the shower, spraying fungicide, and fixed the ceiling hole with no surprises.",
      },
    ],
    faq: [
      {
        q: "Why does the floor drain behind my bar keep backing up?",
        a: "Floor drains take whatever gets mopped toward them: paper, straws, fruit, grit and grease. It builds up in the trap and the line below until a busy night is enough to push water back onto the floor. A cable machine cuts through that buildup where a plunger can't.",
      },
      {
        q: "How can I keep a commercial floor drain from clogging?",
        a: "Keep a strainer or basket in the drain, sweep solids up before mopping, and don't pour grease down it. If the same drain backs up every few months, have the line cleaned before the next backup instead of after it.",
      },
      {
        q: "Why does my floor drain smell like sewer?",
        a: "A floor drain has a trap that holds water to block sewer gas. In a drain that rarely gets water, that water dries out and the smell comes up. Pour a bucket of water in it every week or two, or ask about a trap primer or a seal insert.",
      },
      {
        q: "Why do public restrooms need open-front toilet seats?",
        a: "Most plumbing codes call for open-front seats in public restrooms, and elongated bowls too. Many restrooms also have to meet accessibility rules for grab bars, floor space and fixture heights, so check those before you pick new fixtures.",
      },
      {
        q: "Can a restroom toilet flange be replaced without tearing up the tile?",
        a: "Usually, yes. The old flange comes out of the pipe and a new one goes into the same opening, screwed to the floor, with the gap around it patched flush to the tile. Tile only has to come up when the pipe under the floor needs work.",
      },
    ],
    related: ["drain-clog-repair", "toilet-flange-replacement", "faucet-replacement", "toilet-repair", "cast-iron-pipe-replacement"],
  },
];

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug);
