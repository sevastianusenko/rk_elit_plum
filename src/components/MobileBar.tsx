"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { smsHref, telHref } from "@/lib/business";

// Phone-only Text/Call bar. CSS shows it by default, so pages without hero buttons need no JS for it
// (React state updates do not commit on the not-found page, so we cannot rely on them there).
// On a page with hero buttons (#hero-cta), CSS hides it until it has the "show" class,
// which it gets once those buttons scroll away: the phone never shows the same two buttons twice.
type Mode = "none" | "hero" | "away";

export function MobileBar() {
  const pathname = usePathname();
  const [mode, setMode] = useState<Mode>("none");

  useEffect(() => {
    const cta = document.getElementById("hero-cta");
    if (!cta || !("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setMode("none"));
      return () => cancelAnimationFrame(frame);
    }
    // The observer reports the first state right away, then on every change.
    const observer = new IntersectionObserver(([entry]) => setMode(entry.isIntersecting ? "hero" : "away"));
    observer.observe(cta);
    return () => observer.disconnect();
  }, [pathname]);

  const hidden = mode === "hero";
  return (
    <div className={mode === "away" ? "mobilebar show" : "mobilebar"} aria-hidden={hidden || undefined}>
      <a className="btn btn-primary" href={smsHref} tabIndex={hidden ? -1 : undefined}>Text a photo</a>
      <a className="btn btn-ghost" href={telHref} tabIndex={hidden ? -1 : undefined}>Call</a>
    </div>
  );
}
