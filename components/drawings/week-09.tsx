/** Week 09 — Midterm Exams, "The Three Challenges": three checkpoints ticked off along a rising path. */
export default function Week09Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="Three numbered checkpoints on a rising path, ticked off one after another, with a note that final project teams are formed this week."
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* caption */}
        <g className="fade" style={{ "--t": 0 } as React.CSSProperties}>
          <text x="48" y="60" fill="var(--line-1)">THE THREE CHALLENGES</text>
          <text x="48" y="82" fill="var(--line-2)">MIDTERM · 8–9 OCT 2026</text>
        </g>

        {/* the path between checkpoints */}
        <g stroke="var(--line-2)" strokeWidth="2">
          <circle className="ln" pathLength="1" cx="48" cy="312" r="4" style={{ "--t": 0.1 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M52 312 H120" style={{ "--t": 0.15 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M192 312 H246 Q258 312 258 300 V260 Q258 248 270 248 H324" style={{ "--t": 0.6 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M396 248 H450 Q462 248 462 236 V196 Q462 184 474 184 H528" style={{ "--t": 1.1 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M600 184 H670 M662 177 L670 184 L662 191" style={{ "--t": 1.6 } as React.CSSProperties} />
        </g>

        {/* checkpoints 1, 2, 3 */}
        <g stroke="var(--line-1)" strokeWidth="2">
          <rect className="ln" pathLength="1" x="120" y="276" width="72" height="72" rx="4" style={{ "--t": 0.3 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M149 237 L157 230 V262 M149 262 H165" style={{ "--t": 0.45 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="324" y="212" width="72" height="72" rx="4" style={{ "--t": 0.8 } as React.CSSProperties} />
          <path
            className="ln"
            pathLength="1"
            d="M351 173 C351 168 355 166 360 166 C365 166 369 169 369 174 C369 182 351 188 351 198 H369"
            style={{ "--t": 0.95 } as React.CSSProperties}
          />
          <rect className="ln" pathLength="1" x="528" y="148" width="72" height="72" rx="4" style={{ "--t": 1.3 } as React.CSSProperties} />
          <path
            className="ln"
            pathLength="1"
            d="M555 102 H573 L563 115 C569 115 573 119 573 124 C573 130 569 134 563 134 C559 134 556 132 555 129"
            style={{ "--t": 1.45 } as React.CSSProperties}
          />
        </g>

        {/* highlight: the checks, in sequence */}
        <g stroke="var(--wk)" strokeWidth="2">
          <path className="ln" pathLength="1" d="M138 313 L150 325 L174 299" style={{ "--t": 1.9 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M342 249 L354 261 L378 235" style={{ "--t": 2.3 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M546 185 L558 197 L582 171" style={{ "--t": 2.7 } as React.CSSProperties} />
        </g>

        {/* note: the second half begins */}
        <path className="clip" d="M472 340 H672" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 3.0 } as React.CSSProperties} />
        <g className="fade" fill="var(--line-2)" textAnchor="end" style={{ "--t": 3.2 } as React.CSSProperties}>
          <text x="672" y="364">FINAL PROJECT TEAMS FORMED</text>
          <text x="672" y="386">3–4 STUDENTS PER TEAM</text>
        </g>
      </g>
    </svg>
  );
}
