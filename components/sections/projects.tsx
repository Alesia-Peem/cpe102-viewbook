import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/types/content";
import { resolveImage } from "@/lib/images";
import { weekColour } from "@/content/week-colours";
import { WeekDrawing } from "@/components/drawings";

/** Which week's drawing stands in for a project until it has a cover photo. */
const DRAWING: Record<string, number> = { "first-project": 8, "final-project": 16 };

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
          <p className="lede">Half of the grade comes from these two team projects. The briefs below are from the course documents.</p>
        </div>

        <div className="proj-grid">
          {projects.map((p) => {
            const cover = resolveImage(p.cover, `/images/projects/${p.slug}/cover`).src;
            const week = DRAWING[p.slug];
            return (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="proj" style={{ "--wk": weekColour(week) } as CSSProperties}>
                <div className={`proj-visual${cover ? "" : " draw-still"}`}>
                  {cover ? <Image src={cover} alt="" fill sizes="(max-width: 860px) 100vw, 60vw" /> : <WeekDrawing week={week} />}
                </div>
                <div className="proj-body">
                  <p className="mono muted" style={{ margin: 0 }}>
                    {p.kicker}
                  </p>
                  <h3 className="h3">{p.ourTitle || p.title}</h3>
                  {p.brief[0] && <p style={{ margin: 0, color: "var(--t2)", fontSize: 15 }}>{p.brief[0]}</p>}
                  <dl className="proj-facts">
                    <div>
                      <dt className="mono">When</dt>
                      <dd>{p.weeks}</dd>
                    </div>
                    <div>
                      <dt className="mono">Team</dt>
                      <dd>{p.team}</dd>
                    </div>
                    <div>
                      <dt className="mono">Weight</dt>
                      <dd>{p.weight.split(" (")[0]}</dd>
                    </div>
                    <div>
                      <dt className="mono">Due</dt>
                      <dd>{p.due}</dd>
                    </div>
                  </dl>
                  <span className="proj-go arrow-link">
                    Read the brief <span aria-hidden="true">→</span>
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
