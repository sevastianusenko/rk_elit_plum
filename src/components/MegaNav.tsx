"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Header nav for wide screens (1080px and up; below that MobileMenu takes over). Services and Service Areas open a
// full-width panel under the header on hover, or with the arrow button next to them (keyboard and touch). The top
// links still go to the hub pages, so without JS the nav works as plain links. The data comes from SiteHeader, which
// builds it from services.ts and cities.ts, so the menu cannot drift from the pages.

export type MenuLink = { label: string; href: string };
export type MenuColumn = { title: string; href?: string; links: MenuLink[] };
export type MegaPanel = { columns: MenuColumn[]; aside: { title: string; text: string }; all: MenuLink };
export type NavItem = MenuLink & { mega?: MegaPanel };

// Time to cross the gap between the nav link and the panel before it closes.
const CLOSE_DELAY = 160;

export function MegaNav({ items, cta }: { items: NavItem[]; cta: ReactNode }) {
  const pathname = usePathname();
  // The panel remembers the page it was opened on, so a page change closes it without an effect.
  const [state, setState] = useState<{ i: number; path: string } | null>(null);
  const open = state && state.path === pathname ? state.i : null;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const show = (i: number) => {
    clearTimer();
    setState({ i, path: pathname });
  };
  const hide = (i?: number) => {
    clearTimer();
    setState((s) => (i === undefined || s?.i === i ? null : s));
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setState(null);
      navRef.current?.querySelector<HTMLButtonElement>(`[data-toggle="${open}"]`)?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setState(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => () => clearTimer(), []);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="nav" aria-label="Main" ref={navRef}>
      <ul className="nav-list">
        {items.map((item, i) => {
          const top = (
            <Link className="nav-top" href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          );
          if (!item.mega) {
            return (
              <li className="nav-item" key={item.href}>
                {top}
              </li>
            );
          }
          const panelId = `mega-${i}`;
          const isOpen = open === i;
          return (
            <li
              className={`nav-item has-mega${isOpen ? " open" : ""}`}
              key={item.href}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") show(i);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== "mouse") return;
                clearTimer();
                timer.current = setTimeout(() => hide(i), CLOSE_DELAY);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hide(i);
              }}
            >
              {top}
              <button
                type="button"
                className="nav-toggle"
                data-toggle={i}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => (isOpen ? hide(i) : show(i))}
              >
                <span className="sr-only">{`${item.label} menu`}</span>
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path
                    d="M2.5 4.5 6 8l3.5-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div
                className="mega"
                id={panelId}
                hidden={!isOpen}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) hide();
                }}
              >
                <div className="wrap mega-inner">
                  <div className="mega-cols">
                    {item.mega.columns.map((col) => (
                      <div className="mega-col" key={col.title}>
                        {col.href ? (
                          <Link
                            className="mega-head"
                            href={col.href}
                            aria-current={pathname === col.href ? "page" : undefined}
                          >
                            {col.title}
                          </Link>
                        ) : (
                          <p className="mega-head">{col.title}</p>
                        )}
                        {col.links.length > 0 && (
                          <ul>
                            {col.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mega-aside">
                    <p className="mega-aside-title">{item.mega.aside.title}</p>
                    <p>{item.mega.aside.text}</p>
                    {cta}
                    <Link className="mega-all" href={item.mega.all.href}>
                      {item.mega.all.label}
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
