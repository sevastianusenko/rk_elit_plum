"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// A row of cards that scrolls sideways: swipe on a phone, arrows on a computer.
// The cards are rendered on the server and passed in as <li> children. Without JS the row still scrolls.

export function Carousel({
  title,
  titleId,
  sub,
  className,
  children,
}: {
  title: string;
  titleId: string;
  /** A line under the heading. */
  sub?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });
  // Where the last click is heading, so quick clicks add up while the row is still sliding.
  const target = useRef<number | null>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let settle: ReturnType<typeof setTimeout>;
    const update = () => {
      setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
      clearTimeout(settle);
      settle = setTimeout(() => (target.current = null), 160);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const watch = new ResizeObserver(update);
    watch.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      watch.disconnect();
      clearTimeout(settle);
    };
  }, []);

  // One card per click.
  const move = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const max = el.scrollWidth - el.clientWidth;
    const next = Math.max(0, Math.min(max, (target.current ?? el.scrollLeft) + dir * step));
    target.current = next;
    el.scrollTo({ left: next });
  };

  const allFit = edge.start && edge.end;

  return (
    <div className={className ? `car ${className}` : "car"}>
      <div className="car-head">
        <div>
          <h2 id={titleId}>{title}</h2>
          {sub && <p className="car-sub">{sub}</p>}
        </div>
        <div className="car-nav" hidden={allFit}>
          <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Next">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
      <ul className="car-track" ref={track} aria-labelledby={titleId}>
        {children}
      </ul>
    </div>
  );
}
