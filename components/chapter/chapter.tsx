import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { JournalWeek } from "@/types/journal";
import { weekColour } from "@/content/week-colours";
import { sessions } from "@/content/schedule";
import { showSlots } from "@/lib/flags";
import { WeekDrawing } from "@/components/drawings";
import { PhotoStrip } from "@/components/chapter/photo-strip";

const pad = (n: number) => String(n).padStart(2, "0");
const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

type NextLink = { href: string; kicker: string; title: string; sub?: string; colour?: string };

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
  const cover = week.photos[0];
  const s = sessions[week.id];
  const e = week.entry;
  const intro = e.introduction.trim();
  const body = paragraphs(e.description);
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
                  <p>{intro}</p>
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
          <div className="prose">
            {intro && <p className="lead">{intro}</p>}
            {body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            {week.covered.length > 0 && (
              <>
                <h3 className="h3">What the class covered</h3>
                <ol className="covered">
                  {week.covered.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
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

          <aside className="rail" aria-label={`${week.label} facts`}>
            <div className="rail-head mono">
              <span className="swatch" />
              {week.label}
              {week.upcoming && <span className="muted">· coming up</span>}
            </div>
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
        </div>

        <PhotoStrip
          id={`${week.slug}-photos`}
          title={`${week.label} in pictures`}
          photos={week.photos.map((p) => ({ src: p.src, width: p.width, height: p.height, alt: p.alt, caption: p.caption }))}
          emptyPaths={showSlots && week.photos.length === 0 ? [1, 2, 3].map((n) => `public/images/weeks/${week.slug}/${pad(n)}.jpg`) : []}
        />
      </article>

      {next && (
        <a className="next" href={next.href} style={next.colour ? ({ "--wk": next.colour } as CSSProperties) : undefined}>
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
  };
}
