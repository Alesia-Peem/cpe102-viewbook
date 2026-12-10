import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { getProject, getProjects } from "@/lib/projects";
import { resolveImage } from "@/lib/images";
import { imageSize } from "@/lib/image-size";
import { showSlots } from "@/lib/flags";
import { weekColour } from "@/content/week-colours";
import { WeekDrawing } from "@/components/drawings";
import { PhotoStrip } from "@/components/chapter/photo-strip";
import { SlideDeck } from "@/components/chapter/slide-deck";
import { LiveApp } from "@/components/sections/live-app";
import { getJournalWeeks } from "@/lib/journal";
import path from "node:path";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.ourTitle || p.title, description: p.summary || p.brief[0] };
}

const WEEK: Record<string, number> = { "first-project": 8, "final-project": 13 };
const paragraphs = (t?: string) => (t ?? "").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const others = getProjects().filter((x) => x.slug !== slug);
  const week = WEEK[slug] ?? 8;
  const cover = resolveImage(p.cover, `/images/projects/${slug}/cover`).src;
  const own = paragraphs(p.description);
  // The team's presentation lives with its week (data/weeks.ts → deck); show it here too.
  const deck = getJournalWeeks().find((w) => w.id === week)?.deck;
  const maxScore = Math.max(...(p.scoring ?? []).map((s) => s.points), 1);
  const photos = (p.gallery ?? []).flatMap((g) => {
    if (!g.src) return [];
    const size = imageSize(path.join(process.cwd(), "public", g.src.replace(/^\//, "")));
    return size ? [{ src: g.src, width: size.width, height: size.height, alt: g.alt || g.caption || "Project photo", caption: g.caption }] : [];
  });

  return (
    <article style={{ "--wk": weekColour(week) } as CSSProperties}>
      <header className="page-head">
        <div className="wrap course-grid">
          <div>
            <p className="label mono">
              <span className="swatch" />
              {p.kicker}
            </p>
            <h1 className="page-title">{p.ourTitle || p.title}</h1>
            {p.ourTitle && <p className="lede" style={{ marginTop: 16 }}>{p.title}</p>}
            {p.summary && <p className="lede" style={{ marginTop: 16 }}>{p.summary}</p>}
          </div>
          <div className={`proj-visual${cover ? "" : " draw-still"}`} style={{ alignSelf: "end" }}>
            {cover ? <Image src={cover} alt={p.cover?.alt || p.title} fill sizes="(max-width: 860px) 100vw, 50vw" priority /> : <WeekDrawing week={week} />}
          </div>
        </div>
      </header>

      <section className="sheet" style={{ borderRadius: 0, borderTop: 0 }} aria-label="The brief">
        <div className="wrap sheet-grid">
          <div className="prose">
            <h2 className="h3" style={{ marginTop: 0 }}>
              The brief
            </h2>
            {p.brief.map((b, i) => (
              <p key={i} className={i === 0 ? "lead" : undefined} style={i === 0 ? { marginTop: 20 } : undefined}>
                {b}
              </p>
            ))}

            {p.requirements && p.requirements.length > 0 && (
              <>
                <h2 className="h3">Requirements</h2>
                <ol className="covered">
                  {p.requirements.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ol>
              </>
            )}

            {p.swatches && p.swatches.length > 0 && (
              <>
                <h2 className="h3">The six gemstone colours</h2>
                <div className="gems">
                  {p.swatches.map((s) => (
                    <span className="gem" key={s.name} style={{ "--g": s.hex } as CSSProperties}>
                      <i aria-hidden="true" />
                      {s.name}
                    </span>
                  ))}
                </div>
              </>
            )}

            {p.schedule && p.schedule.length > 0 && (
              <>
                <h2 className="h3">Competition day</h2>
                <ol className="timeline">
                  {p.schedule.map((s, i) => (
                    <li key={i}>
                      <span>{s.label}</span>
                      <span>{s.time}</span>
                    </li>
                  ))}
                </ol>
              </>
            )}

            {p.scoring && p.scoring.length > 0 && (
              <>
                <h2 className="h3">How it is scored</h2>
                <ul className="bars" data-bars="" style={{ marginTop: 20 }}>
                  {p.scoring.map((s) => (
                    <li key={s.label}>
                      <span>
                        {s.label}
                        {s.detail && <small>{s.detail}</small>}
                      </span>
                      <span className="track" aria-hidden="true">
                        <span className="fill" style={{ ["--v" as string]: (s.points / maxScore) * 30 }} />
                      </span>
                      <b>{s.points}</b>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="h3">Our project</h2>
            {own.length ? (
              own.map((t, i) => <p key={i}>{t}</p>)
            ) : (
              showSlots && (
                <div className="slot">
                  <span className="slot-tag mono">Team D01 writes this part</span>
                  <p className="slot-path">data/project.ts → {slug === "first-project" ? "firstProject" : "finalProject"} → title, summary, description</p>
                  <div className="sk" style={{ width: "92%" }} />
                  <div className="sk" style={{ width: "80%" }} />
                  <div className="sk" style={{ width: "50%" }} />
                </div>
              )
            )}
            {p.links && p.links.length > 0 && (
              <p>
                {p.links.map((l) => (
                  <a key={l.href} className="link" href={l.href} target="_blank" rel="noreferrer" style={{ marginRight: 20 }}>
                    {l.label}
                  </a>
                ))}
              </p>
            )}
          </div>

          <aside className="rail" aria-label="Project facts">
            <div className="rail-head mono">
              <span className="swatch" />
              {p.kicker.split(" · ")[0]}
            </div>
            <dl>
              <div>
                <dt className="mono">When</dt>
                <dd>{p.weeks}</dd>
              </div>
              <div>
                <dt className="mono">Team</dt>
                <dd>{p.team}</dd>
              </div>
              <div>
                <dt className="mono">Due</dt>
                <dd>{p.due}</dd>
              </div>
              <div>
                <dt className="mono">Weight</dt>
                <dd>{p.weight}</dd>
              </div>
              {p.milestones?.map((m) => (
                <div key={m.week}>
                  <dt className="mono">{m.week}</dt>
                  <dd>{m.label}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        {p.live && <LiveApp app={p.live} />}

        {deck && <SlideDeck id={`${slug}-deck`} deck={deck} />}

        <PhotoStrip
          id={`${slug}-photos`}
          title="Project photos"
          photos={photos}
          emptyPaths={showSlots && photos.length === 0 ? [1, 2, 3].map((n) => `public/images/projects/${slug}/0${n}.jpg`) : []}
        />
      </section>

      {others.map((o) => (
        <Link key={o.slug} className="next" href={`/projects/${o.slug}`} style={{ "--wk": weekColour(WEEK[o.slug] ?? 16) } as CSSProperties}>
          <div className="wrap next-in">
            <div>
              <div className="next-k mono">
                <span className="swatch" />
                The other project · {o.weeks}
              </div>
              <div className="next-t">{o.ourTitle || o.title}</div>
            </div>
            <span className="next-go" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </div>
        </Link>
      ))}
    </article>
  );
}
