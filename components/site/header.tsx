"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type NavWeek = { n: number; slug: string; title: string; date: string; colour: string; photo?: string; upcoming?: boolean };

const MORE = [
  { href: "/#course", label: "The course" },
  { href: "/#schedule", label: "Class schedule" },
  { href: "/#projects", label: "The two projects" },
  { href: "/#reflection", label: "Our attitude towards the course" },
  { href: "/#team", label: "Team D01" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** The course mark: the end view of the hexagonal Spacer every student drew in Week 3. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3.5 26.8 9.75v12.5L16 28.5 5.2 22.25V9.75Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="4.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function SiteHeader({ weeks }: { weeks: NavWeek[] }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [week, setWeek] = useState(0);
  const [solid, setSolid] = useState(!isHome);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Current week comes from the page's scroll controller (components/motion/page-motion.tsx).
  useEffect(() => {
    const onWeek = (e: Event) => setWeek((e as CustomEvent<number>).detail);
    window.addEventListener("viewbook:week", onWeek);
    return () => window.removeEventListener("viewbook:week", onWeek);
  }, []);

  useEffect(() => {
    const onScroll = () => setSolid(!isHome || window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // Close the menu on navigation (adjusting state during render, as React recommends).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    // Start at the week being read, so it is in view on a phone.
    const here = menu.current?.querySelector<HTMLAnchorElement>('.menu-weeks a[aria-current="true"]');
    (here ?? menu.current?.querySelector<HTMLAnchorElement>("a"))?.focus({ preventScroll: true });
    here?.scrollIntoView({ block: "center" });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const current = weeks.find((w) => w.n === week);

  return (
    <>
      <header className={`hdr${solid || open ? " solid" : ""}`}>
        <Link href="/" className="brand" aria-label="CPE102 Viewbook, home">
          <BrandMark className="brand-mark" />
          <span>
            <span className="brand-name">CPE102 Viewbook</span>
            <span className="brand-sub">Engineering Exploration</span>
          </span>
        </Link>

        <nav className="ticks" aria-label="Weeks">
          <div className="ticks-row">
            {weeks.map((w) => (
              <a
                key={w.n}
                href={`/#${w.slug}`}
                className={`${w.n < week ? "on" : ""}${w.n === week ? " now" : ""}`}
                aria-label={`Week ${w.n}: ${w.title}`}
                aria-current={w.n === week ? "true" : undefined}
              />
            ))}
          </div>
          <span className="ticks-label mono" aria-live="polite">
            {current ? `Week ${pad(current.n)} · ${current.title}` : "KMUTT · Semester 1/2569"}
          </span>
        </nav>

        <button
          ref={button}
          type="button"
          className="counter"
          aria-expanded={open}
          aria-controls="all-weeks"
          aria-label={open ? "Close the list of weeks" : `Open the list of all 15 weeks${current ? `, now reading week ${current.n}` : ""}`}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? (
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            pad(week || weeks.length)
          )}
        </button>
      </header>

      <div id="all-weeks" ref={menu} className={`menu${open ? " open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="menu-inner">
          <div>
            <p className="mono muted" style={{ margin: "0 0 16px" }}>
              All 15 weeks
            </p>
            <div className="menu-weeks">
              {weeks.map((w, i) => (
                <a
                  key={w.n}
                  href={`/#${w.slug}`}
                  onClick={() => setOpen(false)}
                  aria-current={w.n === week ? "true" : undefined}
                  style={{ transitionDelay: open ? `${Math.min(i, 12) * 20}ms` : "0ms" }}
                >
                  <span className="menu-thumb" style={{ ["--wk" as string]: w.colour }}>
                    {w.photo ? <Image src={w.photo} alt="" fill sizes="72px" quality={60} /> : null}
                    <span className="mono">{pad(w.n)}</span>
                  </span>
                  <span className="menu-text">
                    <span className="menu-title">{w.title}</span>
                    <span className="mono muted menu-date">
                      {w.date}
                      {w.n === week ? <b> · You&rsquo;re here</b> : w.upcoming ? " · Coming up" : ""}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="menu-more">
            <p className="mono muted" style={{ margin: "0 0 16px" }}>
              Also in this viewbook
            </p>
            {MORE.map((m) => (
              <a key={m.href} href={m.href} onClick={() => setOpen(false)}>
                <span className="menu-title">{m.label}</span>
                <span className="mono muted" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
