import type { CSSProperties } from "react";
import type { JournalWeek } from "@/types/journal";

const pad = (n: number) => String(n).padStart(2, "0");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const short = (iso?: string) => {
  if (!iso) return "";
  const [, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]}`;
};

/** The big moments of the semester. Every other week is a plain tick on the line. */
const MOMENTS: Record<number, string> = {
  1: "First class",
  8: "Robot competition",
  9: "Midterm exam",
  10: "Game Jam #40",
  13: "Progress talk",
  14: "Game Day",
  15: "Final exam",
};

/** After week 15: the Final Project poster day (content/projects/final-project.mdx). */
const POSTER = { date: "2026-12-14", label: "Poster day", href: "/projects/final-project" };

type Stop = { key: string; num: string; href: string; label?: string; date: string; upcoming: boolean };

/** One line across the semester: a tick per week, a labelled dot for each big moment. */
export function SemesterTimeline({ weeks }: { weeks: JournalWeek[] }) {
  const stops: Stop[] = [
    ...weeks.map((w) => ({
      key: w.slug,
      num: pad(w.id),
      href: `#${w.slug}`,
      label: MOMENTS[w.id],
      date: short(w.date),
      upcoming: w.upcoming,
    })),
    {
      key: "poster",
      num: "",
      href: POSTER.href,
      label: POSTER.label,
      date: short(POSTER.date),
      upcoming: new Date(`${POSTER.date}T23:59:59+07:00`) > new Date(),
    },
  ];
  const n = stops.length;
  const lastDone = stops.reduce((acc, s, i) => (s.upcoming ? acc : i), 0);
  const next = stops.findIndex((s) => s.upcoming && s.label);
  let side = 0;

  return (
    <div className="tl" data-bars="" style={{ "--n": n, "--done": lastDone / (n - 1) } as CSSProperties}>
      <ol className="tl-track">
        {stops.map((s, i) => {
          const cls = ["tl-stop"];
          if (s.label) cls.push("is-moment", side++ % 2 === 0 ? "is-below" : "is-above");
          if (s.upcoming) cls.push("is-upcoming");
          if (i === next) cls.push("is-next");
          if (i === 0) cls.push("is-first");
          if (i === n - 1) cls.push("is-last");
          const when = `${s.num ? `W${s.num} · ` : ""}${s.date}`;
          return (
            <li key={s.key} className={cls.join(" ")} style={{ "--i": i } as CSSProperties}>
              <a href={s.href} aria-label={`${s.label ?? `Week ${s.num}`}, ${when}${s.upcoming ? ", coming up" : ""}`}>
                {!s.label && <span className="tl-num mono num">{s.num}</span>}
                <span className="tl-dot" aria-hidden="true" />
                {s.label && (
                  <span className="tl-label">
                    <b>{s.label}</b>
                    <span className="mono num">{when}</span>
                    {s.upcoming && <span className="tl-soon mono">Coming up</span>}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
