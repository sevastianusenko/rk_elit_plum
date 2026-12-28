// Single source for name, phone, place and profiles. Components never type these by hand.
// Empty fields are not confirmed by Roman yet (see plan/QUESTIONS-ROMAN.md) and are not rendered.

export const business = {
  name: "RK PrimePlumb LLC",
  // The one name on the site, Google, directories and texts (Seva, 2026-12-09). The logo artwork still reads
  // "Prime Plumb"; the legal name above is used only where the company itself is named (footer, privacy, terms).
  brand: "RK PrimePlumb",
  owner: "Roman Kondratiuk",
  ownerFirstName: "Roman",
  phone: {
    display: "(267) 746-4653",
    e164: "+12677464653",
  },
  email: "rkprimeplumb00@gmail.com",
  address: {
    // Street is not shown until Roman says it can be (question 2).
    street: "",
    city: "Southampton",
    region: "PA",
    postalCode: "18966",
    country: "US",
  },
  serviceArea: "Bucks County, Philadelphia & New Jersey",
  // Hours from Roman via Seva, 2026-12-09; days Monday to Saturday from Seva, 2026-12-18 (same as Google Business Profile).
  hours: {
    label: "Mon–Sat, 8 am to 6 pm",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "18:00",
  },
  // Pennsylvania home improvement contractor registration (HICPA, 73 P.S. 517.1). From the Attorney General's
  // confirmation, sent by Seva 2026-12-09. HICPA wants the number in ads, so it is in the footer on every page.
  // It is a registration, not a license: the word "licensed" is still not used anywhere.
  registration: {
    number: "PA242016",
    state: "Pennsylvania",
    issuer: "Pennsylvania Office of Attorney General",
    expires: "2028-12-08",
    // Public search where anyone can look the number up.
    lookupUrl: "https://hicsearch.attorneygeneral.gov",
  },
  thumbtack: {
    rating: 4.9,
    reviewCount: 177,
    hiredCount: 292,
    award: "Top Pro 2025",
    // Public profile; the rating and reviews on the site come from here. Also listed in sameAs.
    url: "https://www.thumbtack.com/pa/southampton/repiping-specialists/primeplumb/service/531261022339538953",
  },
  warranty: "1-year warranty on labor",
  // How fast we answer a text or a request. UNCONFIRMED with Roman: "1 hour" is Seva's word (2026-12-17, was "1 day").
  // Shown on the home hero, About and Contact.
  replyWithin: "1 hour",
  // Public profiles, listed in sameAs so Google ties them to the site (plan/LISTINGS.md).
  profiles: [
    // Google Business Profile, public Maps link by CID.
    "https://www.google.com/maps?cid=13811403804871964027",
    "https://www.facebook.com/profile.php?id=61566815982644",
    "https://www.yelp.com/biz/rk-primeplumb-philadelphia",
    "https://nextdoor.com/page/rk-primeplumb-churchville-pa/",
  ] as string[],
} as const;

export const telHref = `tel:${business.phone.e164}`;
export const smsHref = `sms:${business.phone.e164}`;
