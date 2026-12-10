import Image from "next/image";
import type { CSSProperties } from "react";
import type { JournalWeek } from "@/types/journal";
import { weekColour } from "@/content/week-colours";
import { SemesterTimeline } from "@/components/sections/timeline";
import { SchedulePeek } from "@/components/sections/schedule-peek";

const pad = (n: number) => String(n).padStart(2, "0");

const PHASES = [
  { from: 1, to: 8, title: "An Integrated Project", note: "Weeks 01–08 · the First Project" },
  { from: 9, to: 9, title: "Midterm", note: "Week 09 · the second project's teams form" },
  { from: 10, to: 15, title: "The Class Project", note: "Weeks 10–15 · the Final Project" },
];

/** The official class schedule, re-set as a table: each row opens that week's chapter.
 *  With a mouse, pointing at a row shows that week's first photo floating beside the pointer. */
export function ScheduleSection({ weeks }: { weeks: JournalWeek[] }) {
  return (
    <section className="section" id="schedule" aria-labelledby="schedule-h">
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="label mono">Class schedule</p>
            <h2 className="h2" id="schedule-h">
              Fifteen weeks, one topic each
            </h2>
          </div>
          <p className="lede">
            From the syllabus&apos;s class schedule for 2026. The small square is each week&apos;s colour on that schedule. Pick a week to open it.
          </p>
        </div>

        <SemesterTimeline weeks={weeks} />

        <div className="sched">
          {PHASES.map((ph) => (
            <div key={ph.title}>
              <div className="sched-phase mono">
                <span>{ph.title}</span>
                <span>{ph.note}</span>
              </div>
              {weeks
                .filter((w) => w.id >= ph.from && w.id <= ph.to)
                .map((w) => (
                  <a key={w.slug} href={`#${w.slug}`} className="sched-row" style={{ "--wk": weekColour(w.id) } as CSSProperties}>
                    <span className="sched-wk mono num">
                      <span className="swatch" />
                      {pad(w.id)}
                    </span>
                    <span className="sched-cell sched-date mono">{w.dateLabel}</span>
                    <span className="sched-topic">
                      <b>{w.topic}</b>
                      {w.subtitle && <span>{w.subtitle}</span>}
                    </span>
                    <span className="sched-cell sched-inst">{w.instructor ?? w.guest ?? ""}</span>
                    <span className="sched-cell sched-due">{w.deliverable ?? ""}</span>
                    {w.photos[0] && (
                      <span className="sched-peek" aria-hidden="true">
                        <Image src={w.photos[0].src} alt="" fill sizes="300px" quality={70} />
                      </span>
                    )}
                  </a>
                ))}
              {ph.from === 9 && <div className="sched-break mono">Midterm exam period</div>}
            </div>
          ))}
        </div>
        <SchedulePeek />
      </div>
    </section>
  );
}
