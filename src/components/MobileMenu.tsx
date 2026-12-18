"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Below 1080px the header nav is hidden; this <details> menu takes its place. It works without JS;
// the script only closes it after a page change (Next keeps the header mounted between pages).
export function MobileMenu({ items }: { items: { label: string; href: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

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
              <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
