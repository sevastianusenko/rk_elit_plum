// Icons for the service groups ("What we fix" on the home page, the service list on area pages).
// Each one shows the breakdown itself, and one small part of it moves: the burst pipe sprays, the drain
// bubbles, the toilet rocks, the faucet drips, the wrench turns, the relief valve drips, the snowflake
// spins, water runs through the new pipes.
// 48px grid. Lines in ink, copper for fittings and handles, water in blue: only the site's own colors.
// Animations are in globals.css (.si-*); they stop for prefers-reduced-motion.
// The clipPath id is fixed: each icon appears once per page.
import type { CSSProperties, ReactNode } from "react";

const origin = (x: number, y: number): CSSProperties => ({ transformOrigin: `${x}px ${y}px` });

// A water drop with its tip at (x, y).
const drop = (x: number, y: number, s = 1) =>
  `M${x} ${y}c${1.6 * s} ${2.3 * s} ${2.5 * s} ${3.6 * s} ${2.5 * s} ${4.6 * s}a${2.5 * s} ${2.5 * s} 0 0 1 ${-5 * s} 0c0 ${-1 * s} ${0.9 * s} ${-2.3 * s} ${2.5 * s} ${-4.6 * s}z`;

const icons = {
  // A pipe split along the top: water sprays out of the crack and drips below.
  leak: (
    <>
      <ellipse className="si-puddle" cx="25" cy="44" rx="7" ry="1.6" style={origin(25, 44)} />
      <path className="si-ln" d="M3 19H22.5l2-2.6 2 3.4 2-2.4 1.5 1.6H45" />
      <path className="si-ln" d="M3 29H45" />
      <rect className="si-fit" x="7" y="16" width="6" height="16" rx="1.5" />
      <rect className="si-fit" x="36" y="16" width="6" height="16" rx="1.5" />
      <path className="si-fit-ln" d="M9 16v16M40 16v16" />
      <g className="si-spray">
        <path d="M24.8 15 20 7.5" />
        <path d="M26.6 14.2V4.5" />
        <path d="M28.4 15l4.8-7.5" />
      </g>
      <path className="si-drop si-fall" d={drop(25, 30.5, 0.9)} style={origin(25, 31)} />
    </>
  ),
  // A sink that won't drain: standing water, a clog in the trap, bubbles coming up.
  drain: (
    <>
      <defs>
        <clipPath id="si-basin">
          <path d="M9 13v6a10 10 0 0 0 10 10h10a10 10 0 0 0 10-10v-6z" />
        </clipPath>
      </defs>
      <g clipPath="url(#si-basin)">
        <g className="si-wave">
          <path className="si-water" d="M-4 20q3.25-1.6 6.5 0t6.5 0 6.5 0 6.5 0 6.5 0 6.5 0 6.5 0 6.5 0V31H-4z" />
          <path className="si-surface" d="M-4 20q3.25-1.6 6.5 0t6.5 0 6.5 0 6.5 0 6.5 0 6.5 0 6.5 0 6.5 0" />
        </g>
      </g>
      <circle className="si-bubble" cx="24.5" cy="24.5" r="1.4" />
      <circle className="si-bubble si-b2" cx="21.5" cy="25.5" r="1" />
      <path className="si-ln" d="M5 13H43" />
      <path className="si-ln" d="M9 13v6a10 10 0 0 0 10 10h10a10 10 0 0 0 10-10v-6" />
      <path className="si-pipe" d="M24 29.5V35a4.5 4.5 0 0 0 9 0v-2h10" />
      <path className="si-acc-ln" d="M21.5 29h5" />
      <path className="si-clog" d="M26 38.4c.9-1.3 3.7-1.6 4.9-.5 1 .9.5 2.5-.8 2.9-1.3.4-3.4.3-4.1-.6-.4-.5-.3-1.2 0-1.8z" />
    </>
  ),
  // A toilet that rocks on its base and leaks onto the floor.
  toilet: (
    <>
      <ellipse className="si-puddle si-late" cx="12" cy="42.2" rx="6" ry="1.4" style={origin(12, 42.2)} />
      <g className="si-rock" style={origin(36, 41)}>
        <rect className="si-ln si-white" x="26" y="7.5" width="13" height="14.5" rx="2" />
        <rect className="si-ln si-white" x="24.5" y="4.5" width="16" height="3.2" rx="1.2" />
        <path className="si-acc-ln" d="M26 11.5h-3.5" />
        <path
          className="si-ln si-white"
          d="M7.5 23C7.5 29.5 12 33.5 18.5 34c-.4 2.8-1.6 5-3.5 7H33c-1.5-2.8-2.3-5.7-2-8.6 2.6-2.3 4-5.6 4-9.4"
        />
        <path className="si-ln si-seat" d="M6 23H36" />
        <path className="si-acc-ln" d="M21 41a1.6 1.6 0 0 1 3.2 0" />
      </g>
      <path className="si-ln" d="M3 41.5H45" />
      <path className="si-drop si-seep" d={drop(15.5, 37.5, 0.7)} style={origin(15.5, 38)} />
    </>
  ),
  // A faucet that drips into the sink.
  faucet: (
    <>
      <ellipse className="si-ripple" cx="28" cy="36.6" rx="4" ry="1" style={origin(28, 36.6)} />
      <path className="si-ln" d="M3 26H45" />
      <path className="si-ln" d="M8 26v3a9 9 0 0 0 9 9h14a9 9 0 0 0 9-9v-3" />
      <rect className="si-ln si-white" x="10" y="22.4" width="10" height="3.6" rx="1" />
      <path className="si-ln si-thick" d="M15 22.4V12.5a6.5 6.5 0 0 1 13 0v4" />
      <path className="si-ln si-thick" d="M26.4 17.2h3.2" />
      <path className="si-acc-ln si-thick" d="M15 17l-5.5-3.2" />
      <circle className="si-acc-dot" cx="9.2" cy="13.6" r="1.4" />
      <path className="si-drop si-drip" d={drop(28, 19, 0.8)} style={origin(28, 19)} />
    </>
  ),
  // An old pipe with rust on it and a wrench working the joint.
  pipe: (
    <>
      <path className="si-ln" d="M3 30H45M3 38H45" />
      <path className="si-rust" d="M6.5 32.4c1.2-.7 3-.5 3.6.4.5.8-.2 1.8-1.4 2-1.3.2-2.6-.2-2.8-1-.1-.5.1-1 .6-1.4z" />
      <path className="si-rust" d="M14.2 34.6c.9-.4 2.1-.2 2.4.5.3.6-.3 1.2-1.1 1.3-.9.1-1.7-.2-1.8-.8 0-.4.1-.7.5-1z" />
      <path className="si-rust" d="M19.5 31.7c.7-.3 1.6-.1 1.8.4.2.5-.2 1-.9 1-.7.1-1.3-.2-1.3-.7 0-.3.1-.5.4-.7z" />
      <rect className="si-fit" x="26" y="27" width="8" height="14" rx="1.5" />
      <path className="si-fit-ln" d="M28.7 27v14M31.3 27v14" />
      <g className="si-turn" style={origin(30, 26.5)}>
        <g transform="translate(26.6 23) rotate(45)">
          <path
            className="si-ln si-white"
            d="M7.07-2.5H2.5v5h4.57A7.5 7.5 0 0 1-6.87 3H-23a3 3 0 0 1 0-6H-6.87A7.5 7.5 0 0 1 7.07-2.5z"
          />
          <circle className="si-ln-thin" cx="-21.5" cy="0" r="1.2" />
        </g>
      </g>
    </>
  ),
  // An electric water heater: the dial creeps up, the relief valve hisses and drips.
  heater: (
    <>
      <ellipse className="si-puddle si-hpool" cx="37" cy="43.6" rx="4.5" ry="1.1" style={origin(37, 43.6)} />
      <path className="si-ln" d="M17 9V3.5" />
      <path className="si-acc-ln" d="M27 9V3.5" />
      <rect className="si-ln si-white" x="11" y="9" width="22" height="31" rx="4" />
      <path className="si-ln-thin" d="M11 15h22M11 34h22" />
      <path className="si-ln" d="M15 40v3M29 40v3M4 43.4h40" />
      <circle className="si-ln-thin" cx="22" cy="24.5" r="4.8" />
      <path className="si-needle" d="M22 24.5v-3.4" style={origin(22, 24.5)} />
      <circle className="si-hub" cx="22" cy="24.5" r=".9" />
      <path className="si-acc-ln" d="M33 13h4.5v23" />
      <path className="si-acc-ln" d="M36 13V9.5" />
      <g className="si-steam">
        <path d="M39 8.5c-1.6-1.5 1.6-2.6 0-4.6" />
        <path className="si-s2" d="M42.5 9.5c-1.6-1.5 1.6-2.6 0-4.6" />
      </g>
      <path className="si-drop si-drip-short" d={drop(37.5, 36.2, 0.6)} style={origin(37.5, 36.2)} />
    </>
  ),
  // An outside faucet frozen over: an icicle on the spout and a snowflake.
  outdoor: (
    <>
      <path className="si-ln-thin" d="M3 11h8M3 20h8M3 29h8M3 38h8" />
      <path className="si-ln" d="M11 4v40" />
      <path className="si-ln" d="M11 18h13a6 6 0 0 1 6 6v6.5M11 25h10a2 2 0 0 1 2 2v3.5" />
      <path className="si-ln si-thick" d="M21.5 30.8h10" />
      <path className="si-ln" d="M17 18v-5" />
      <path className="si-acc-ln si-thick" d="M12.5 12.6h9" />
      <path className="si-ice" d="M23.8 31.4 26.5 41.5l2.7-10.1z" style={origin(26.5, 31.4)} />
      <g className="si-flake" style={origin(38.5, 12.5)}>
        <path d="M38.5 7v11M33.74 9.75l9.52 5.5M33.74 15.25l9.52-5.5" />
        <path d="M37 8l1.5 1.5L40 8M37 17l1.5-1.5L40 17" />
      </g>
    </>
  ),
  // An open wall during a bathroom remodel: a new shower valve on fresh supply lines, water running to the head.
  build: (
    <>
      <rect className="si-ln" x="4" y="5" width="40" height="38" rx="1" />
      <path className="si-ln-thin" d="M11 5v38" />
      <path className="si-tube" d="M21 43V31" />
      <path className="si-tube si-tube-hot" d="M27 43V31" />
      <path className="si-tube" d="M24 23V11h6" />
      <path className="si-tube-in" d="M21 43V31M27 43V31M24 23V11h6" />
      <path className="si-flow" d="M21 43V31" />
      <path className="si-flow si-f2" d="M27 43V31" />
      <path className="si-flow si-f3" d="M24 23V11h6" />
      <rect className="si-fit" x="19" y="23" width="10" height="8" rx="2" />
      <circle className="si-acc-dot" cx="24" cy="27" r="1.6" />
      <path className="si-ln si-thick" d="M29.6 9l3.8 4.6" />
      <g className="si-shower">
        <path d="M31.4 16.2 29.4 22" />
        <path d="M33.6 16.8 33.8 23" />
        <path d="M35.6 15.6 38.6 21" />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ServiceIconName = keyof typeof icons;

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  return (
    <span className="si" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </svg>
    </span>
  );
}
