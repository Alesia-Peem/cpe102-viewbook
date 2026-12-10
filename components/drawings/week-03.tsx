/** Week 03 — Computer Aided Design: the course's Spacer part (hexagonal bar, 10 mm across corners, 40 mm long, Ø3 bore) in third-angle projection. */
export default function Week03Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="A third-angle technical drawing of the course's Spacer part — top, front and right views of a hexagonal bar 40 mm long and 10 mm across corners with a 3 mm hole — plus a small 3D view."
    >
      {/* projection lines */}
      <g stroke="var(--line-3)" strokeWidth="1">
        <path className="ln" pathLength="1" d="M486 250H584" style={{ "--t": 2.1 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M486 340H584" style={{ "--t": 2.15 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M486 272.5H545" style={{ "--t": 2.2 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M486 317.5H545" style={{ "--t": 2.25 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M120 244V204" style={{ "--t": 2.3 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M480 244V204" style={{ "--t": 2.35 } as React.CSSProperties} />
      </g>

      {/* FRONT view */}
      <g stroke="var(--line-1)" strokeWidth="2" strokeLinejoin="round">
        {/* closed outlines are open paths from mid-edge with a 2 px overlap, so no seam shows at the start point */}
        <path className="ln" pathLength="1" d="M300 250H480V340H120V250H302" style={{ "--t": 0.2 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M120 272.5H480" style={{ "--t": 0.7 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M120 317.5H480" style={{ "--t": 0.8 } as React.CSSProperties} />
      </g>
      <path className="clip" d="M120 281.5H480M120 308.5H480" stroke="var(--line-1)" strokeWidth="1" strokeDasharray="7 4" style={{ "--t": 1.1 } as React.CSSProperties} />
      <path className="clip" d="M104 295H496" stroke="var(--line-2)" strokeWidth="1" strokeDasharray="22 4 3 4" style={{ "--t": 1.3 } as React.CSSProperties} />

      {/* TOP view */}
      <g stroke="var(--line-1)" strokeWidth="2" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M300 120H480V198H120V120H302" style={{ "--t": 2.5 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M120 159H480" style={{ "--t": 2.9 } as React.CSSProperties} />
      </g>
      <path className="clip" d="M120 145.5H480M120 172.5H480" stroke="var(--line-1)" strokeWidth="1" strokeDasharray="7 4" style={{ "--t": 3.1 } as React.CSSProperties} />

      {/* highlight: RIGHT view, the hexagon end with its bore */}
      <path className="ln" pathLength="1" d="M629 295V317.5L590 340L551 317.5V272.5L590 250L629 272.5V297" stroke="var(--wk)" strokeWidth="2" strokeLinejoin="round" style={{ "--t": 1.6 } as React.CSSProperties} />
      <path className="ln" pathLength="1" d="M603.5 295A13.5 13.5 0 1 1 576.5 295A13.5 13.5 0 1 1 603.5 295A13.5 13.5 0 0 1 603.29 297.34" stroke="var(--wk)" strokeWidth="2" style={{ "--t": 1.9 } as React.CSSProperties} />
      <path className="clip" d="M540 295H640M590 240V350" stroke="var(--line-2)" strokeWidth="1" strokeDasharray="14 3 3 3" style={{ "--t": 2 } as React.CSSProperties} />

      {/* small 3D view of the same part */}
      <g stroke="var(--line-2)" strokeWidth="1" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M540 41.3L525 40L510 58.7V78.7" style={{ "--t": 2.7 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M540 41.3L678.6 121.3M525 40L663.6 120M510 58.7L648.6 138.7M510 78.7L648.6 158.7" style={{ "--t": 2.8 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M648.6 148.7V158.7L663.6 160L678.6 141.3V121.3L663.6 120L648.6 138.7V148.7" style={{ "--t": 3.1 } as React.CSSProperties} />
        <ellipse className="fade" cx="663.6" cy="140" rx="7.35" ry="4.24" transform="rotate(-60 663.6 140)" style={{ "--t": 3.5 } as React.CSSProperties} />
      </g>

      {/* dimensions */}
      <g className="fade" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 3.4 } as React.CSSProperties}>
        <path d="M120 346V380M480 346V380M120 372H480" />
        <path d="M120 372l10-3.5v7zM480 372l-10-3.5v7z" fill="var(--line-2)" stroke="none" />
        <path d="M598 250H668M598 340H668M660 250V340" />
        <path d="M660 250l-3.5 10h7zM660 340l-3.5-10h7z" fill="var(--line-2)" stroke="none" />
        <path d="M599.5 285.5L640 222H676" />
      </g>
      <g className="fade" fill="var(--line-2)" style={{ "--t": 3.6 } as React.CSSProperties}>
        <text x="300" y="366" textAnchor="middle">40</text>
        <text x="667" y="299">10</text>
        <text x="646" y="216">Ø3</text>
      </g>
      <g className="fade" fill="var(--line-2)" style={{ "--t": 0.1 } as React.CSSProperties}>
        <text x="120" y="108">TOP</text>
        <text x="120" y="400">FRONT</text>
        <text x="551" y="236">RIGHT</text>
      </g>

      {/* title block with the third-angle symbol */}
      <g className="fade" style={{ "--t": 3.8 } as React.CSSProperties}>
        <rect x="28" y="28" width="246" height="56" rx="6" stroke="var(--line-3)" strokeWidth="1" />
        <text x="42" y="51" fill="var(--line-1)">SPACER (1).STEP</text>
        <text x="42" y="70" fill="var(--line-2)">THIRD-ANGLE · mm · A4</text>
        <g transform="translate(244 56)" stroke="var(--line-2)" strokeWidth="1" strokeLinejoin="round">
          <circle r="7" />
          <circle r="3.5" />
          <path d="M-24 -7L-12 -3.5V3.5L-24 7Z" />
        </g>
      </g>
    </svg>
  );
}
