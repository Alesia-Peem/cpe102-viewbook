import { course } from "@/content/course";
import { site } from "@/content/site";
import { showSlots } from "@/lib/flags";

/** What the course is, in the syllabus's words and ours, with the numbers that frame it. */
export function CourseSection() {
  const own = site.about.paragraphs.filter((p) => p.trim());
  return (
    <section className="section" id="course" aria-labelledby="course-h">
      <div className="wrap">
        <div className="course-grid">
          <div>
            <p className="label mono">The course</p>
            <h2 className="h2" id="course-h">
              What is Engineering Exploration?
            </h2>
          </div>
          <div>
            <blockquote className="quote-syl">
              {course.description}
              <cite className="mono">Course description · {site.courseCode} syllabus 2026</cite>
            </blockquote>
            {own.length > 0 ? (
              <div className="own-words">
                {own.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            ) : (
              showSlots && (
                <div className="slot">
                  <span className="slot-tag mono">The course in our own words</span>
                  <p className="slot-path">data/project.ts → about.paragraphs</p>
                  <div className="sk" style={{ width: "90%" }} />
                  <div className="sk" style={{ width: "70%" }} />
                </div>
              )
            )}
          </div>
        </div>

        <div className="facts">
          <div className="fact">
            <b data-count="16">16</b>
            <span className="mono">Weeks · 6 Aug – 14 Dec 2026</span>
          </div>
          <div className="fact">
            <b data-count="2">2</b>
            <span className="mono">Team projects</span>
          </div>
          <div className="fact">
            <b data-count={course.instructors.length}>{course.instructors.length}</b>
            <span className="mono">Instructors, plus guest lecturers</span>
          </div>
          <div className="fact">
            <b data-count="1114">1114</b>
            <span className="mono">The lab room</span>
          </div>
        </div>

        <div className="course-more">
          <div>
            <h3 className="mono">Who teaches it</h3>
            <ul className="plain-list">
              {course.instructors.map((i) => (
                <li key={i.name}>{i.name}</li>
              ))}
            </ul>
            <h3 className="mono" style={{ marginTop: 32 }}>
              Textbook
            </h3>
            <ul className="plain-list">
              <li>{course.textbook}</li>
            </ul>
          </div>
          <div>
            <h3 className="mono">How the grade is made</h3>
            <ul className="bars" data-bars="">
              {course.grading.map((g) => (
                <li key={g.label} className={"isViewbook" in g && g.isViewbook ? "key" : undefined}>
                  <span>
                    {g.label}
                    {g.parts && <small>{g.parts}</small>}
                  </span>
                  <span className="track" aria-hidden="true">
                    <span className="fill" style={{ ["--v" as string]: g.weight }} />
                  </span>
                  <b>{g.weight}%</b>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mono">What you should be able to do</h3>
            <ol className="num-list">
              {course.learningOutcomes.map((o) => (
                <li key={o}>{o.replace(/\.$/, "")}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
