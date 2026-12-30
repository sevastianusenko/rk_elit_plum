"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";

type Shot = { src: string; alt: string };

// One job shot twice from the same spot: drag the handle to go from the old pipe to the new one.
// The handle is a plain range input laid over the photos, so it also works with the keyboard and with a finger.
// Use it only for pairs with the same framing; other pairs stay side by side (.ba-shots).
export function BeforeAfter({ before, after, sizes, position }: { before: Shot; after: Shot; sizes: string; position?: string }) {
  const [at, setAt] = useState(50);
  const style = position ? { objectPosition: position } : undefined;
  return (
    <div className="ba-slide" style={{ "--at": at / 100 } as CSSProperties}>
      <Image src={after.src} alt={after.alt} fill sizes={sizes} style={style} />
      <div className="ba-old">
        <Image src={before.src} alt={before.alt} fill sizes={sizes} style={style} />
      </div>
      <span className="ba-tag ba-tag-old" aria-hidden="true">Before</span>
      <span className="ba-tag ba-tag-new" aria-hidden="true">After</span>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={at}
        aria-label="Compare the photos before and after"
        aria-valuetext={`${at}% of the before photo is showing`}
        onChange={(e) => setAt(Number(e.currentTarget.value))}
      />
      <span className="ba-grip" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
        </svg>
      </span>
    </div>
  );
}
