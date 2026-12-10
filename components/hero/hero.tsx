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
 * on top sits a thin layer — topic chips and the 16 weeks on the left, the course in short on the right.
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
          <h1>Sixteen weeks to think like an engineer</h1>
          <div className="blk">
            <h2>[course]</h2>
            <p>
              CPE102 Engineering Exploration, Department of Computer Engineering, KMUTT. Hands-on labs in room CPE 1114,
              6 August to 14 December 2026.
            </p>
          </div>
          <div className="blk opt">
            <h2>[this viewbook]</h2>
            <p>Written by Team D01 for next year&apos;s first-years: what each week taught, the two team projects, and what we made of the course.</p>
          </div>
          <div className="blk opt">
            <h2>[inside]</h2>
            <ul>
              <li>CAD in Onshape</li>
              <li>ESP32</li>
              <li>AI and machine learning</li>
              <li>Chatbots</li>
              <li>C on the POP-168</li>
              <li>Unity games</li>
              <li>Cyber security</li>
              <li>Linux servers</li>
            </ul>
          </div>
          <div className="blk">
            <h2>[start]</h2>
            <a href="#week-01">Week 01 → What Engineers Do?</a>
            <a href="#schedule">Schedule → all 16 weeks</a>
            <a href="#projects">Projects → the robot and the final project</a>
          </div>
        </div>

        <a className="hero-cue mono" href="#course">
          ↓ The course
        </a>
      </div>
    </section>
  );
}
