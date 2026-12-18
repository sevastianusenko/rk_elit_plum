// The small "Verified" mark on a review card (Seva, 2026-12-17). It means what Thumbtack itself marks on the review:
// the customer hired us through Thumbtack. That is true for every review we have (assets/thumbtack/reviews.json).
// Kept small and quiet on purpose.

export function Verified() {
  return (
    <span className="verified" title="This customer hired us through Thumbtack">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="6.8" />
        <path d="M4.9 8.3l2.1 2.1 4.1-4.5" />
      </svg>
      Verified
    </span>
  );
}
