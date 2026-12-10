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
              <p className="mono">{i === 0 ? "Weeks 01–08" : "Weeks 09–15"}</p>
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
      </div>
      {/* The ending: a huge CPE102 outline that fills in, bottom up, as you reach it
          (components/motion/page-motion.tsx sets --fill). */}
      <div className="foot-mark" aria-hidden="true">
        <FootMark className="foot-out" />
        <div className="foot-fill">
          <FootMark />
        </div>
        <i className="foot-scan" />
      </div>
      <div className="wrap foot-base mono">
        <span>{site.groupName} · KMUTT CPE</span>
        <span>Lab room {course.labRoom}</span>
        <a href="#top" className="foot-top">
          Back to top
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </a>
      </div>
    </footer>
  );
}

/** "CPE102", stretched to exactly the width of its box. */
function FootMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1000 200">
      <text x="0" y="196" textLength="1000" lengthAdjust="spacing">
        CPE102
      </text>
    </svg>
  );
}
