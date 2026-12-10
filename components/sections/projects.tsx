import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/types/content";
import { resolveImage } from "@/lib/images";
import { weekColour } from "@/content/week-colours";
import { WeekDrawing } from "@/components/drawings";

/** Each project's week: its colour on the schedule, and its drawing until it has a photo. */
const WEEK: Record<string, number> = { "first-project": 8, "final-project": 13 };
/** A shorter name for a card, where the course's title is long. */
const SHORT: Record<string, string> = { "first-project": "Gemstone Color Sorting Robots" };
/** Which part of the cover photo stays in view (the robot sits in the top half of its photo). */
const FOCUS: Record<string, string> = { "first-project": "50% 18%" };

/** The two projects as two big cards: a photo filling each one, its name and its headline result. */
export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section className="section" id="projects" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="label mono">The two projects</p>
            <h2 className="h2" id="projects-h">
              A robot before the midterm, a project of our own after it
            </h2>
          </div>
          <p className="lede">Half of the grade comes from these two team projects. Open one for the brief from the course documents and our write-up.</p>
        </div>

        <div className="proj-grid">
          {projects.map((p) => {
            const photo = resolveImage(p.cover, `/images/projects/${p.slug}/cover`).src;
            const week = WEEK[p.slug] ?? 8;
            const r = p.result;
            return (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="proj" style={{ "--wk": weekColour(week) } as CSSProperties}>
                <div className={`proj-visual${photo ? "" : " draw-still"}`}>
                  {photo ? (
                    <Image src={photo} alt="" fill sizes="(max-width: 860px) 100vw, 50vw" style={{ objectPosition: FOCUS[p.slug] ?? "50% 50%" }} />
                  ) : (
                    <WeekDrawing week={week} />
                  )}
                </div>
                <div className="proj-body">
                  <p className="proj-kick mono">
                    <span className="swatch" />
                    {[p.kicker.split(" · ")[0], p.weeks, p.weight.split(" (")[0]].join(" · ")}
                  </p>
                  <h3 className="proj-title">{p.ourTitle || SHORT[p.slug] || p.title}</h3>
                  {r && (
                    <div className="proj-result">
                      <p className="mono">{r.label}</p>
                      <p className="proj-fig num">
                        {/^\d+$/.test(r.value) ? <span data-count={r.value}>{r.value}</span> : r.value}
                        {r.of && <small>{r.of}</small>}
                      </p>
                      <p className="proj-note">{r.note}</p>
                    </div>
                  )}
                  <span className="proj-go">
                    Read the brief
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
