import type { CSSProperties } from "react";
import Link from "next/link";
import { MapFigure } from "@/components/MapFigure";
import data from "@/data/area-map.json";
import { areaHref } from "@/lib/areas";
import { business } from "@/lib/business";
import { cityCovers, cityPages, getCityPage } from "@/lib/cities";

// Service-area map drawn from src/data/area-map.json (scripts/build-area-map.mjs).
// White counties are the ones with finished jobs; each dot is a town center, never an address.
type Town = { town: string; state: string; region: string; jobs: number; x: number; y: number };

const townHref = (t: Town) => {
  const city = cityPages.find((c) => cityCovers(c, t.town, t.state));
  return areaHref(city ? city.slug : t.region);
};

/** focus: highlight one town page (its slug), or every town of one region; the rest of the dots fade back. */
export function AreaMap({ focus }: { focus?: { region?: string; city?: string } } = {}) {
  const towns = data.towns as Town[];
  const page = focus?.city ? getCityPage(focus.city) : undefined;
  const isOn = (t: Town) =>
    page ? cityCovers(page, t.town, t.state) : focus?.region ? t.region === focus.region : false;
  const { base } = data;
  // Dots come in one after another, nearest to the base first (MapFigure, globals.css).
  const far = (t: Town) => Math.hypot(t.x - base.x, t.y - base.y);
  const order = new Map([...towns].sort((a, b) => far(a) - far(b)).map((t, i) => [t, i]));
  return (
    <MapFigure className={focus ? "area-map focused" : "area-map"}>
      <svg
        viewBox={`0 0 ${data.width} ${data.height}`}
        role="img"
        aria-label={`Map of the ${business.brand} service area: ${business.serviceArea}, with a dot on each town where a job was done`}
      >
        <g className="map-land">
          {data.counties.map((c) => (
            <path key={c.d.slice(0, 40)} d={c.d} className={"served" in c && c.served ? "served" : undefined} />
          ))}
        </g>
        <path className="map-river" d={data.river} />
        <path className="map-flow" d={data.river} />

        <g className="map-towns">
          {towns.map((t) => (
            <Link
              key={`${t.town}-${t.state}`}
              href={townHref(t)}
              aria-label={`${t.town}, ${t.state}`}
              className={isOn(t) ? "on" : undefined}
              style={{ "--i": order.get(t) } as CSSProperties}
            >
              <circle cx={t.x} cy={t.y} r="5.5">
                {/* One string: React needs a single text child in <title>, or hydration fails. */}
                <title>{`${t.town}, ${t.state}`}</title>
              </circle>
            </Link>
          ))}
        </g>

        {/* Region names lie over the dots, so a busy town never covers a name. */}
        <g className="map-labels">
          {data.labels.map((l) => (
            <Link key={l.region} href={areaHref(l.region)}>
              <text x={l.x} y={l.y} textAnchor="middle">
                {l.lines.map((line, i) => (
                  <tspan key={line} x={l.x} dy={i === 0 ? 0 : "1.15em"}>
                    {line}
                  </tspan>
                ))}
              </text>
            </Link>
          ))}
        </g>

        <g className="map-base">
          <circle cx={base.x} cy={base.y} r="13" className="halo" />
          <circle cx={base.x} cy={base.y} r="6.5" />
          <text x={base.x + 16} y={base.y - 4}>
            Southampton
          </text>
          <text x={base.x + 16} y={base.y - 4} dy="1.1em" className="sub">
            our base
          </text>
        </g>
      </svg>
      <figcaption>
        <span className="key key-town">Towns where we&apos;ve worked</span>
        <span className="key key-base">Our base in {base.name}</span>
      </figcaption>
    </MapFigure>
  );
}
