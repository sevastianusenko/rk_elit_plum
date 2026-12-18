// Line icons drawn for the "Why RK PrimePlumb" reasons. 24px grid, stroke follows currentColor;
// the one copper detail per icon uses the "acc" class.
import type { ReactNode } from "react";

const icons: Record<string, ReactNode> = {
  // The owner himself, wrench in hand
  owner: (
    <>
      <circle cx="9" cy="7" r="3.5" />
      <path d="M2.5 20.5c0-3.9 2.9-7 6.5-7 1.5 0 2.9.5 4 1.4" />
      <g className="acc" transform="translate(11.2 10.4) scale(.56)">
        <path
          vectorEffect="non-scaling-stroke"
          d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
        />
      </g>
    </>
  ),
  // A magnifier over the drop: finding where the leak starts
  cause: (
    <>
      <circle cx="10" cy="10" r="6.5" />
      <path d="M14.8 14.8 21 21" />
      <path className="acc" d="M10 6.6c1.5 1.8 2.3 3 2.3 4.1a2.3 2.3 0 0 1-4.6 0c0-1.1.8-2.3 2.3-4.1z" />
    </>
  ),
  // A text with a photo in it
  explain: (
    <>
      <path d="M6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-8A2.5 2.5 0 0 1 6.5 3z" />
      <rect x="8" y="6.3" width="8" height="6.2" rx="1" />
      <path className="acc" d="m8.4 11.8 2.4-2.4 1.7 1.7 1-1 2.1 2" />
    </>
  ),
  // A shield with a check
  covered: (
    <>
      <path d="M11 3 17.5 5.4v5.4c0 4.4-2.8 7.9-6.5 9.2-3.7-1.3-6.5-4.8-6.5-9.2V5.4z" />
      <path className="acc" d="m8 11.6 2.1 2.1 4-4.2" />
    </>
  ),
};

export type WhyIconName = keyof typeof icons;

export function WhyIcon({ name }: { name: string }) {
  return (
    <span className="why-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </svg>
    </span>
  );
}
