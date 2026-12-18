// Line icons for the "signs" list on service pages. Same drawing rules as WhyIcons: 24px grid,
// stroke follows currentColor, one copper detail per icon ("acc" class).
import type { ReactNode } from "react";

const icons = {
  // A drop over a puddle on the floor
  water: (
    <>
      <path className="acc" d="M12 3.5c2.1 2.6 3.3 4.4 3.3 6a3.3 3.3 0 0 1-6.6 0c0-1.6 1.2-3.4 3.3-6z" />
      <path d="M3.5 18.5c0-1.4 3.8-2.5 8.5-2.5s8.5 1.1 8.5 2.5S16.7 21 12 21s-8.5-1.1-8.5-2.5z" />
    </>
  ),
  // A fixture tilting on the floor
  rock: (
    <>
      <path d="M3 20.5h18" />
      <rect x="7.5" y="8" width="9" height="10" rx="2" transform="rotate(-9 12 18)" />
      <path className="acc" d="M4.2 12.5a8.5 8.5 0 0 1 2.3-5.3M19.8 12.5a8.5 8.5 0 0 0-2.3-5.3" />
    </>
  ),
  // Smell rising from the floor
  smell: (
    <>
      <path d="M5 20.5h14" />
      <path d="M7.5 17c-1.8-2 1.8-3.5 0-5.5s1.8-3.5 0-5.5" />
      <path className="acc" d="M12 17c-1.8-2 1.8-3.5 0-5.5s1.8-3.5 0-5.5" />
      <path d="M16.5 17c-1.8-2 1.8-3.5 0-5.5s1.8-3.5 0-5.5" />
    </>
  ),
  // A stain on the ceiling with a drop under it
  stain: (
    <>
      <path d="M3 4.5h18" />
      <path d="M6.5 4.5c0 3.3 2.4 5.5 5.5 5.5s5.5-2.2 5.5-5.5" />
      <path className="acc" d="M12 14c1.4 1.7 2.1 2.8 2.1 3.8a2.1 2.1 0 0 1-4.2 0c0-1 .7-2.1 2.1-3.8z" />
    </>
  ),
  // A nut that keeps turning
  bolt: (
    <>
      <path d="M12 6.5l4.8 2.75v5.5L12 17.5l-4.8-2.75v-5.5z" />
      <circle cx="12" cy="12" r="1.9" />
      <path className="acc" d="M20.5 10.5A8.8 8.8 0 0 0 14.5 3.6M3.5 13.5a8.8 8.8 0 0 0 6 6.9" />
      <path className="acc" d="M14.3 6.2l.2-2.6 2.6.3M9.7 17.8l-.2 2.6-2.6-.3" />
    </>
  ),
  // A wrench: the fixture is out and work is under way
  wrench: (
    <>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      <circle className="acc" cx="5" cy="19" r="0.9" />
    </>
  ),
  // A faucet spout with a drop falling from it
  drip: (
    <>
      <path d="M3 7.5h9.5A4.5 4.5 0 0 1 17 12v1.5h-3V12a1.5 1.5 0 0 0-1.5-1.5H3" />
      <path d="M8 7.5v-3M5.5 4.5h5" />
      <path className="acc" d="M15.5 16.5c1.1 1.3 1.7 2.2 1.7 2.9a1.7 1.7 0 0 1-3.4 0c0-.7.6-1.6 1.7-2.9z" />
    </>
  ),
  // A valve on a pipe, wheel handle on top
  valve: (
    <>
      <path d="M2 14.5h5M2 18.5h5M17 14.5h5M17 18.5h5" />
      <rect x="7" y="13" width="10" height="7" rx="1.5" />
      <path d="M12 13V9.5" />
      <circle className="acc" cx="12" cy="6.5" r="3" />
    </>
  ),
  // A pipe and its joint, with spots of corrosion
  rust: (
    <>
      <path d="M2 9h20M2 15h20" />
      <path d="M8 7v10M16 7v10" />
      <circle className="acc" cx="11" cy="11.3" r="1.1" />
      <circle className="acc" cx="13.4" cy="12.9" r=".8" />
      <circle className="acc" cx="10.6" cy="13.9" r=".5" />
    </>
  ),
  // A pressure gauge with the needle low
  pressure: (
    <>
      <circle cx="12" cy="12.5" r="8.5" />
      <path d="M12 6v1.3M6.2 9.2l1.1.7M17.8 9.2l-1.1.7M5.5 13.8h1.3M17.2 13.8h1.3" />
      <path className="acc" d="M12 12.5 8.2 16" />
      <circle cx="12" cy="12.5" r=".8" />
    </>
  ),
  // A snowflake
  freeze: (
    <>
      <path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5" />
      <path className="acc" d="M9.5 3.8 12 6l2.5-2.2M9.5 20.2 12 18l2.5 2.2" />
    </>
  ),
  // A pipe with a crack along it
  crack: (
    <>
      <path d="M2 8h20M2 16h20" />
      <path className="acc" d="m9 8 2.3 3-2 2.2L11.6 16" />
    </>
  ),
  // A pipe elbow that bangs
  noise: (
    <>
      <path d="M2 9.5h9a4 4 0 0 1 4 4V22M2 13.5h8a1 1 0 0 1 1 1V22" />
      <path className="acc" d="M17.5 3.5 16 6.2M21 7l-2.8 1M14 2.5v2.8" />
    </>
  ),
  // A hose hanging from its coupling, a drop where it split
  hose: (
    <>
      <path d="M3.5 2.5h4V6h-4z" />
      <path d="M5.5 6c0 5.5 13 3.5 13 9.5V22" />
      <path className="acc" d="M10.5 12.8c1 1.2 1.5 2 1.5 2.6a1.5 1.5 0 0 1-3 0c0-.6.5-1.4 1.5-2.6z" />
    </>
  ),
  // A sink cabinet with water on its floor
  cabinet: (
    <>
      <rect x="3" y="3.5" width="18" height="17" rx="1" />
      <path d="M12 3.5v17M9.5 9v2.5M14.5 9v2.5" />
      <path className="acc" d="M4.5 17.3c1.2-.8 2.3-.8 3.5 0s2.3.8 3.5 0 2.3-.8 3.5 0 2.3.8 3.5 0" />
    </>
  ),
  // A clock: the part is old
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path className="acc" d="M12 7.5V12l3 2" />
    </>
  ),
  // Water standing over a drain grate
  slowdrain: (
    <>
      <circle cx="12" cy="15.5" r="5" />
      <path d="M9.8 14.2h4.4M9.8 16.8h4.4" />
      <path className="acc" d="M3 6.5c1.3-.9 2.7-.9 4 0s2.7.9 4 0 2.7-.9 4 0 2.7.9 4 0" />
    </>
  ),
  // A thermometer
  temp: (
    <>
      <path d="M10 4.5a2 2 0 0 1 4 0v9.3a4 4 0 1 1-4 0z" />
      <path className="acc" d="M12 9v7.5" />
    </>
  ),
  // A water meter on its line
  meter: (
    <>
      <path d="M2 18h5M17 18h5" />
      <circle cx="12" cy="11" r="6.5" />
      <path d="M7.3 15.5 7 18M16.7 15.5l.3 2.5" />
      <path d="M9.5 13.2h5" />
      <path className="acc" d="M12 10.5l2.4-2.4" />
      <circle cx="12" cy="10.5" r=".6" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type SignIconName = keyof typeof icons;

export function SignIcon({ name }: { name: SignIconName }) {
  return (
    <span className="sign-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </svg>
    </span>
  );
}
