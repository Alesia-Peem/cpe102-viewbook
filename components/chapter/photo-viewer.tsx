"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Shot = { src: string; width: number; height: number; alt: string; caption?: string };

const pad = (n: number) => String(n).padStart(2, "0");
const read = (el: HTMLElement): Shot => ({
  src: el.dataset.zoom ?? "",
  width: Number(el.dataset.w) || 1600,
  height: Number(el.dataset.h) || 1200,
  alt: el.dataset.alt ?? "",
  caption: el.dataset.cap || undefined,
});

/**
 * One photo viewer for the whole site. Anything with data-zoom="<src>" (plus data-w, data-h,
 * data-alt, data-cap) opens it; the other photos of the same week (or page) come along, so you
 * can step through them with the arrows, the arrow keys or a swipe. Escape or a tap beside the
 * photo closes it. A photo strip marks itself data-dragged while it is being dragged, so a drag
 * does not open anything.
 */
export function PhotoViewer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const swipe = useRef({ id: -1, x: 0, dx: 0, moved: false });
  const [shots, setShots] = useState<Shot[]>([]);
  const [label, setLabel] = useState("");
  const [at, setAt] = useState(0);
  const [dir, setDir] = useState(0);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-zoom]");
      if (!el || el.closest("[data-dragged]")) return;
      e.preventDefault();
      const scope = el.closest<HTMLElement>(".chapter") ?? el.closest("main") ?? document.body;
      const seen = new Set<string>();
      const list: Shot[] = [];
      scope.querySelectorAll<HTMLElement>("[data-zoom]").forEach((n) => {
        const s = read(n);
        if (s.src && !seen.has(s.src)) {
          seen.add(s.src);
          list.push(s);
        }
      });
      const week = Number(scope.dataset.week);
      setShots(list);
      setLabel(week ? `Week ${pad(week)}` : "Photos");
      setAt(Math.max(0, list.findIndex((s) => s.src === el.dataset.zoom)));
      setDir(0);
      dialog.current?.showModal();
      // Focus the viewer itself (not its close button), so no focus ring shows after a tap;
      // the arrow keys and Escape still work.
      dialog.current?.focus();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const go = useCallback(
    (d: number) => {
      const next = at + d;
      if (next < 0 || next >= shots.length) return;
      setDir(d);
      setAt(next);
    },
    [at, shots.length],
  );

  const shot = shots[at];
  const close = () => dialog.current?.close();
  // After a drag, the photo slides back into place (or the next one comes in).
  const settle = () => {
    if (!frame.current) return;
    frame.current.style.transition = "";
    frame.current.style.translate = "";
  };

  return (
    <dialog
      ref={dialog}
      className="viewer"
      tabIndex={-1}
      aria-label={shot ? `${label}, photo ${at + 1} of ${shots.length}` : "Photo"}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onClose={() => setShots([])}
    >
      {shot && (
        <>
          <div className="viewer-top mono">
            <span>
              {label} · {at + 1} / {shots.length}
            </span>
          </div>
          <div
            className="viewer-stage"
            onClick={(e) => e.target === e.currentTarget && !swipe.current.moved && close()}
            onPointerDown={(e) => {
              swipe.current = { id: e.pointerId, x: e.clientX, dx: 0, moved: false };
            }}
            onPointerMove={(e) => {
              const s = swipe.current;
              if (s.id !== e.pointerId || !frame.current) return;
              s.dx = e.clientX - s.x;
              if (Math.abs(s.dx) > 8) s.moved = true;
              if (!s.moved) return;
              frame.current.style.transition = "none";
              frame.current.style.translate = `${s.dx}px 0`;
            }}
            onPointerUp={(e) => {
              const s = swipe.current;
              if (s.id !== e.pointerId) return;
              s.id = -1;
              settle();
              if (Math.abs(s.dx) > 56) go(s.dx < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              swipe.current.id = -1;
              settle();
            }}
            onPointerLeave={() => {
              swipe.current.id = -1;
              settle();
            }}
          >
            <div ref={frame} className="viewer-frame">
              <figure key={shot.src} className="viewer-shot" style={{ "--dir": dir } as CSSProperties}>
                <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="100vw" quality={85} draggable={false} />
                {shot.caption && <figcaption>{shot.caption}</figcaption>}
              </figure>
            </div>
            {/* The photos either side load in the background, so stepping is instant. */}
            {[shots[at - 1], shots[at + 1]].map(
              (s) => s && <Image key={`pre-${s.src}`} className="viewer-pre" src={s.src} alt="" width={s.width} height={s.height} sizes="100vw" quality={85} loading="eager" />,
            )}
          </div>
          <button type="button" className="round viewer-prev" aria-label="Previous photo" onClick={() => go(-1)} disabled={at === 0}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" className="round viewer-next" aria-label="Next photo" onClick={() => go(1)} disabled={at === shots.length - 1}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </>
      )}
      <button type="button" className="round viewer-close" aria-label="Close photo" onClick={close}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </dialog>
  );
}
