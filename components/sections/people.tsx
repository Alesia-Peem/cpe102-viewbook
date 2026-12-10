import Image from "next/image";
import { site } from "@/content/site";
import { resolveImage } from "@/lib/images";
import { showSlots } from "@/lib/flags";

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
          <div className="reflect">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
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
