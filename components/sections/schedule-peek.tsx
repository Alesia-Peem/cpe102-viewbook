"use client";

import { useEffect } from "react";

/**
 * With a mouse (never on touch screens), the schedule's rows show their week's photo floating
 * beside the pointer. Each row already holds its photo (.sched-peek, hidden); this only switches
 * them on once the schedule is near, so they load then, and moves them with the pointer: a little
 * behind it, tilting with the speed, and on the left of the pointer near the right edge.
 */
export function SchedulePeek() {
  useEffect(() => {
    const table = document.querySelector<HTMLElement>(".sched");
    if (!table || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        table.classList.add("peek");
        near.disconnect();
      },
      { rootMargin: "400px 0px" },
    );
    near.observe(table);

    const W = 300;
    const H = 225;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let fresh = true;
    const paint = () => {
      frame = 0;
      const k = still || fresh ? 1 : 0.18;
      fresh = false;
      const vx = tx - x;
      x += vx * k;
      y += (ty - y) * k;
      const tilt = still ? 0 : Math.max(-8, Math.min(8, vx * 0.12));
      table.style.setProperty("--px", `${x.toFixed(1)}px`);
      table.style.setProperty("--py", `${y.toFixed(1)}px`);
      table.style.setProperty("--tilt", `${tilt.toFixed(2)}deg`);
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.5) frame = requestAnimationFrame(paint);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const left = e.clientX + 28 + W > window.innerWidth - 16;
      tx = left ? e.clientX - 28 - W : e.clientX + 28;
      ty = Math.min(window.innerHeight - H - 16, Math.max(16, e.clientY - H / 2));
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const enter = () => {
      fresh = true;
    };
    table.addEventListener("pointermove", move, { passive: true });
    table.addEventListener("pointerenter", enter);
    return () => {
      near.disconnect();
      if (frame) cancelAnimationFrame(frame);
      table.removeEventListener("pointermove", move);
      table.removeEventListener("pointerenter", enter);
    };
  }, []);

  return null;
}
