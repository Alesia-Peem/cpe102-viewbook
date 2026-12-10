"use client";

import { useEffect, useRef } from "react";
import { INTRO_KEY as KEY } from "@/lib/intro-script";

const WEEKS = 15;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The first screen of a visit to the home page: the weeks count up 00 → 15 while the ticks light
 * up, then the screen splits open onto the hero. Once per visit; a click, key or scroll skips it.
 */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const root = document.documentElement;
    if (!el || root.classList.contains("intro-seen")) return;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const num = el.querySelector<HTMLElement>(".intro-num");
    root.style.overflow = "hidden";
    let start = 0;
    let raf = 0;
    let done = false;
    let wait = 0;
    const finish = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      clearTimeout(wait);
      if (num) num.textContent = pad(WEEKS);
      el.style.setProperty("--p", "1");
      el.classList.add("is-out");
      root.style.overflow = "";
      wait = window.setTimeout(() => root.classList.add("intro-seen"), 1100);
    };
    const tick = (t: number) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / 1400);
      const e = 1 - Math.pow(1 - p, 3);
      if (num) num.textContent = pad(Math.round(e * WEEKS));
      el.style.setProperty("--p", e.toFixed(3));
      if (p < 1) raf = requestAnimationFrame(tick);
      else wait = window.setTimeout(finish, 350);
    };
    raf = requestAnimationFrame(tick);
    const skip = () => finish();
    el.addEventListener("click", skip);
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchmove", skip, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(wait);
      root.style.overflow = "";
      el.removeEventListener("click", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
    };
  }, []);

  return (
    <div ref={ref} className="intro" aria-hidden="true">
      <div className="intro-half intro-top" />
      <div className="intro-half intro-bottom" />
      <div className="intro-in">
        <p className="intro-kick mono">CPE102 · Engineering Exploration</p>
        <p className="intro-count">
          <span className="intro-num">00</span>
          <span className="intro-of mono">/ 15 weeks</span>
        </p>
        <div className="intro-ticks">
          {Array.from({ length: WEEKS }, (_, i) => (
            <i key={i} style={{ ["--i" as string]: i / WEEKS }} />
          ))}
        </div>
        <div className="intro-foot mono">
          <span>KMUTT · Semester 1/2569</span>
          <span>Written by Team D01</span>
        </div>
      </div>
    </div>
  );
}
