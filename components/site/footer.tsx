import Link from "next/link";
import { course } from "@/content/course";
import { site } from "@/content/site";
import { BrandMark, type NavWeek } from "@/components/site/header";

const pad = (n: number) => String(n).padStart(2, "0");

export function SiteFooter({ weeks }: { weeks: NavWeek[] }) {
  const half = Math.ceil(weeks.length / 2);
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" className="brand" aria-label="CPE102 Viewbook, home">
              <BrandMark className="brand-mark" />
              <span className="brand-name">CPE102 Viewbook</span>
            </Link>
            <p>
              {site.courseCode} {site.courseName}, {course.department}, {course.university}. {course.semester}. Written by{" "}
              {site.groupName} for next year&apos;s students.
            </p>
          </div>
          {[weeks.slice(0, half), weeks.slice(half)].map((col, i) => (
            <div key={i}>
              <p className="mono">{i === 0 ? "Weeks 01–08" : "Weeks 09–16"}</p>
              <ul>
                {col.map((w) => (
                  <li key={w.n}>
                    <a href={`/#${w.slug}`}>
                      <span className="num">{pad(w.n)}</span> · {w.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="foot-base mono">
          <span>{site.groupName} · KMUTT CPE</span>
          <span>Lab room {course.labRoom}</span>
        </div>
      </div>
    </footer>
  );
}
