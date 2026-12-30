// One straight copper pipe across the whole width, with couplings and the same slow flow of water as the pipes in
// the hero (HeroLines). It closes the page: it lies on the top edge of the footer.
export function PipeLine() {
  return (
    <svg className="bg-lines pipe-line" width="100%" height="34" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="pipe-line-fittings" width="420" height="34" patternUnits="userSpaceOnUse" x="150">
          <g className="fitting">
            <rect x="196" y="3" width="28" height="28" rx="3" />
            <path d="M 203 3 V 31 M 217 3 V 31" />
          </g>
        </pattern>
      </defs>
      <line className="pl-wall" x1="0" x2="100%" y1="17" y2="17" />
      <line className="pipe" x1="0" x2="100%" y1="17" y2="17" />
      <line className="flow" x1="0" x2="100%" y1="17" y2="17" />
      <rect width="100%" height="34" fill="url(#pipe-line-fittings)" />
    </svg>
  );
}
