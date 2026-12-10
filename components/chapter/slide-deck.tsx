"use client";

import Image from "next/image";
import { type CSSProperties, useRef, useState, type KeyboardEvent } from "react";
import type { JournalDeck } from "@/types/journal";

const pad = (n: number) => String(n).padStart(2, "0");

function Arrow({ dir }: { dir: -1 | 1 }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d={dir < 0 ? "M19 12H5M11 6l-6 6 6 6" : "M5 12h14M13 6l6 6-6 6"} />
    </svg>
  );
}

/**
 * A presentation shown one slide at a time: swipe or use the arrows, jump with the
 * thumbnails, or open the current slide full screen. Slides are plain images.
 */
export function SlideDeck({ id, deck }: { id: string; deck: JournalDeck }) {
  const track = useRef<HTMLDivElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  // The slide we're on or heading to. Kept in a ref so quick repeated clicks
  // add up, and so scroll events from our own smooth scroll don't fight it.
  const cur = useRef(0);
  const settleAt = useRef(0);
  const count = deck.slides.length;
  const slide = deck.slides[index];

  const showThumb = (i: number) => {
    const row = thumbs.current;
    const el = row?.children[i] as HTMLElement | undefined;
    if (!row || !el) return;
    const left = el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2;
    row.scrollTo({ left, behavior: "smooth" });
  };

  const go = (i: number) => {
    const next = Math.max(0, Math.min(count - 1, i));
    cur.current = next;
    settleAt.current = Date.now() + 700;
    setIndex(next);
    showThumb(next);
    const t = track.current;
    if (t) t.scrollTo({ left: next * t.clientWidth, behavior: dialog.current?.open ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const t = track.current;
    if (!t || !t.clientWidth || Date.now() < settleAt.current) return;
    const i = Math.round(t.scrollLeft / t.clientWidth);
    if (i !== cur.current && i >= 0 && i < count) {
      cur.current = i;
      setIndex(i);
      showThumb(i);
    }
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(cur.current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(cur.current - 1);
    }
  };

  return (
    <div className="wrap deck" id={id} style={{ "--deck-ar": `${deck.slides[0]?.width ?? 16} / ${deck.slides[0]?.height ?? 9}` } as CSSProperties}>
      <div className="strip-head deck-head">
        <div>
          <p className="mono muted" style={{ margin: 0 }}>
            Slides
          </p>
          <h3 className="h3" id={`${id}-h`} style={{ marginTop: 8 }}>
            {deck.title}
          </h3>
          {deck.note && <p className="deck-note">{deck.note}</p>}
        </div>
        <div className="strip-ctrl">
          <span className="deck-count mono" aria-live="polite">
            {pad(index + 1)} / {pad(count)}
          </span>
          <button type="button" className="round" aria-label="Previous slide" aria-controls={`${id}-track`} disabled={index === 0} onClick={() => go(cur.current - 1)}>
            <Arrow dir={-1} />
          </button>
          <button type="button" className="round" aria-label="Next slide" aria-controls={`${id}-track`} disabled={index === count - 1} onClick={() => go(cur.current + 1)}>
            <Arrow dir={1} />
          </button>
          <button type="button" className="round" aria-label="Show this slide full screen" onClick={() => dialog.current?.showModal()}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={track}
        id={`${id}-track`}
        className="deck-track"
        role="region"
        aria-roledescription="slide deck"
        aria-labelledby={`${id}-h`}
        tabIndex={0}
        onScroll={onScroll}
        onKeyDown={onKey}
      >
        {deck.slides.map((s, i) => (
          <figure className="deck-slide" key={s.src} aria-label={`Slide ${i + 1} of ${count}`}>
            <button type="button" className="deck-open" onClick={() => (i === index ? dialog.current?.showModal() : go(i))} tabIndex={-1} aria-hidden="true">
              <Image
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                sizes="(max-width: 1340px) 100vw, 1280px"
                // Slides sit side by side in a scroller, where the browser only fetches an image
                // once it is visible. Load the current slide and its neighbours right away.
                loading={Math.abs(i - index) <= 2 ? "eager" : "lazy"}
                draggable={false}
              />
            </button>
          </figure>
        ))}
      </div>

      <div ref={thumbs} className="deck-thumbs" aria-label="All slides">
        {deck.slides.map((s, i) => (
          <button key={s.src} type="button" className="deck-thumb" aria-label={`Go to slide ${i + 1}`} aria-current={i === index ? "true" : undefined} onClick={() => go(i)}>
            <Image src={s.src} alt="" width={s.width} height={s.height} sizes="128px" loading="eager" draggable={false} />
          </button>
        ))}
      </div>

      <dialog ref={dialog} className="lightbox deck-box" aria-label={deck.title} onKeyDown={onKey} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        <div className="deck-box-in">
          <Image src={slide.src} alt={slide.alt} width={slide.width} height={slide.height} sizes="100vw" />
          <div className="deck-box-bar">
            <button type="button" className="round" aria-label="Previous slide" disabled={index === 0} onClick={() => go(cur.current - 1)}>
              <Arrow dir={-1} />
            </button>
            <span className="deck-count mono">
              {pad(index + 1)} / {pad(count)}
            </span>
            <button type="button" className="round" aria-label="Next slide" disabled={index === count - 1} onClick={() => go(cur.current + 1)}>
              <Arrow dir={1} />
            </button>
          </div>
        </div>
        <button type="button" className="round lightbox-close" aria-label="Close slides" onClick={() => dialog.current?.close()}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </dialog>
    </div>
  );
}
