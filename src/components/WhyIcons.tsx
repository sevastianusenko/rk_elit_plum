// Icons for the "Why RK PrimePlumb" reasons. Redrawn 2026-12-17 (Seva: "make the icons better") in the same
// style as the service icons (ServiceIcons.tsx): 48px grid, ink lines, white shapes, copper for tools and
// fittings, blue for water. They share the .si-* line classes in globals.css; .wi-* are the few extras.
// The clipPath id is fixed: the section appears once per page.
import type { ReactNode } from "react";

// A water drop with its tip at (x, y).
const drop = (x: number, y: number, s = 1) =>
  `M${x} ${y}c${1.6 * s} ${2.3 * s} ${2.5 * s} ${3.6 * s} ${2.5 * s} ${4.6 * s}a${2.5 * s} ${2.5 * s} 0 0 1 ${-5 * s} 0c0 ${-1 * s} ${0.9 * s} ${-2.3 * s} ${2.5 * s} ${-4.6 * s}z`;

const icons: Record<string, ReactNode> = {
  // The plumber himself: cap, shoulders and his own wrench.
  owner: (
    <>
      <path className="si-ln si-white" d="M6 43v-2.5A12.5 12.5 0 0 1 18.5 28h7A12.5 12.5 0 0 1 38 40.5V43" />
      <path className="si-ln" d="M3 43h42" />
      <circle className="si-ln si-white" cx="22" cy="16.5" r="7.5" />
      <path className="wi-cap" d="M14.3 14.5a7.7 7.7 0 0 1 15.4 0z" />
      <path className="si-acc-ln si-thick" d="M13 14.5h21" />
      <g transform="translate(38.5 25.5) rotate(-52) scale(.6)">
        <path
          className="wi-tool"
          vectorEffect="non-scaling-stroke"
          d="M7.07-2.5H2.5v5h4.57A7.5 7.5 0 0 1-6.87 3H-23a3 3 0 0 1 0-6H-6.87A7.5 7.5 0 0 1 7.07-2.5z"
        />
      </g>
    </>
  ),
  // A magnifier held over a pipe joint: the drop shows where the leak starts.
  cause: (
    <>
      <defs>
        <clipPath id="wi-lens">
          <circle cx="20" cy="20" r="12" />
        </clipPath>
      </defs>
      <circle className="wi-glass" cx="20" cy="20" r="12" />
      <g clipPath="url(#wi-lens)">
        <path className="si-ln" d="M4 13.5h32M4 21.5h32" />
        <rect className="si-fit" x="16.5" y="11" width="7" height="13" rx="1.5" />
        <path className="si-fit-ln" d="M18.8 11v13M21.2 11v13" />
        <path className="si-drop" d={drop(20, 24.8, 0.9)} />
      </g>
      <circle className="si-ln" cx="20" cy="20" r="12" />
      <path className="wi-handle" d="M29.5 29.5 41 41" />
      <path className="si-ln-thin" d="M12.5 14.5a9 9 0 0 1 3-3" />
    </>
  ),
  // A phone with the photo of the leak on it, and our answer coming back.
  explain: (
    <>
      <rect className="si-ln si-white" x="6" y="5" width="21" height="38" rx="3.5" />
      <path className="si-ln-thin" d="M14 39h5" />
      <rect className="wi-photo" x="10" y="10.5" width="13" height="11" rx="1.2" />
      <path className="si-drop" d={drop(16.5, 12.8, 0.9)} />
      <path className="si-ln-thin" d="M10 26h9M10 29.5h6" />
      <path
        className="si-ln si-white"
        d="M28 19h13a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-6.5L30 39.5V35h-2a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z"
      />
      <path className="si-acc-ln" d="m29.5 27.2 3.3 3.3 6.2-6.8" />
    </>
  ),
  // A shield with a check, and two sparkles for the clean-up.
  covered: (
    <>
      <path className="si-ln si-white" d="M22 4 36 9.2v11.3c0 9.8-5.8 17.7-14 21-8.2-3.3-14-11.2-14-21V9.2z" />
      <path className="wi-inner" d="M22 8.8 31.8 12.4v8.3c0 7.3-4 13.3-9.8 16.2-5.8-2.9-9.8-8.9-9.8-16.2v-8.3z" />
      <path className="si-acc-ln si-thick" d="m15.5 22 4.8 4.8 8.7-9.6" />
      <path
        className="wi-spark"
        d="M41 27.5c.7 3.2 1.8 4.3 5 5-3.2.7-4.3 1.8-5 5-.7-3.2-1.8-4.3-5-5 3.2-.7 4.3-1.8 5-5z"
      />
      <path className="wi-spark" d="M43.5 39.5c.3 1.5.8 2 2.3 2.3-1.5.3-2 .8-2.3 2.3-.3-1.5-.8-2-2.3-2.3 1.5-.3 2-.8 2.3-2.3z" />
    </>
  ),
};

export type WhyIconName = keyof typeof icons;

export function WhyIcon({ name }: { name: string }) {
  return (
    <span className="why-icon" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </svg>
    </span>
  );
}
