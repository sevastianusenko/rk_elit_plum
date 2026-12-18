import Link from "next/link";
import type { ReactNode } from "react";

// Renders a paragraph with [label](href) links. Content lives in src/lib/*.ts as plain strings,
// so links stay inside sentences (plan/SITE-STRUCTURE.md, link rules) without JSX in the data.
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** `inline`: no <p> wrapper, for list items. */
export function RichText({ text, inline = false }: { text: string; inline?: boolean }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    parts.push(
      <Link key={i} href={m[2]}>
        {m[1]}
      </Link>,
    );
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return inline ? <>{parts}</> : <p>{parts}</p>;
}
