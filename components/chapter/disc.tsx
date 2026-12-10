/**
 * DISC, the four personality types from the Week 2 slides (p27–28), drawn in the same
 * engineering-drawing frame as the photo pairs and laid out like the slide: task focus on the
 * left, people focus on the right, active on top, reflective below.
 * Placed in a week's description with a line on its own: [disc]. "[disc D Gray D, I Orange D]"
 * marks types in orange, each with a label (here: the type each of our houses presented).
 */
const TYPES = [
  { k: "D", name: "Dominant", nick: "Powerful", words: "Direct, decisive, drives for results", motto: "Get it done!" },
  { k: "I", name: "Influential", nick: "Popular", words: "Interactive, inspiring, influential", motto: "Let's make it fun!" },
  { k: "C", name: "Compliant", nick: "Perfect", words: "Careful, correct, competent, compliant", motto: "Let's do it right!" },
  { k: "S", name: "Steady", nick: "Peaceful", words: "Stable, supportive, sincere, secure", motto: "Let's do it together!" },
];

export function DiscChart({ mine = {}, weekId }: { mine?: Record<string, string>; weekId: number }) {
  return (
    <figure className="fig fig-dwg disc">
      <div className="dwg-dimx" aria-hidden="true">
        <span>Task focus ← · → People focus</span>
      </div>
      <div className="dwg-dimy" aria-hidden="true">
        <span>Reflective ← · → Active</span>
      </div>
      <div className="dwg-frame">
        <ul className="disc-grid" aria-label="The four DISC types">
          {TYPES.map((t) => (
            <li key={t.k} className={`disc-q${mine[t.k] ? " is-mine" : ""}`}>
              <span className="disc-letter" aria-hidden="true">
                {t.k}
              </span>
              <p className="disc-name mono">
                {t.name} · {t.nick}
                {mine[t.k] && <b> · {mine[t.k]}</b>}
              </p>
              <p className="disc-motto">“{t.motto}”</p>
              <p className="disc-words">{t.words}</p>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="dwg-block mono">
        <div className="dwg-title">
          <em>Title</em>
          DISC · different people, better teams
        </div>
        <div>
          <em>Dwg no.</em>W{String(weekId).padStart(2, "0")}-DISC
        </div>
        <div className="dwg-scale">
          <em>Source</em>Slides p27
        </div>
        <div>
          <em>Drawn</em>D01
        </div>
      </figcaption>
    </figure>
  );
}
