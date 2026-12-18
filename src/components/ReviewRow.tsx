import Link from "next/link";
import { ReviewText } from "@/components/ReviewText";
import { ThumbtackLink } from "@/components/ThumbtackLink";
import { Verified } from "@/components/Verified";
import { business } from "@/lib/business";
import { hasDate, initials, reviewRow, reviewSource, type ReviewPick } from "@/lib/reviews";

// The reviews section on the home, About and service pages: the overall score, then six review cards.
// `picks` are the page's own reviews and come first; the rest is filled in by reviewRow().
// The cards look like the review cards people know from Google (Seva, 2026-12-17): round initials, name, date,
// where the review is from. No stars on a card: the score of each review was not collected, only the overall one.
// "Hired on Thumbtack" is true for every review we have (assets/thumbtack/reviews.json); the Verified mark says the same.

export function ReviewRow({
  picks,
  service,
  title = "What customers say",
}: {
  picks: ReviewPick[];
  service?: string;
  title?: string;
}) {
  const rows = reviewRow(picks, service);
  const tt = business.thumbtack;
  return (
    <section className="section rev-sec" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="rev-head">
          <div>
            <p className="eyebrow">Customer reviews</p>
            <h2 id="reviews-title">{title}</h2>
            <p className="car-sub">
              Copied word for word from our <ThumbtackLink>Thumbtack profile</ThumbtackLink>.
            </p>
          </div>
          <div className="rev-score">
            <b>{tt.rating}</b>
            <div>
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>
              <span>
                <span className="sr-only">out of 5, </span>from {tt.reviewCount} reviews on {reviewSource}
              </span>
            </div>
          </div>
        </div>
        <ul className="rev-grid">
          {rows.map(({ review: r, quote }, i) => (
            <li key={r.id}>
              <figure className="review g-card">
                <figcaption>
                  <span className={`rev-avatar av-${i % 4}`} aria-hidden="true">
                    {initials(r.name)}
                  </span>
                  <span className="g-who">
                    <b>{r.name}</b>
                    <span>
                      {hasDate(r) ? r.date : r.service}
                      <Verified />
                    </span>
                  </span>
                  <span className="g-src">{reviewSource}</span>
                </figcaption>
                <blockquote>
                  <ReviewText parts={(quote ?? r.text).split(/\n+/)} />
                </blockquote>
                <p className="g-foot">
                  <span className="g-hired">Hired on {reviewSource}</span>
                  {hasDate(r) && <span>{r.service}</span>}
                </p>
              </figure>
            </li>
          ))}
        </ul>
        <p className="rev-readall">
          <Link className="btn btn-ghost" href="/reviews">
            Read all the reviews
          </Link>
        </p>
      </div>
    </section>
  );
}
