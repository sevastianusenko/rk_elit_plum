import Link from "next/link";
import { Carousel } from "@/components/Carousel";
import { ReviewText } from "@/components/ReviewText";
import { ThumbtackLink } from "@/components/ThumbtackLink";
import { hasDate, reviewRow, reviewSource, type ReviewPick } from "@/lib/reviews";

// The reviews section on the home, About and service pages: a row of cards that scrolls sideways.
// `picks` are the page's own reviews and come first; the rest is filled in by reviewRow().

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
  return (
    <section className="section" aria-labelledby="reviews-title">
      <div className="wrap">
        <Carousel
          className="rev-car"
          title={title}
          titleId="reviews-title"
          sub={
            <>
              Copied word for word from our <ThumbtackLink>Thumbtack profile</ThumbtackLink>.
            </>
          }
        >
          {rows.map(({ review: r, quote }) => (
            <li key={r.id}>
              <figure className="review">
                <blockquote>
                  <ReviewText parts={(quote ?? r.text).split(/\n+/)} />
                </blockquote>
                <figcaption>
                  <b>{r.name}</b>
                  <span>{r.service}</span>
                  <span>
                    {hasDate(r) && <>{r.date} · </>}
                    {reviewSource}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </Carousel>
        <p className="more-links">
          <Link href="/reviews">Read all the reviews</Link>
        </p>
      </div>
    </section>
  );
}
