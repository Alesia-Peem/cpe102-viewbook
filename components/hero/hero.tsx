import Image from "next/image";
import type { CSSProperties } from "react";
import type { JournalWeek } from "@/types/journal";
import { weekColour } from "@/content/week-colours";
import { tagOrder, weekTags } from "@/content/schedule";
import { WeekDrawing } from "@/components/drawings";
import { HeroCanvas } from "@/components/hero/hero-canvas";
import { HeroWeeks } from "@/components/hero/hero-weeks";

const surname = (name?: string) => name?.split(",")[0].trim().split(" ").pop() ?? "";

/**
 * First screen: the particle Spacer (the Week 3 part) fills the screen and follows the cursor;
 * on top sits a thin layer — topic chips and the 15 weeks on the left, the course in short on the right.
 */
export function Hero({ weeks }: { weeks: JournalWeek[] }) {
  return (
    <section className="hero" aria-label="CPE102 Viewbook">
      <div className="hero-fallback draw-still" aria-hidden="true">
        <WeekDrawing week={3} />
      </div>
      <HeroCanvas />

      <div className="hero-ui">
        <HeroWeeks tags={tagOrder}>
          {weeks.map((w, i) => {
            const cover = w.photos[0];
            const right = [w.dateLabel?.replace(/ 2026$/, ""), surname(w.instructor) || (w.guest ? "Guest lecture" : "")]
              .filter(Boolean)
              .join("\n");
            return (
              <a
                key={w.slug}
                href={`#${w.slug}`}
                className="wcard"
                data-tags={(weekTags[w.id] ?? []).join(",")}
                style={{ "--wk": weekColour(w.id) } as CSSProperties}
              >
                <div className="wcard-thumb draw-still">
                  {cover ? (
                    <Image src={cover.src} alt="" fill sizes="320px" loading={i < 2 ? "eager" : "lazy"} />
                  ) : (
                    <WeekDrawing week={w.id} />
                  )}
                </div>
                <div className="wcard-meta">
                  <span>
                    <span className="wcard-num">
                      <span className="swatch" />
                      {w.label}
                    </span>
                    {"\n"}
                    {w.heading}
                  </span>
                  <span>{right}</span>
                </div>
              </a>
            );
          })}
        </HeroWeeks>

        <div className="hero-about">
          <p className="hero-kick mono">CPE102 · KMUTT · Semester 1/2569</p>
          <h1>
            Fifteen weeks to think like an <em>engineer</em>
          </h1>
          <p className="hero-lede">
            Engineering Exploration, written up week by week by Team D01 for next year&apos;s freshies: what each week
            taught, the robot, ResearchPilot, and what we made of it all.
          </p>
          <dl className="hero-facts mono">
            <div>
              <dt>When</dt>
              <dd>6 Aug – 11 Dec 2026</dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>Lab room CPE 1114</dd>
            </div>
            <div>
              <dt>Inside</dt>
              <dd>15 weeks · 2 projects</dd>
            </div>
          </dl>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#week-01">
              Start with Week 01
            </a>
            <a className="btn btn-quiet" href="#schedule">
              All 15 weeks
            </a>
          </div>
        </div>
        <a className="hero-cue mono" href="#course">
          ↓ The course
        </a>
      </div>
    </section>
  );
}
