// Decorative background: copper pipe runs drawn as an outline (two walls), with couplings, a ball valve
// and a slow dotted "flow" of water inside.
// Each run is its own small SVG pinned to an edge of the section, so it never crosses the text column.
// Hidden from screen readers; the flow stops for prefers-reduced-motion and the runs hide on narrow screens (globals.css).

type Run = { className: string; width: number; height: number; d: string; fittings: [number, number, number][]; valve?: [number, number] };

const runs: Record<"hero" | "head", Run[]> = {
  hero: [
    { className: "bl-left", width: 120, height: 420, d: "M -4 30 H 62 a 24 24 0 0 1 24 24 V 366 a 24 24 0 0 1 -24 24 H -4", fittings: [[36, 30, 90], [86, 210, 0], [36, 390, 90]] },
    {
      className: "bl-right",
      width: 130,
      height: 640,
      d: "M 134 24 H 70 a 24 24 0 0 0 -24 24 V 580 a 24 24 0 0 0 24 24 H 134",
      fittings: [[100, 24, 90], [46, 220, 0], [100, 604, 90]],
      valve: [46, 400],
    },
  ],
  head: [
    { className: "bl-head", width: 300, height: 220, d: "M 304 30 H 150 a 24 24 0 0 0 -24 24 V 150 a 24 24 0 0 1 -24 24 H 20", fittings: [[220, 30, 90], [60, 174, 90]] },
  ],
};

export function HeroLines({ variant = "hero" }: { variant?: "hero" | "head" }) {
  return (
    <>
      {runs[variant].map((r) => {
        const mask = `pipe-${r.className}`;
        return (
          <svg key={r.className} className={`bg-lines ${r.className}`} width={r.width} height={r.height} viewBox={`0 0 ${r.width} ${r.height}`} aria-hidden="true" focusable="false">
            {/* The pipe is drawn as two walls: a wide stroke with a narrower one cut out of it. */}
            <defs>
              <mask id={mask} maskUnits="userSpaceOnUse" x={-20} y={-20} width={r.width + 40} height={r.height + 40}>
                <path d={r.d} fill="none" stroke="#fff" strokeWidth="14" />
                <path d={r.d} fill="none" stroke="#000" strokeWidth="11" />
              </mask>
            </defs>
            <path className="pipe" d={r.d} />
            <rect className="wall" mask={`url(#${mask})`} x={-20} y={-20} width={r.width + 40} height={r.height + 40} />
            <path className="flow" d={r.d} />
            {r.fittings.map(([x, y, rot]) => (
              <g key={`${x}-${y}`} className="fitting" transform={`translate(${x} ${y}) rotate(${rot})`}>
                <rect x="-10" y="-14" width="20" height="28" rx="3" />
                <path d="M -10 -8 H 10 M -10 8 H 10" />
              </g>
            ))}
            {r.valve && (
              <g className="valve" transform={`translate(${r.valve[0]} ${r.valve[1]})`}>
                <path className="stem" d="M 12 0 H 23 V -12" />
                <rect className="grip" x="18" y="-50" width="10" height="40" rx="5" />
                <rect className="body" x="-12" y="-17" width="24" height="34" rx="4" />
                <circle r="5.5" />
              </g>
            )}
          </svg>
        );
      })}
    </>
  );
}
