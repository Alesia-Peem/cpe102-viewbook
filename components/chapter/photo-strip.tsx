"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Photo = { src: string; width: number; height: number; alt: string; caption?: string };

/**
 * A week's photos in one row you can drag or step through, like a contact sheet.
 * Each photo keeps its own shape; click one to see it large. With no photos it renders
 * nothing (or, while developing, empty frames naming the file to add).
 */
export function PhotoStrip({ id, title, photos, emptyPaths }: { id: string; title: string; photos: Photo[]; emptyPaths: string[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [open, setOpen] = useState<Photo | null>(null);

  if (photos.length === 0 && emptyPaths.length === 0) return null;

  const step = (dir: number) => strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.6, behavior: "smooth" });
  const show = (p: Photo) => {
    if (drag.current.moved) return;
    setOpen(p);
    dialog.current?.showModal();
  };

  return (
    <>
      <div className="wrap strip-head">
        <div>
          <p className="mono muted" style={{ margin: 0 }}>
            Photos
          </p>
          <h3 className="h3" id={`${id}-h`} style={{ marginTop: 8 }}>
            {title}
          </h3>
        </div>
        <div className="strip-ctrl">
          <button type="button" className="round" aria-label="Previous photos" aria-controls={id} onClick={() => step(-1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" className="round" aria-label="Next photos" aria-controls={id} onClick={() => step(1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={strip}
        id={id}
        className="strip"
        role="region"
        aria-labelledby={`${id}-h`}
        tabIndex={0}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          drag.current = { down: true, x: e.clientX, left: strip.current?.scrollLeft ?? 0, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down || !strip.current) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 4) {
            d.moved = true;
            strip.current.classList.add("drag");
          }
          strip.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          drag.current.down = false;
          strip.current?.classList.remove("drag");
          setTimeout(() => (drag.current.moved = false), 0);
        }}
        onPointerLeave={() => {
          drag.current.down = false;
          strip.current?.classList.remove("drag");
        }}
      >
        {photos.map((p) => (
          <figure className="shot" key={p.src}>
            <button type="button" className="shot-btn" onClick={() => show(p)} aria-label={`Open photo: ${p.alt}`}>
              <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 760px) 80vw, 560px" draggable={false} />
            </button>
            {p.caption && <figcaption>{p.caption}</figcaption>}
          </figure>
        ))}
        {emptyPaths.map((path) => (
          <figure className="shot" key={path}>
            <div className="shot-empty">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="3" y="6" width="18" height="14" rx="3" />
                <circle cx="12" cy="13" r="3.5" />
                <path d="M8 6l1.5-2h5L16 6" />
              </svg>
              <span className="mono">{path}</span>
            </div>
          </figure>
        ))}
      </div>

      <dialog ref={dialog} className="lightbox" onClose={() => setOpen(null)} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        {open && (
          <div className="lightbox-in" onClick={() => dialog.current?.close()}>
            <Image src={open.src} alt={open.alt} width={open.width} height={open.height} sizes="100vw" />
            {open.caption && <p>{open.caption}</p>}
          </div>
        )}
        <button type="button" className="round lightbox-close" aria-label="Close photo" onClick={() => dialog.current?.close()}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
