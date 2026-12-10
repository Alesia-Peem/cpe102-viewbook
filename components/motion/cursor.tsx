"use client";

import { useEffect, useRef } from "react";

/** What the ring says over different things; anything else clickable just makes it grow. */
const LABELS: Array<[string, string]> = [
  ["[data-zoom], .shot-btn, .deck-open", "View"],
  [".proj", "Open"],
  [".next", "Next"],
  [".strip", "Drag"],
];
const CLICKABLE = "a, button, [role='button'], summary, label, select, .member-photo";

/**
 * The pointer for mouse users: a small dot exactly at the pointer and a ring that follows a
 * little behind it. Over links and buttons the ring grows; over photos it fills and says "View".
 * Touch screens, pens and "reduce motion" keep the normal pointer, and so does the inside of
 * the photo viewer and of the live app's frame. The page hears nothing once the pointer is inside
 * a frame from another site, so the normal pointer comes back already near a frame (within 32px).
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const r = ring.current;
    const d = dot.current;
    const t = text.current;
    if (!r || !d || !t) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let frame = 0;
    const follow = () => {
      frame = 0;
      rx += (x - rx) * 0.22;
      ry += (y - ry) * 0.22;
      r.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      if (Math.abs(x - rx) + Math.abs(y - ry) > 0.2) frame = requestAnimationFrame(follow);
    };
    const show = (on: boolean) => root.classList.toggle("cursor-on", on);
    const nearFrame = (px: number, py: number) => {
      for (const f of document.querySelectorAll("iframe")) {
        const b = f.getBoundingClientRect();
        if (px > b.left - 32 && px < b.right + 32 && py > b.top - 32 && py < b.bottom + 32) return true;
      }
      return false;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!root.classList.contains("cursor-on")) {
        rx = x;
        ry = y;
      }
      show(!(e.target as Element).closest?.("dialog[open]") && !nearFrame(x, y));
      if (!frame) frame = requestAnimationFrame(follow);
    };
    const over = (e: PointerEvent) => {
      const el = e.target as Element;
      if (!el.closest) return;
      if (el.closest("dialog[open]")) {
        show(false);
        return;
      }
      const label = LABELS.find(([sel]) => el.closest(sel))?.[1] ?? "";
      t.textContent = label;
      r.dataset.state = label ? "label" : el.closest(CLICKABLE) ? "link" : "";
    };
    const out = (e: PointerEvent) => {
      if (!e.relatedTarget) show(false);
    };
    const press = (down: boolean) => () => r.classList.toggle("is-down", down);
    const onDown = press(true);
    const onUp = press(false);

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerout", out, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      root.classList.remove("has-cursor", "cursor-on");
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor-ring">
        <span ref={text} className="cursor-label" />
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
