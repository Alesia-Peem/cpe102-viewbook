import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { JournalPhoto, JournalWeek } from "@/types/journal";
import { weekColour } from "@/content/week-colours";
import { sessions } from "@/content/schedule";
import { showSlots } from "@/lib/flags";
import { WeekDrawing } from "@/components/drawings";
import { PhotoStrip } from "@/components/chapter/photo-strip";
import { coveredNotes } from "@/data/covered-notes";
import { SlideDeck } from "@/components/chapter/slide-deck";
import { DiscChart } from "@/components/chapter/disc";

const pad = (n: number) => String(n).padStart(2, "0");
const PHOTO_MARK = /^\[photos?\s+([\d,\s]+)\]$/i;
const DISC_MARK = /^\[disc(?:\s+([^\]]*))?\]$/i;
/** "*words*" in a week's introduction are set in orange; plain() drops the stars. */
const plain = (text: string) => text.replace(/\*/g, "");
const accent = (text: string) => text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i} className="hl">{part}</em> : part));
/** "08-field-queue.jpg" → "Field queue": the photo's file name, for photos without a caption. */
const nameOf = (src: string) => {
  const n = (src.split("/").pop() ?? "").replace(/\.[a-z]+$/i, "").replace(/^\d+[-_]?/, "").replace(/[-_]+/g, " ").trim();
  return n.charAt(0).toUpperCase() + n.slice(1);
};
/** What the photo viewer (components/chapter/photo-viewer.tsx) needs to open a photo large. */
const zoom = (p: JournalPhoto) => ({ "data-zoom": p.src, "data-w": p.width, "data-h": p.height, "data-alt": p.alt, "data-cap": p.caption });
const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

type NextLink = { href: string; kicker: string; title: string; sub?: string; colour?: string; photo?: { src: string; alt: string } };

type Props = {
  week: JournalWeek;
  next?: NextLink;
  /** On the home page the chapter title is an h2; on its own page it is the h1. */
  titleAs?: "h1" | "h2";
  /** Weeks that belong to a project get a short link to its page. */
  project?: { href: string; title: string; text: string };
};

