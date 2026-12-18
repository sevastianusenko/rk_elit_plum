"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { NavItem } from "@/components/MegaNav";

// Below 1080px the header nav is hidden; this <details> menu takes its place. It works without JS;
// the script only closes it after a page change (Next keeps the header mounted between pages).
// Items with a mega panel on desktop get a fold-out list here: Services by group, Service Areas by region.
export function MobileMenu({ items }: { items: NavItem[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (!ref.current) return;
    ref.current.open = false;
    ref.current.querySelectorAll("details").forEach((d) => (d.open = false));
  }, [pathname]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <details className="menu" ref={ref}>
      <summary aria-label="Menu">
        <span className="menu-icon" aria-hidden="true"><i /><i /><i /></span>
        <span className="menu-label">Menu</span>
      </summary>
      <nav className="menu-panel" aria-label="Main">
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              {item.mega ? (
                <details className="menu-sub">
                  <summary>{item.label}</summary>
                  <div className="menu-sub-body">
                    <Link className="menu-sub-all" href={item.href} aria-current={current(item.href)}>
                      {item.mega.all.href === item.href ? `All ${item.label.toLowerCase()}` : item.mega.all.label}
                    </Link>
                    {item.mega.columns.map((col) => (
                      <div className="menu-sub-group" key={col.title}>
                        {col.href ? (
                          <Link className="menu-sub-head" href={col.href} aria-current={current(col.href)}>
                            {col.title}
                          </Link>
                        ) : (
                          <p className="menu-sub-head">{col.title}</p>
                        )}
                        {col.links.map((l) => (
                          <Link key={l.href} href={l.href} aria-current={current(l.href)}>
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </details>
              ) : (
                <Link href={item.href} aria-current={current(item.href)}>{item.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
