"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One small controller for the whole page (no per-component listeners):
 *  • chapters: the opener recedes and dims as its reading sheet slides over it; the title rises in
 *  • week drawings start drawing when they come into view
 *  • figures count up and bars grow once, when first seen
 *  • tells the header which week is being read (event "viewbook:week")
 *  • fills the huge CPE102 at the end of the page as it comes into view (--fill on .foot-mark)
 *  • a tap on a team portrait turns it to colour (hover does it with a mouse)
 * Everything is CSS-driven; under "reduce motion" only the current-week tracking runs.
 */
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (el.classList.contains("opener")) el.parentElement?.classList.add("inview");
          else if (el.classList.contains("draw")) el.classList.add("play");
          else if (el.dataset.bars !== undefined || el.matches(".fig-print, .fig-dwg, .next")) el.classList.add("on");
          else if (el.dataset.count !== undefined) countUp(el, reduce);
          io.unobserve(el);
        }
      },
      { threshold: 0.2 },
    );
    // Photos start hidden only once this runs, so nothing is lost without JavaScript.
    if (!reduce) document.documentElement.classList.add("fx");
    document.querySelectorAll<HTMLElement>(".opener, .draw, [data-bars], [data-count], .fig-print, .fig-dwg, .next").forEach((el) => {
      if (el.closest(".draw-still")) return;
      io.observe(el);
    });

    const chapters = Array.from(document.querySelectorAll<HTMLElement>(".chapter"));
    const mark = document.querySelector<HTMLElement>(".foot-mark");
    let current = -1;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      let now = 0;
      for (const ch of chapters) {
        const r = ch.getBoundingClientRect();
        if (r.top < vh * 0.5 && r.bottom > vh * 0.5) now = Number(ch.dataset.week) || 0;
        if (reduce || r.bottom < 0 || r.top > vh) continue;
        const sheet = ch.querySelector<HTMLElement>(".sheet");
        const inner = ch.querySelector<HTMLElement>(".opener-in");
        if (!sheet || !inner) continue;
        const q = clamp(1 - sheet.getBoundingClientRect().top / vh);
        inner.style.transform = `scale(${(1 - 0.07 * q).toFixed(4)}) translateY(${(-3 * q).toFixed(2)}%)`;
        inner.style.opacity = (1 - 0.65 * q).toFixed(3);
      }
      // The ending fills from its first pixel in view to the very bottom of the page.
      if (mark && !reduce) {
        const r = mark.getBoundingClientRect();
        if (r.top < vh) {
          const below = document.documentElement.scrollHeight - (window.scrollY + r.bottom);
          mark.style.setProperty("--fill", clamp((vh - r.top) / Math.max(1, r.height + below)).toFixed(3));
        } else mark.style.setProperty("--fill", "0");
      }
      if (now !== current) {
        current = now;
        window.dispatchEvent(new CustomEvent("viewbook:week", { detail: now }));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const tap = (e: MouseEvent) => {
      const photo = (e.target as Element | null)?.closest?.(".member-photo");
      photo?.closest(".member")?.classList.toggle("is-on");
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("click", tap);

    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", tap);
      window.dispatchEvent(new CustomEvent("viewbook:week", { detail: 0 }));
    };
  }, [pathname]);

  return null;
}

function countUp(el: HTMLElement, reduce: boolean) {
  const end = Number(el.dataset.count);
  if (!Number.isFinite(end) || reduce) return;
  const start = performance.now();
  const duration = 1200;
  const step = (t: number) => {
    const k = Math.min(1, (t - start) / duration);
    el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
