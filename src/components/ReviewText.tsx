"use client";

import { Fragment, useEffect, useRef, useState } from "react";

// A review in a card: cut to a few lines by CSS so the cards in a row match. "Read more" shows only
// when the text really is cut. Without JS the cut stays and the full text is on /reviews.

export function ReviewText({ parts }: { parts: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [cut, setCut] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (!el.classList.contains("open")) setCut(el.scrollHeight > el.clientHeight + 2);
    };
    check();
    const watch = new ResizeObserver(check);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <>
      <p ref={ref} className={open ? "rev-text open" : "rev-text"}>
        {parts.map((t, i) => (
          <Fragment key={t}>
            {i > 0 && <br />}
            {t}
          </Fragment>
        ))}
      </p>
      {cut && (
        <button type="button" className="rev-more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </>
  );
}
