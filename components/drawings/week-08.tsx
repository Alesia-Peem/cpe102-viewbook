/** Week 08 — The First Project Competition: a top-down plan of the mineral yard — a two-wheel robot, a pile of gemstones and six colour areas — with the 5-minute rounds. */
export default function Week08Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="Top-down plan of the competition field: a two-wheel robot drives to a pile of gemstones and carries one to one of six coloured target areas, beside a 5:00 round timer and the three rounds — manual, autonomous and the team's choice."
    >
      <text className="fade" x="40" y="44" fill="var(--line-2)" style={{ "--t": 0 } as React.CSSProperties}>
        CPE RARE EARTH MINERAL YARD
      </text>
      {/* outlines are open paths from mid-edge with a 2 px overlap, so no seam shows at the start point */}
      <path className="ln" pathLength="1" d="M248 56H452A4 4 0 0 1 456 60V400A4 4 0 0 1 452 404H44A4 4 0 0 1 40 400V60A4 4 0 0 1 44 56H250" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.1 } as React.CSSProperties} />

      {/* the six gemstone colour areas (official colours, printed tone) */}
      <rect className="clip" x="52" y="68" width="120" height="60" fill="#8B6CCB" style={{ "--t": 0.6 } as React.CSSProperties} />
      <rect className="clip" x="188" y="68" width="120" height="60" fill="#4DB6C4" style={{ "--t": 0.7 } as React.CSSProperties} />
      <rect className="clip" x="324" y="68" width="120" height="60" fill="#A8344E" style={{ "--t": 0.8 } as React.CSSProperties} />
      <rect className="clip" x="52" y="332" width="120" height="60" fill="#D69A2D" style={{ "--t": 0.9 } as React.CSSProperties} />
      <rect className="clip" x="188" y="332" width="120" height="60" fill="#3D8EC4" style={{ "--t": 1 } as React.CSSProperties} />
      <rect className="clip" x="324" y="332" width="120" height="60" fill="#8AAE3C" style={{ "--t": 1.1 } as React.CSSProperties} />

      {/* the pile of gemstones */}
      <path
        className="fade"
        d="M282 207l6 3.5v7l-6 3.5-6-3.5v-7zM300 199l6 3.5v7l-6 3.5-6-3.5v-7zM318 211l6 3.5v7l-6 3.5-6-3.5v-7zM292 225l6 3.5v7l-6 3.5-6-3.5v-7zM312 229l6 3.5v7l-6 3.5-6-3.5v-7zM276 233l6 3.5v7l-6 3.5-6-3.5v-7zM330 225l6 3.5v7l-6 3.5-6-3.5v-7zM300 245l6 3.5v7l-6 3.5-6-3.5v-7z"
        stroke="var(--line-2)"
        strokeWidth="1"
        strokeLinejoin="round"
        style={{ "--t": 1.4 } as React.CSSProperties}
      />

      {/* two-wheel robot base */}
      <g stroke="var(--line-1)" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M148 208H162A8 8 0 0 1 170 216V244A8 8 0 0 1 162 252H134A8 8 0 0 1 126 244V216A8 8 0 0 1 134 208H150" strokeWidth="2" style={{ "--t": 1.7 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M146 196H158A2 2 0 0 1 160 198V203A2 2 0 0 1 158 205H134A2 2 0 0 1 132 203V198A2 2 0 0 1 134 196H148" strokeWidth="1" style={{ "--t": 1.9 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M146 255H158A2 2 0 0 1 160 257V262A2 2 0 0 1 158 264H134A2 2 0 0 1 132 262V257A2 2 0 0 1 134 255H148" strokeWidth="1" style={{ "--t": 1.9 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M170 216h14v28h-14" strokeWidth="1" style={{ "--t": 2 } as React.CSSProperties} />
      </g>
      <g className="fade" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 2 } as React.CSSProperties}>
        <rect x="142" y="220" width="20" height="20" rx="1" />
        <circle cx="134" cy="230" r="3" />
      </g>

      {/* the drive: to the pile, then to a colour area */}
      <path className="clip" d="M192 230H262M318 206C334 178 352 152 380 136" stroke="var(--line-2)" strokeWidth="1" strokeDasharray="4 5" style={{ "--t": 2.3 } as React.CSSProperties} />
      <path className="fade" d="M371 136.7L380 136L374.8 143.3" stroke="var(--line-2)" strokeWidth="1" strokeLinejoin="round" style={{ "--t": 2.9 } as React.CSSProperties} />

      {/* the round */}
      <g className="fade" style={{ "--t": 2.6 } as React.CSSProperties}>
        <text x="484" y="80" fill="var(--line-2)">ROUND</text>
        <text x="484" y="128" fill="var(--line-1)" style={{ fontSize: 44 }}>5:00</text>
        <path d="M484 146H680" stroke="var(--line-3)" strokeWidth="1" />
      </g>
      <g fill="var(--line-2)">
        <text className="fade" x="484" y="172" style={{ "--t": 3 } as React.CSSProperties}>R1 MANUAL</text>
        <text className="fade" x="484" y="196" style={{ "--t": 3.1 } as React.CSSProperties}>R2 AUTONOMOUS ×5</text>
        <text className="fade" x="484" y="220" style={{ "--t": 3.2 } as React.CSSProperties}>R3 TEAM’S CHOICE</text>
      </g>
      <path className="clip" d="M484 240H680" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 3.3 } as React.CSSProperties} />

      {/* key: the six official gemstone colours */}
      <g fill="var(--line-2)">
        <g className="fade" style={{ "--t": 3.4 } as React.CSSProperties}>
          <rect x="484" y="258" width="12" height="12" fill="#8B6CCB" />
          <text x="506" y="268">IRIDESCENT VIOLET</text>
        </g>
        <g className="fade" style={{ "--t": 3.5 } as React.CSSProperties}>
          <rect x="484" y="282" width="12" height="12" fill="#4DB6C4" />
          <text x="506" y="292">NEON CYAN</text>
        </g>
        <g className="fade" style={{ "--t": 3.6 } as React.CSSProperties}>
          <rect x="484" y="306" width="12" height="12" fill="#A8344E" />
          <text x="506" y="316">DEEP CRIMSON</text>
        </g>
        <g className="fade" style={{ "--t": 3.7 } as React.CSSProperties}>
          <rect x="484" y="330" width="12" height="12" fill="#D69A2D" />
          <text x="506" y="340">MARIGOLD ACCENT</text>
        </g>
        <g className="fade" style={{ "--t": 3.8 } as React.CSSProperties}>
          <rect x="484" y="354" width="12" height="12" fill="#3D8EC4" />
          <text x="506" y="364">DEEP SKY BLUE</text>
        </g>
        <g className="fade" style={{ "--t": 3.9 } as React.CSSProperties}>
          <rect x="484" y="378" width="12" height="12" fill="#8AAE3C" />
          <text x="506" y="388">LIME GREEN</text>
        </g>
      </g>
    </svg>
  );
}