export function Chapter({ week, next, titleAs = "h2", project }: Props) {
  const Title = titleAs;
  const colour = weekColour(week.id);
  // The first photo opens the chapter full-screen, so only if it is big enough not to blur;
  // a small one (e.g. a cropped slide) stays in the photo strip and the line drawing opens instead.
  const first = week.photos[0];
  const cover = first && first.width >= 1200 ? first : undefined;
  const s = sessions[week.id];
  const e = week.entry;
  const intro = e.introduction.trim();
  // The description, with photos set between its paragraphs. A paragraph that is only
  // "[photo 3]" or "[photos 2, 5]" places those photos (numbered as in the week's folder) right
  // there. Without any such line, one figure follows each paragraph in folder order: a wide photo
  // alone, a tall one paired with the next. Photos not placed go in the strip below.
  // A paragraph starting with "> " is a pull quote; a line starting with "— " under it says who said it.
  // "[disc]" places the DISC chart (see components/chapter/disc.tsx); "[disc D Gray D, I Orange D]"
  // also marks types in orange, each with its label.
  type Block = { text: string } | { photos: JournalPhoto[] } | { quote: string; cite?: string } | { disc: true; mine: Record<string, string> };
  const blocks: Block[] = paragraphs(e.description).map((text) => {
    if (text.startsWith("> ")) {
      const lines = text.slice(2).split("\n");
      const c = lines.findIndex((l) => l.startsWith("— "));
      return c > 0 ? { quote: lines.slice(0, c).join(" "), cite: lines[c].slice(2) } : { quote: lines.join(" ") };
    }
    const d = text.match(DISC_MARK);
    if (d) {
      const mine: Record<string, string> = {};
      for (const item of (d[1] ?? "").split(",")) {
        const t = item.trim().match(/^([disc])\b\s*(.*)$/i);
        if (t) mine[t[1].toUpperCase()] = t[2] || "our house";
      }
      return { disc: true as const, mine };
    }
    const m = text.match(PHOTO_MARK);
    if (!m) return { text };
    return { photos: m[1].split(/[\s,]+/).filter(Boolean).map((n) => week.photos[Number(n) - 1]).filter(Boolean) };
  });
  const marked = blocks.some((b) => "photos" in b);
  const pool = marked ? [] : cover ? week.photos.slice(1) : week.photos;
  const groups: JournalPhoto[][] = [];
  for (let i = 0; i < pool.length; ) {
    const a = pool[i];
    const b = pool[i + 1];
    if (a.orientation !== "landscape" && b) {
      groups.push([a, b]);
      i += 2;
    } else {
      groups.push([a]);
      i += 1;
    }
  }
  const auto = groups.slice(0, Math.min(blocks.length, 4));
  let t = 0;
  const body: Block[] = [];
  for (const b of blocks) {
    if ("photos" in b) {
      if (b.photos.length) body.push(b);
      continue;
    }
    if ("quote" in b || "disc" in b) {
      body.push(b);
      continue;
    }
    body.push(b);
    if (auto[t]) body.push({ photos: auto[t] });
    t += 1;
  }
  const placed = new Set(body.flatMap((b) => ("photos" in b ? b.photos.map((p) => p.src) : [])));
  const rest = week.photos.filter((p) => p !== cover && !placed.has(p.src));
  const inline = body.filter((b) => "photos" in b);
  const notes = [
    { label: "What we did", items: e.activities },
    { label: "What we learned", items: e.learnings },
    { label: "What was hard", items: e.challenges },
    { label: "Results", items: e.results },
    { label: "Milestones", items: e.milestones },
  ].filter((n) => n.items.some((i) => i.trim()));
  const titleId = `${week.slug}-title`;
  const who = week.instructor ?? week.guest;

  return (
    <section className="chapter" id={week.slug} data-week={week.id} style={{ "--wk": colour } as CSSProperties} aria-labelledby={titleId}>
      <div className="opener">
        <div className={`opener-in${cover ? " has-photo" : ""}`}>
          {cover ? (
            <>
              <div className="opener-photo">
                <Image src={cover.src} alt={cover.alt} fill sizes="100vw" quality={80} />
              </div>
              <div className="opener-shade" />
            </>
          ) : (
            <>
              <div className="plate">
                <WeekDrawing week={week.id} />
                {showSlots && <span className="plate-tag mono">Photo: public/images/weeks/{week.slug}/</span>}
              </div>
              {intro && (
                <div className="opener-note" aria-hidden="true">
                  <p className="opener-note-h">[{week.label}]</p>
                  <p>{plain(intro)}</p>
                </div>
              )}
            </>
          )}
          <div className="opener-text">
            <div className="wrap">
              <p className="opener-meta mono">
                <span className="wk">
                  <span className="swatch" />
                  {week.label}
                </span>
                {week.dateLabel && <span>{week.dateLabel}</span>}
                {who && <span>{who}</span>}
              </p>
              <Title className="ch-title" id={titleId}>
                {week.heading.split(" ").map((word, i) => (
                  <span key={i}>
                    {i > 0 && " "}
                    <span className="w">
                      <span>{word}</span>
                    </span>
                  </span>
                ))}
              </Title>
              {(week.headingIsTopic ? week.subtitle : week.topic) && (
                <p className="ch-sub">{week.headingIsTopic ? week.subtitle : week.topic}</p>
              )}
            </div>
          </div>
          <div className="opener-cue mono" aria-hidden="true">
            <i />
            Read
          </div>
        </div>
      </div>

      <article className="sheet" aria-label={`${week.label}: ${week.heading}`}>
        <div className="wrap sheet-grid">
          <header className="sheet-head">
            <div className="sheet-num" aria-hidden="true">
              {pad(week.id)}
            </div>
            {e.sticker && <Sticker id={week.id} text={e.sticker} />}
            <p className="sheet-kick mono">
              <span className="swatch" />
              {week.label}
              {week.dateLabel && <span>· {week.dateLabel}</span>}
              {week.upcoming && <span className="muted">· coming up</span>}
            </p>
            {intro && <p className="lead">{accent(intro)}</p>}
          </header>

          <aside className="rail" aria-label={`${week.label} facts`}>
            <dl>
              {week.dateLabel && (
                <div>
                  <dt className="mono">Date</dt>
                  <dd>{week.dateLabel}</dd>
                </div>
              )}
              {s && (
                <div>
                  <dt className="mono">Sessions</dt>
                  <dd style={{ whiteSpace: "pre-line" }}>
                    {s.when}
                    <br />
                    <span className="muted">{s.room}</span>
                  </dd>
                </div>
              )}
              {week.instructor && (
                <div>
                  <dt className="mono">Instructor</dt>
                  <dd>{week.instructor}</dd>
                </div>
              )}
              {week.guest && (
                <div>
                  <dt className="mono">Guest</dt>
                  <dd>{week.guest}</dd>
                </div>
              )}
              {week.deliverable && (
                <div>
                  <dt className="mono">Due this week</dt>
                  <dd>{week.deliverable}</dd>
                </div>
              )}
              {week.syllabusMilestone && (
                <div>
                  <dt className="mono">Milestone</dt>
                  <dd>{week.syllabusMilestone}</dd>
                </div>
              )}
              {week.tools.length > 0 && (
                <div>
                  <dt className="mono">Tools</dt>
                  <dd className="tools">
                    {week.tools.map((t) =>
                      t.href ? (
                        <a key={t.label} className="tool" href={t.href} target="_blank" rel="noreferrer">
                          {t.label}
                        </a>
                      ) : (
                        <span key={t.label} className="tool">
                          {t.label}
                        </span>
                      ),
                    )}
                  </dd>
                </div>
              )}
            </dl>
          </aside>

          <div className="prose">
            {body.map((b, i) =>
              "text" in b ? (
                <p key={i}>{b.text}</p>
              ) : "disc" in b ? (
                <DiscChart key={i} mine={b.mine} weekId={week.id} />
              ) : "quote" in b ? (
                <blockquote key={i} className="pull">
                  <p>{b.quote}</p>
                  {b.cite && <cite>{b.cite}</cite>}
                </blockquote>
              ) : (
                <Figure key={i} photos={b.photos} week={week} n={inline.indexOf(b)} beside={!!body[i + 1] && "text" in body[i + 1]} />
              ),
            )}

            {week.covered.length > 0 && (
              <>
                <h3 className="h3">What the class covered</h3>
                <ol className="covered">
                  {week.covered.map((c) => {
                    const n = coveredNotes[c];
                    if (!n) return <li key={c}>{c}</li>;
                    const more = !!(n.got?.length || n.how?.length);
                    const head = (
                      <>
                        <span className="cv-t">{c}</span>
                        <span className="cv-n">{n.about}</span>
                      </>
                    );
                    return (
                      <li key={c} className="has-note">
                        {more ? (
                          <details className="cv">
                            <summary>
                              {head}
                              <span className="cv-more mono" aria-hidden="true" />
                            </summary>
                            <div className="cv-body">
                              {n.got?.length ? (
                                <div>
                                  <p className="mono">What we got</p>
                                  <ul>{n.got.map((g) => <li key={g}>{g}</li>)}</ul>
                                </div>
                              ) : null}
                              {n.how?.length ? (
                                <div>
                                  <p className="mono">How</p>
                                  <ul>{n.how.map((h) => <li key={h}>{h}</li>)}</ul>
                                </div>
                              ) : null}
                            </div>
                          </details>
                        ) : (
                          <div className="cv-row">{head}</div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </>
            )}

            {notes.length > 0 ? (
              <>
                <h3 className="h3">In our words</h3>
                <div className="notes-grid">
                  {notes.map((n) => (
                    <div key={n.label}>
                      <h4 className="mono">{n.label}</h4>
                      <ul>
                        {n.items.filter((i) => i.trim()).map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              showSlots && (
                <>
                  <h3 className="h3">In our words</h3>
                  <div className="slot">
                    <span className="slot-tag mono">Team D01 writes this part</span>
                    <p className="slot-path">data/weeks.ts → week {week.id} → activities, learnings, challenges, results</p>
                    <div className="sk" style={{ width: "92%" }} />
                    <div className="sk" style={{ width: "84%" }} />
                    <div className="sk" style={{ width: "56%" }} />
                  </div>
                </>
              )
            )}

            {e.link && (
              <div className="callout">
                <div>
                  <p className="mono muted" style={{ margin: 0 }}>
                    {e.link.kicker}
                  </p>
                  <h3 className="h3" style={{ marginTop: 8 }}>
                    {e.link.title}
                  </h3>
                  <p>{e.link.text}</p>
                </div>
                <a href={e.link.href} className="btn btn-quiet" target="_blank" rel="noreferrer">
                  {e.link.cta} <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}

            {project && (
              <div className="callout">
                <div>
                  <p className="mono muted" style={{ margin: 0 }}>
                    The project
                  </p>
                  <h3 className="h3" style={{ marginTop: 8 }}>
                    {project.title}
                  </h3>
                  <p>{project.text}</p>
                </div>
                <Link href={project.href} className="btn btn-quiet">
                  Read the brief <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>

        </div>

        {week.deck && <SlideDeck id={`${week.slug}-deck`} deck={week.deck} />}

        <PhotoStrip
          id={`${week.slug}-photos`}
          title={inline.length ? `More from ${week.label}` : `${week.label} in pictures`}
          photos={rest.map((p) => ({ src: p.src, width: p.width, height: p.height, alt: p.alt, caption: p.caption }))}
          emptyPaths={showSlots && week.photos.length === 0 ? [1, 2, 3].map((n) => `public/images/weeks/${week.slug}/${pad(n)}.jpg`) : []}
        />
      </article>

      {next && (
        <a className={`next${next.photo ? " has-photo" : ""}`} href={next.href} style={next.colour ? ({ "--wk": next.colour } as CSSProperties) : undefined}>
          {next.photo && (
            <div className="next-photo" aria-hidden="true">
              <Image src={next.photo.src} alt="" fill sizes="100vw" quality={70} />
            </div>
          )}
          <div className="wrap next-in">
            <div>
              <div className="next-k mono">
                {next.colour && <span className="swatch" />}
                {next.kicker}
              </div>
              <div className="next-t">{next.title}</div>
              {next.sub && <div className="next-s">{next.sub}</div>}
            </div>
            <span className="next-go" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </span>
          </div>
        </a>
      )}
    </section>
  );
}

export function nextLinkFor(week: JournalWeek | undefined, fallback: NextLink): NextLink {
  if (!week) return fallback;
  return {
    href: `#${week.slug}`,
    kicker: `Next · ${week.label}${week.dateLabel ? ` · ${week.dateLabel}` : ""}`,
    title: week.heading,
    sub: week.headingIsTopic ? week.subtitle : week.topic,
    colour: weekColour(week.id),
    // The next week's opener photo, shown faded behind its title (same rule as the opener: big enough not to blur).
    photo: week.photos[0] && week.photos[0].width >= 1200 ? { src: week.photos[0].src, alt: "" } : undefined,
  };
}

/** One or two photos set between paragraphs. Two photos share one height, each at its own width. */
/** Photos set between paragraphs.
 *  - Two photos sit in an engineering-drawing frame: dimension lines, and a title block
 *    with the caption (or the file name), a drawing number made of the week and photo number.
 *  - One photo is a printed photo taped to the page, tilted a little, with a handwritten caption.
 *    It is never wider than its own pixels, so small slides and screenshots stay sharp. */
function Figure({ photos, week, n, beside }: { photos: JournalPhoto[]; week: JournalWeek; n: number; beside: boolean }) {
  if (photos.length === 1) return <Print photo={photos[0]} week={week} n={n} beside={beside} />;
  const ratios = photos.map((p) => p.width / p.height);
  const sum = ratios.reduce((a, b) => a + b, 0);
  const title = [...new Set(photos.map((p) => p.caption || nameOf(p.src)))].join(" · ");
  const first = week.photos.indexOf(photos[0]) + 1;
  return (
    <figure className="fig fig-dwg">
      <div className="dwg-dimx" aria-hidden="true">
        <span>
          {photos.length} photos{week.dateLabel ? ` · ${week.dateLabel}` : ""}
        </span>
      </div>
      <div className="dwg-dimy" aria-hidden="true">
        <span>{week.label}</span>
      </div>
      <div className="dwg-frame">
        <div className="dwg-row" style={{ aspectRatio: `${sum} / 1` }}>
          {photos.map((p, i) => (
            <button key={p.src} type="button" className="dwg-cell" style={{ flex: `${ratios[i]} 1 0`, "--c": i } as CSSProperties} aria-label={`Open photo: ${p.alt}`} {...zoom(p)}>
              <Image src={p.src} alt={p.alt} fill sizes={`(max-width: 900px) ${Math.round((100 * ratios[i]) / sum)}vw, ${Math.round((880 * ratios[i]) / sum)}px`} />
            </button>
          ))}
        </div>
      </div>
      <figcaption className="dwg-block mono">
        <div className="dwg-title">
          <em>Title</em>
          {title}
        </div>
        <div>
          <em>Dwg no.</em>W{pad(week.id)}-{pad(first)}
        </div>
        <div className="dwg-scale">
          <em>Scale</em>1 : 1
        </div>
        <div>
          <em>Drawn</em>D01
        </div>
      </figcaption>
    </figure>
  );
}

/** beside: a paragraph follows, so the print sits to its right on wide screens. */
function Print({ photo, week, n, beside }: { photo: JournalPhoto; week: JournalWeek; n: number; beside: boolean }) {
  const r = photo.width / photo.height;
  const w = Math.min(photo.width, r > 1.15 ? 560 : r < 0.87 ? 380 : 460);
  const left = n % 2 === 1;
  return (
    <figure className={`fig fig-print ${beside ? "is-beside" : left ? "is-left" : "is-right"}`} style={{ "--w": `${w + 28}px`, "--rot": `${left ? -2 : 2.4}deg` } as CSSProperties}>
      <span className="print-tape" aria-hidden="true" />
      <button type="button" className="print-img" style={{ aspectRatio: `${photo.width} / ${photo.height}` }} aria-label={`Open photo: ${photo.alt}`} {...zoom(photo)}>
        <Image src={photo.src} alt={photo.alt} fill sizes={`(max-width: 700px) 90vw, ${w}px`} />
      </button>
      <figcaption className="print-cap">{photo.caption || `${nameOf(photo.src)}, ${week.label.toLowerCase()}`}</figcaption>
    </figure>
  );
}

/** The round orange sticker at the top of a week; the ring of text turns slowly. */
function Sticker({ id, text }: { id: number; text: string }) {
  return (
    <div className="sticker" aria-hidden="true">
      <svg className="sticker-ring" viewBox="0 0 160 160">
        <defs>
          <path id={`ring-${id}`} d="M80,80 m-63,0 a63,63 0 1,1 126,0 a63,63 0 1,1 -126,0" />
        </defs>
        <text textLength="392" lengthAdjust="spacing">
          <textPath href={`#ring-${id}`}>CPE102 VIEWBOOK · TEAM D01 · KMUTT 2569 · </textPath>
        </text>
      </svg>
      <div className="sticker-in">
        <b>W{pad(id)}</b>
        <span>{text}</span>
      </div>
    </div>
  );
}
