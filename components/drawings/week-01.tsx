/** Week 01 — What Engineers Do? (Class Introduction): the design-and-analysis loop, then grouping for the First Project. */
export default function Week01Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="A flow diagram of engineering design and analysis — define, design, analyse, build and test, looping back to the start — above six colour-house squares being grouped for the First Project."
    >
      <text className="fade" x="40" y="52" fill="var(--line-2)" style={{ "--t": 0 } as React.CSSProperties}>
        ELEMENTS OF ENGINEERING DESIGN AND ANALYSIS
      </text>

      {/* the four steps */}
      <g stroke="var(--line-1)" strokeWidth="2" strokeLinejoin="round">
        {/* outlines are open paths that start mid-edge and overlap 2 px, so no seam shows at the start point */}
        <path className="ln" pathLength="1" d="M100 104H154A6 6 0 0 1 160 110V154A6 6 0 0 1 154 160H46A6 6 0 0 1 40 154V110A6 6 0 0 1 46 104H102" style={{ "--t": 0.2 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M272 104H326A6 6 0 0 1 332 110V154A6 6 0 0 1 326 160H218A6 6 0 0 1 212 154V110A6 6 0 0 1 218 104H274" style={{ "--t": 0.5 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M444 104H498A6 6 0 0 1 504 110V154A6 6 0 0 1 498 160H390A6 6 0 0 1 384 154V110A6 6 0 0 1 390 104H446" style={{ "--t": 0.8 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M618 104H674A6 6 0 0 1 680 110V154A6 6 0 0 1 674 160H562A6 6 0 0 1 556 154V110A6 6 0 0 1 562 104H620" style={{ "--t": 1.1 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M162 132H209L201 127L209 132L201 137" style={{ "--t": 0.45 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M334 132H381L373 127L381 132L373 137" style={{ "--t": 0.75 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M506 132H553L545 127L553 132L545 137" style={{ "--t": 1.05 } as React.CSSProperties} />
      </g>
      <g fill="var(--line-2)" textAnchor="middle">
        <text className="fade" x="100" y="136" style={{ "--t": 0.5 } as React.CSSProperties}>DEFINE</text>
        <text className="fade" x="272" y="136" style={{ "--t": 0.8 } as React.CSSProperties}>DESIGN</text>
        <text className="fade" x="444" y="136" style={{ "--t": 1.1 } as React.CSSProperties}>ANALYSE</text>
        <text className="fade" x="618" y="136" style={{ "--t": 1.4 } as React.CSSProperties}>BUILD + TEST</text>
      </g>

      {/* analysis feeds back into design */}
      <g stroke="var(--line-2)" strokeWidth="1" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M444 102V80H272V101" style={{ "--t": 1.6 } as React.CSSProperties} />
        <path className="fade" d="M267 93L272 101L277 93" style={{ "--t": 2.3 } as React.CSSProperties} />
      </g>

      {/* highlight: the loop back to the start */}
      <path
        className="ln"
        pathLength="1"
        d="M618 162V212H100V163L94 173L100 163L106 173"
        stroke="var(--wk)"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ "--t": 2 } as React.CSSProperties}
      />

      {/* grouping for the First Project */}
      <path className="clip" d="M40 262H680" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 2.4 } as React.CSSProperties} />
      <text className="fade" x="40" y="302" fill="var(--line-2)" style={{ "--t": 2.6 } as React.CSSProperties}>
        GROUPING FOR THE FIRST PROJECT
      </text>
      <g stroke="var(--line-1)" strokeWidth="1">
        <path className="ln" pathLength="1" d="M60 322H77A3 3 0 0 1 80 325V359A3 3 0 0 1 77 362H43A3 3 0 0 1 40 359V325A3 3 0 0 1 43 322H62" style={{ "--t": 2.7 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M114 322H131A3 3 0 0 1 134 325V359A3 3 0 0 1 131 362H97A3 3 0 0 1 94 359V325A3 3 0 0 1 97 322H116" style={{ "--t": 2.8 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M168 322H185A3 3 0 0 1 188 325V359A3 3 0 0 1 185 362H151A3 3 0 0 1 148 359V325A3 3 0 0 1 151 322H170" style={{ "--t": 2.9 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M222 322H239A3 3 0 0 1 242 325V359A3 3 0 0 1 239 362H205A3 3 0 0 1 202 359V325A3 3 0 0 1 205 322H224" style={{ "--t": 3 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M276 322H293A3 3 0 0 1 296 325V359A3 3 0 0 1 293 362H259A3 3 0 0 1 256 359V325A3 3 0 0 1 259 322H278" style={{ "--t": 3.1 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M330 322H347A3 3 0 0 1 350 325V359A3 3 0 0 1 347 362H313A3 3 0 0 1 310 359V325A3 3 0 0 1 313 322H332" style={{ "--t": 3.2 } as React.CSSProperties} />
      </g>
      <path
        className="ln"
        pathLength="1"
        d="M366 342H414L406 337L414 342L406 347"
        stroke="var(--line-1)"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ "--t": 3.3 } as React.CSSProperties}
      />
      <g className="fade" fill="var(--line-2)" style={{ "--t": 3.5 } as React.CSSProperties}>
        <text x="430" y="337">TEAMS OF 6–7 STUDENTS</text>
        <text x="430" y="357">FROM ONE COLOUR HOUSE</text>
      </g>
    </svg>
  );
}
