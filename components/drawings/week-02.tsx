/** Week 02 — Working Foundation: a team project plan (goal, tasks, owner, timeline, risk, next step) that adapts when the plan changes. */
export default function Week02Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="A team project plan drawn as a chart across weeks 1 to 8 — goal, tasks, owner, timeline, risk and next step — where the timeline is extended when the plan changes."
    >
      {/* week columns, broken where the goal and risk rows carry text */}
      <g stroke="var(--line-3)" strokeWidth="1">
        <path className="ln" pathLength="1" d="M150 60V74M150 114V284M150 334V400" style={{ "--t": 0 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M220 60V74M220 114V284M220 334V400" style={{ "--t": 0.05 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M290 60V74M290 114V284M290 334V400" style={{ "--t": 0.1 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M360 60V74M360 114V284M360 334V400" style={{ "--t": 0.15 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M430 60V74M430 114V284M430 334V400" style={{ "--t": 0.2 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M500 60V74M500 114V284M500 334V400" style={{ "--t": 0.25 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M570 60V74M570 114V284M570 334V400" style={{ "--t": 0.3 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M640 60V74M640 114V284M640 334V400" style={{ "--t": 0.35 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M690 60V74M690 114V284M690 334V400" style={{ "--t": 0.4 } as React.CSSProperties} />
      </g>
      <g fill="var(--line-2)" textAnchor="middle">
        <text className="fade" x="185" y="48" style={{ "--t": 0.3 } as React.CSSProperties}>W1</text>
        <text className="fade" x="255" y="48" style={{ "--t": 0.35 } as React.CSSProperties}>W2</text>
        <text className="fade" x="325" y="48" style={{ "--t": 0.4 } as React.CSSProperties}>W3</text>
        <text className="fade" x="395" y="48" style={{ "--t": 0.45 } as React.CSSProperties}>W4</text>
        <text className="fade" x="465" y="48" style={{ "--t": 0.5 } as React.CSSProperties}>W5</text>
        <text className="fade" x="535" y="48" style={{ "--t": 0.55 } as React.CSSProperties}>W6</text>
        <text className="fade" x="605" y="48" style={{ "--t": 0.6 } as React.CSSProperties}>W7</text>
        <text className="fade" x="665" y="48" style={{ "--t": 0.65 } as React.CSSProperties}>W8</text>
      </g>
      <g fill="var(--line-2)">
        <text className="fade" x="28" y="98" style={{ "--t": 0.5 } as React.CSSProperties}>GOAL</text>
        <text className="fade" x="28" y="153" style={{ "--t": 0.6 } as React.CSSProperties}>TASKS</text>
        <text className="fade" x="28" y="208" style={{ "--t": 0.7 } as React.CSSProperties}>OWNER</text>
        <text className="fade" x="28" y="266" style={{ "--t": 0.8 } as React.CSSProperties}>TIMELINE</text>
        <text className="fade" x="28" y="316" style={{ "--t": 0.9 } as React.CSSProperties}>RISK</text>
        <text className="fade" x="28" y="372" style={{ "--t": 1 } as React.CSSProperties}>NEXT STEP</text>
      </g>

      {/* goal */}
      <rect className="clip" x="150" y="82" width="540" height="24" rx="12" stroke="var(--line-1)" strokeWidth="1" style={{ "--t": 0.9 } as React.CSSProperties} />
      <text className="fade" x="166" y="98" fill="var(--line-2)" style={{ "--t": 1.6 } as React.CSSProperties}>
        ROBOT READY FOR THE FIRST PROJECT
      </text>

      {/* tasks: done, in progress, to do */}
      <rect className="clip" x="150" y="137" width="130" height="24" rx="6" fill="var(--line-2)" style={{ "--t": 1.2 } as React.CSSProperties} />
      <rect className="clip" x="290" y="137" width="190" height="24" rx="6" fill="var(--line-3)" stroke="var(--line-1)" strokeWidth="1" style={{ "--t": 1.45 } as React.CSSProperties} />
      <rect className="clip" x="490" y="137" width="190" height="24" rx="6" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 1.7 } as React.CSSProperties} />

      {/* owners */}
      <g className="fade" stroke="var(--line-1)" strokeWidth="1" style={{ "--t": 1.9 } as React.CSSProperties}>
        <circle cx="185" cy="204" r="12" />
        <circle cx="185" cy="200" r="3.5" />
        <path d="M179 212a6 6 0 0 1 12 0" />
        <circle cx="395" cy="204" r="12" />
        <circle cx="395" cy="200" r="3.5" />
        <path d="M389 212a6 6 0 0 1 12 0" />
        <circle cx="605" cy="204" r="12" />
        <circle cx="605" cy="200" r="3.5" />
        <path d="M599 212a6 6 0 0 1 12 0" />
      </g>

      {/* timeline as planned */}
      <rect className="clip" x="150" y="252" width="440" height="20" rx="10" fill="var(--line-3)" stroke="var(--line-1)" strokeWidth="1" style={{ "--t": 2.1 } as React.CSSProperties} />

      {/* highlight: the plan changes, and the timeline adapts */}
      <g className="fade" stroke="var(--wk)" strokeLinejoin="round" style={{ "--t": 2.6 } as React.CSSProperties}>
        <path d="M590 276V292" strokeWidth="1" strokeDasharray="2 3" />
        <path d="M590 297L604 321H576Z" strokeWidth="2" />
        <path d="M590 305V312" strokeWidth="2" />
        <circle cx="590" cy="316.5" r="1" fill="var(--wk)" strokeWidth="1" />
      </g>
      <text className="fade" x="566" y="316" textAnchor="end" fill="var(--line-1)" style={{ "--t": 2.7 } as React.CSSProperties}>
        PLAN CHANGES
      </text>
      <rect className="clip" x="590" y="252" width="80" height="20" rx="10" stroke="var(--wk)" strokeWidth="2" strokeDasharray="5 4" style={{ "--t": 3.4 } as React.CSSProperties} />

      {/* next step */}
      <path className="ln" pathLength="1" d="M150 368H660L646 360L660 368L646 376" stroke="var(--line-1)" strokeWidth="2" strokeLinejoin="round" style={{ "--t": 3 } as React.CSSProperties} />
    </svg>
  );
}
