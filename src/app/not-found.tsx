import type { Metadata } from "next";
import Link from "next/link";
import { business, smsHref } from "@/lib/business";
import { serviceGroups, serviceHref } from "@/lib/services";

// The 404 page (Seva, 2026-12-18: "make a nice 404"). Next.js adds noindex to it by itself.
// The drawing: "404" where the zero is a pressure gauge sitting on a pipe run that ends in mid-air and drips.

// robots: the layout says "index, follow" once the site is live; a missing page must not repeat that.
export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: false } };

const places = [
  { href: "/services", title: "Services", text: "Leaks, clogs, toilets, faucets and pipe repairs" },
  { href: "/projects", title: "Projects", text: "Jobs we've done, with photos" },
  { href: "/reviews", title: "Reviews", text: "What customers wrote on Thumbtack" },
  { href: "/service-areas", title: "Service areas", text: "Bucks County, Philadelphia and New Jersey" },
  { href: "/about", title: "About", text: "Who does the work" },
  { href: "/contact", title: "Contact", text: "Text a photo, call, or send the form" },
];

// Gauge scale: nine ticks over 270 degrees, from zero at the lower left round to the lower right.
const ticks = Array.from({ length: 9 }, (_, i) => 135 + i * 33.75);
const PIPE = "M -12 286 H 420 a 24 24 0 0 1 24 24 V 330";

function Art() {
  return (
    <svg className="nf-art" viewBox="0 0 520 400" role="img" aria-label="404">
      <text className="nf-num" x="100" y="216" textAnchor="middle">4</text>
      <text className="nf-num" x="420" y="216" textAnchor="middle">4</text>

      {/* pipe run: copper wall, white bore, dotted flow */}
      <path className="nf-wall" d={PIPE} />
      <path className="nf-bore" d={PIPE} />
      <path className="nf-flow" d={PIPE} />
      {[[70, 286, 90], [350, 286, 90], [444, 326, 0]].map(([x, y, rot]) => (
        <g key={`${x}-${y}`} className="nf-fit" transform={`translate(${x} ${y}) rotate(${rot})`}>
          <rect x="-11" y="-15" width="22" height="30" rx="3" />
          <path d="M -11 -8 H 11 M -11 8 H 11" />
        </g>
      ))}

      {/* gauge stem and tee */}
      <rect className="nf-stem" x="252" y="216" width="16" height="58" />
      <g className="nf-fit" transform="translate(260 286)">
        <rect x="-19" y="-13" width="38" height="26" rx="3" />
        <path d="M -9 -13 V 13 M 9 -13 V 13" />
      </g>

      {/* the zero: a pressure gauge reading nothing */}
      <g transform="translate(260 144)">
        <circle className="nf-ring" r="72" />
        <circle className="nf-face" r="58" />
        {ticks.map((a, i) => (
          <path key={a} className={i > 5 ? "nf-tick nf-tick-hi" : "nf-tick"} d="M 44 0 H 53" transform={`rotate(${a})`} />
        ))}
        <g className="nf-needle">
          <path d="M 8 0 H -44" transform="rotate(-45)" />
        </g>
        <circle className="nf-hub" r="6.5" />
      </g>

      {/* the drip at the open end */}
      <ellipse className="nf-puddle" cx="444" cy="388" rx="30" ry="4.5" />
      <path className="nf-drop" d="M 444 345 c 5 7 8 11 8 15 a 8 8 0 0 1 -16 0 c 0 -4 3 -8 8 -15 z" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <>
      <section className="nf">
        <div className="wrap">
          <div className="nf-copy">
            <p className="eyebrow">Error 404</p>
            <h1>
              This pipe doesn&apos;t lead anywhere.
              <em>The page you were looking for isn&apos;t here.</em>
            </h1>
            <p className="nf-lede">
              It may have moved, or the link is old. If you have a plumbing problem, the quickest way is to text a
              photo to <a href={smsHref}>{business.phone.display}</a>.
            </p>
            <div className="nf-actions">
              <Link className="btn btn-primary" href="/">Back to the home page</Link>
              <a className="btn btn-ghost" href={smsHref}>Text a photo</a>
            </div>
          </div>
          <Art />
        </div>
      </section>

      <section className="nf-more">
        <div className="wrap">
          <p className="eyebrow">Where to go from here</p>
          <ul className="nf-tiles">
            {places.map((p) => (
              <li key={p.href}>
                <Link href={p.href}>
                  <b>{p.title}</b>
                  <span>{p.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="nf-pop">
            <span>Most asked for:</span>
            {serviceGroups.slice(0, 5).map((g) => (
              <Link key={g.title} href={serviceHref(g.links[0].slug)}>{g.links[0].label}</Link>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
