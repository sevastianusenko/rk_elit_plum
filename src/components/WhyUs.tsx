import Image from "next/image";
import { ThumbtackLink } from "@/components/ThumbtackLink";
import { business } from "@/lib/business";
import { reviewSource } from "@/lib/reviews";
import { WhyIcon } from "./WhyIcons";

// Each reason comes from the client brief (plan/INTAKE.md) and is repeated in reviews.
// Kept short on purpose (Seva, 2026-12-08): a title and one sentence per card, site colors only.
// This section speaks for the company ("we"), not for Roman by name (Seva, 2026-12-08).
const reasons = [
  {
    icon: "owner",
    title: "No subcontractors",
    text: "We don't hand your job to someone else. The plumber you text is the one who does the work.",
  },
  {
    icon: "cause",
    title: "We fix the cause",
    text: "We trace a leak back to where it starts before we cut or replace anything.",
  },
  {
    icon: "explain",
    title: "You know before we start",
    text: "Send a photo and we'll tell you what we see. On site we explain what we found.",
  },
  {
    icon: "covered",
    title: "Clean work, 1-year warranty",
    text: "We clean up before we leave, and our labor is covered for a year.",
  },
];

/** photo: a tall job photo beside the cards (home page). Without it the four cards stand in one row. */
export function WhyUs({ title = `Why ${business.brand}`, photo }: { title?: string; photo?: { src: string; alt: string } }) {
  const t = business.thumbtack;
  return (
    <section className={photo ? "section why has-photo" : "section why"} aria-labelledby="why-title">
      <div className="wrap">
        {photo && (
          <div className="why-photo">
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1080px) 100vw, 400px" />
          </div>
        )}
        <div className="why-head">
          <h2 id="why-title">{title}</h2>
          <p className="why-score">
            <b>{t.rating}</b>
            <span className="stars" aria-hidden="true">
              ★★★★★
            </span>
            <span>
              {t.reviewCount} reviews on <ThumbtackLink>{reviewSource}</ThumbtackLink>
            </span>
          </p>
        </div>
        <ul className="why-cards">
          {reasons.map(({ icon, title, text }) => (
            <li key={title}>
              <WhyIcon name={icon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
