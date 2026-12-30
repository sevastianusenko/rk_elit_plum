import type { ReactNode } from "react";

// Line icons on a 24px grid, stroke follows currentColor (same drawing rules as WhyIcons).
// Used by the contact page, the fact strip and the request form on the home page, and the footer.
const icons = {
  text: (
    <>
      <path d="M6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-8A2.5 2.5 0 0 1 6.5 3z" />
      <path d="M8 12l2.5-3 2 2 1.5-1.5L16 12" />
    </>
  ),
  call: (
    <path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 5.2 5.2l1.4-2.1 4.2 1.6V17a2 2 0 0 1-2 2A15.5 15.5 0 0 1 3 5.5a2 2 0 0 1 2-2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  badge: (
    <>
      <path d="M12 3l7 3v5c0 4.4-3 8.2-7 10-4-1.8-7-5.6-7-10V6l7-3z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </>
  ),
  star: <path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />,
  award: (
    <>
      <circle cx="12" cy="9" r="5.8" />
      <path d="m8.6 13.8-1.4 7 4.8-2.7 4.8 2.7-1.4-7" />
      <path d="m9.7 9.1 1.6 1.6 3-3.2" />
    </>
  ),
  wrench: (
    <path d="M14.6 6.6a4.3 4.3 0 0 1 5-1l-2.7 2.7.4 2.4 2.4.4 1.6-1.6a4.4 4.4 0 0 1-6 4.4L8.2 21a2.4 2.4 0 0 1-3.4-3.4l7.1-7.1a4.4 4.4 0 0 1 2.7-3.9z" />
  ),
  camera: (
    <>
      <path d="M4.5 7.5h3L9 5h6l1.5 2.5h3A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V9a1.5 1.5 0 0 1 1.5-1.5z" />
      <circle cx="12" cy="13" r="3.6" />
    </>
  ),
  house: (
    <>
      <path d="M3.5 11.5 12 4l8.5 7.5" />
      <path d="M6 9.8V20h12V9.8" />
      <path d="M10 20v-5.5h4V20" />
    </>
  ),
  drop: (
    <>
      <path d="M12 3.5c3.6 4.3 5.8 7.3 5.8 10.4a5.8 5.8 0 0 1-11.6 0c0-3.1 2.2-6.1 5.8-10.4z" />
      <path d="M9.3 14.2a2.8 2.8 0 0 0 2.4 2.6" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type LineIconName = keyof typeof icons;

export function LineIcon({ name }: { name: LineIconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}
