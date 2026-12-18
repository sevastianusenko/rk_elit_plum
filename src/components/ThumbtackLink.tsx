import type { ReactNode } from "react";
import { business } from "@/lib/business";

// Our Thumbtack profile, where the rating and the reviews on this site come from. Opens in a new tab so the
// visitor keeps this site; plain text if the profile URL is ever empty.
export function ThumbtackLink({ children = "Thumbtack" }: { children?: ReactNode }) {
  const url = business.thumbtack.url;
  if (!url) return <>{children}</>;
  return (
    <a className="tt-link" href={url} target="_blank" rel="noopener">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
