"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// The home hero's slides (Seva, 2026-12-17). Each slide is one real job: the large photo is the finished work,
// the small photo in the text thread is the same job before we came. The texts are examples, labeled "Example".
// A slide changes when the bar under the thread fills up (CSS animation, see .seg in globals.css), so pointing at
// the hero pauses it and "reduce motion" turns the auto change off. Without JS the first slide stays.

export type HeroStory = {
  key: string;
  href: string;
  label: string;
  place: string | null;
  /** zoom: enlarges the photo from one point, for a subject that would sit behind the thread. */
  main: { src: string; alt: string; zoom?: { scale: number; origin: string } };
  thumb: { src: string; alt: string; width: number; height: number; position?: string };
  ask: string;
  reply: string;
};

export function HeroStories({
  stories,
  phone,
  brand,
  replyWithin,
}: {
  stories: HeroStory[];
  phone: string;
  brand: string;
  /** "1 hour": how fast we answer, shown under the thread. */
  replyWithin: string;
}) {
  const [at, setAt] = useState(0);
  const next = () => setAt((i) => (i + 1) % stories.length);

  return (
    <>
      <div className="collage-item hv-main">
        {stories.map((s, i) => (
          <Link className={i === at ? "hv-slide on" : "hv-slide"} href={s.href} key={s.key}>
            <Image
              src={s.main.src}
              alt={s.main.alt}
              fill
              sizes="(max-width: 760px) 80vw, 420px"
              loading={i === 0 ? "eager" : "lazy"}
              {...(i === 0 ? { fetchPriority: "high" as const } : {})}
              style={
                s.main.zoom
                  ? { transform: `scale(${s.main.zoom.scale})`, transformOrigin: s.main.zoom.origin }
                  : undefined
              }
            />
            <span className="collage-tag">
              {s.label}
              {s.place && <small>{s.place}</small>}
            </span>
          </Link>
        ))}
      </div>

      <div className="thread stories" role="figure" aria-label={`Examples of a text exchange with ${brand}`}>
        <div className="thread-head">
          <span>Example: text to {phone}</span>
        </div>
        <div className="scenes">
          {stories.map((s, i) => (
            <div className={i === at ? "scene on" : "scene"} key={s.key}>
              <div className="msg me">
                <Image
                  className="msg-img"
                  src={s.thumb.src}
                  alt={s.thumb.alt}
                  width={s.thumb.width}
                  height={s.thumb.height}
                  sizes="112px"
                  loading={i === 0 ? "eager" : "lazy"}
                  style={s.thumb.position ? { objectPosition: s.thumb.position } : undefined}
                />
                <p className="bubble">{s.ask}</p>
              </div>
              <div className="msg him">
                <span className="typing" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <p className="bubble">{s.reply}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="thread-foot">
          <b>We answer texts within {replyWithin}.</b>
        </p>
        <div className="segs" role="group" aria-label="Examples">
          {stories.map((s, i) => (
            <button
              type="button"
              className={i === at ? "seg on" : i < at ? "seg done" : "seg"}
              aria-pressed={i === at}
              aria-label={`Example ${i + 1} of ${stories.length}: ${s.label}`}
              onClick={() => setAt(i)}
              key={s.key}
            >
              <i onAnimationEnd={i === at ? next : undefined} />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
