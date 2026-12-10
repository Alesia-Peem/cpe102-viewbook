import Image from "next/image";
import { site } from "@/content/site";
import { resolveImage } from "@/lib/images";
import { showSlots } from "@/lib/flags";

/** The four things the reflection's first line names, each with a real photo from that week. */
const BUILT = [
  { week: "Week 08", title: "A robot in the arena", href: "#week-08", src: "/images/weeks/week-08/19-robot.jpg", alt: "Orange D's robot, held up in Week 8" },
  { week: "Week 10", title: "A game on itch.io", href: "#week-10", src: "/images/weeks/week-10/06-our-game.jpg", alt: "Our game jam game, Don't Be Late to CPE 1114" },
  { week: "Week 12", title: "A web server on Kali Linux", href: "#week-12", src: "/images/weeks/week-12/08-student-pets.jpg", alt: "The Student Pets web app on our own server" },
  { week: "Weeks 9-14", title: "ResearchPilot", href: "/projects/final-project", src: "/images/weeks/week-13/deck/01.jpg", alt: "ResearchPilot's title slide" },
];

/** "Our attitude towards the course" — required by the Viewbook brief. Hidden until written (except while developing). */
export function ReflectionSection() {
  const paragraphs = site.reflection.paragraphs.filter((p) => p.trim());
  if (!paragraphs.length && !showSlots) return null;
  return (
    <section className="section" id="reflection" aria-labelledby="reflection-h">
      <div className="wrap">
        <p className="label mono">Reflection</p>
        <h2 className="h2" id="reflection-h" style={{ marginBottom: 48 }}>
          {site.reflection.title}
        </h2>
        {paragraphs.length ? (
          <div className="reflect-grid">
            <div className="reflect">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <aside className="built" aria-label="What we built">
              <p className="label mono">What we built</p>
              <ul>
                {BUILT.map((b) => (
                  <li key={b.href}>
                    <a href={b.href}>
                      <span className="built-img">
                        <Image src={b.src} alt={b.alt} fill sizes="(max-width: 860px) 50vw, 200px" />
                      </span>
                      <span className="built-wk mono">{b.week}</span>
                      <span className="built-t">{b.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        ) : (
          <div className="slot" style={{ maxWidth: 920 }}>
            <span className="slot-tag mono">Team D01 writes this part</span>
            <p className="slot-path">data/project.ts → reflection.paragraphs</p>
            <div className="sk" style={{ width: "96%", height: 16 }} />
            <div className="sk" style={{ width: "88%", height: 16 }} />
            <div className="sk" style={{ width: "60%", height: 16 }} />
          </div>
        )}
      </div>
    </section>
  );
}

/** Team D01: names, student IDs, what each of us owned in ResearchPilot, and portraits in black and
 *  white that turn to colour on hover (or a tap, on phones: see components/motion/page-motion.tsx). */
export function TeamSection() {
  const members = site.team.members.map((m, i) => ({
    ...m,
    photo: resolveImage(m.photo, `/images/team/member-${i + 1}`).src,
  }));
  const named = members.filter((m) => m.name?.trim());
  const list = named.length ? named : showSlots ? members : [];
  if (!list.length) return null;
  return (
    <section className="section" id="team" aria-labelledby="team-h">
      <div className="wrap">
        <div className="head-split">
          <div>
            <p className="label mono">The team</p>
            <h2 className="h2" id="team-h">
              {site.groupName}
            </h2>
          </div>
          <p className="lede">The {list.length} of us who wrote this viewbook and built ResearchPilot, each owning one part of it.</p>
        </div>
        <div className="team">
          {list.map((m, i) => (
            <figure className="member" key={i} style={{ margin: 0 }}>
              <div className="member-photo">
                {m.photo ? (
                  <Image src={m.photo} alt={m.name || `Team member ${i + 1}`} width={480} height={600} sizes="(max-width: 860px) 50vw, 25vw" />
                ) : (
                  showSlots && (
                    <div className="shot-empty" style={{ height: "100%", aspectRatio: "auto", border: 0 }}>
                      <span className="mono">public/images/team/member-{i + 1}.jpg</span>
                    </div>
                  )
                )}
              </div>
              {m.name?.trim() ? (
                <>
                  <h3>{m.name}</h3>
                  {m.detail && <p className="mono">{m.detail}</p>}
                  {m.role && (
                    <p className="member-role">
                      <span className="mono">ResearchPilot</span>
                      {m.role}
                    </p>
                  )}
                </>
              ) : (
                <p className="slot-path" style={{ marginTop: 16 }}>
                  data/project.ts → team[{i}]
                </p>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
