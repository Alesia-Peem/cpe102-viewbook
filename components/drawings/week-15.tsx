/** Week 15 — Final Exam: the exam sheet, a clock marking the 8.30–12.20 session, and three of the exam rules. */
export default function Week15Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="An exam sheet beside a clock whose dial marks the session from 8.30 to 12.20, above three exam rules: bring a university ID card and one calculator, no electronic devices."
    >
      <style>{`
        .w15-sec { transform-origin: 504px 164px; }
        .draw.play .w15-sec { animation: w15-tick 60s steps(60, end) 4s infinite; }
        @keyframes w15-tick { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .draw.play .w15-sec { animation: none; } }
      `}</style>
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* the exam sheet */}
        <path className="ln" pathLength="1" d="M64 48 H276 L304 76 V392 H64 Z" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M276 48 V76 H304" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 0.5 } as React.CSSProperties} />
        <g className="fade" style={{ "--t": 0.6 } as React.CSSProperties}>
          <text x="88" y="88" fill="var(--line-1)">FINAL EXAM</text>
          <text x="88" y="110" fill="var(--line-2)">FRI 11 DEC 2026</text>
        </g>
        <g className="fade" fill="var(--line-2)" style={{ "--t": 0.8 } as React.CSSProperties}>
          <text x="88" y="150">NAME</text>
          <text x="88" y="178">STUDENT ID</text>
          <text x="88" y="206">SECTION</text>
        </g>
        <path className="clip" d="M176 152 H280 M176 180 H280 M176 208 H280" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 0.9 } as React.CSSProperties} />
        <path className="clip" d="M88 232 H280" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 1.1 } as React.CSSProperties} />
        <g stroke="var(--line-3)" strokeWidth="2">
          <path className="clip" d="M88 262 H264 M88 282 H232 M88 302 H256" style={{ "--t": 1.2 } as React.CSSProperties} />
          <path className="clip" d="M88 330 H248 M88 350 H216 M88 370 H240" style={{ "--t": 1.4 } as React.CSSProperties} />
        </g>

        {/* the clock */}
        <circle className="ln" pathLength="1" cx="504" cy="164" r="84" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.8 } as React.CSSProperties} />
        <circle className="fade" cx="504" cy="164" r="80" stroke="var(--line-2)" strokeWidth="6" strokeLinecap="butt" strokeDasharray="1 7.3776" strokeDashoffset="0.5" style={{ "--t": 1.2 } as React.CSSProperties} />
        <circle className="fade" cx="504" cy="164" r="76" stroke="var(--line-1)" strokeWidth="12" strokeLinecap="butt" strokeDasharray="2 37.7935" strokeDashoffset="1" style={{ "--t": 1.4 } as React.CSSProperties} />

        {/* the session, 8.30 to 12.20 */}
        <path className="ln" pathLength="1" d="M407.4 189.9 A100 100 0 0 1 521.4 65.5" stroke="var(--line-2)" strokeWidth="2" style={{ "--t": 1.8 } as React.CSSProperties} />
        <path className="fade" d="M413.2 188.3 L401.6 191.4 M520.3 71.4 L522.4 59.6" stroke="var(--line-2)" strokeWidth="2" style={{ "--t": 2.1 } as React.CSSProperties} />
        <g className="fade" fill="var(--line-2)" style={{ "--t": 2.2 } as React.CSSProperties}>
          <text x="392" y="199" textAnchor="end">8.30</text>
          <text x="530" y="56">12.20</text>
        </g>

        {/* hands at 8.30, and the running hand */}
        <path className="ln" pathLength="1" d="M504 164 L461.5 175.4" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 2.4 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M504 164 V228" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 2.5 } as React.CSSProperties} />
        {/* highlight: the clock hand */}
        <g className="w15-sec">
          <path className="ln" pathLength="1" d="M504 178 V94" stroke="var(--wk)" strokeWidth="2" style={{ "--t": 2.7 } as React.CSSProperties} />
        </g>
        <circle className="fade" cx="504" cy="164" r="4" fill="var(--line-1)" style={{ "--t": 2.8 } as React.CSSProperties} />

        {/* exam rules */}
        <text className="fade" x="400" y="300" fill="var(--line-2)" style={{ "--t": 2.9 } as React.CSSProperties}>
          EXAM RULES
        </text>
        <path className="clip" d="M400 312 H600" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 2.9 } as React.CSSProperties} />
        <g stroke="var(--line-1)" strokeWidth="2">
          <path className="ln" pathLength="1" d="M400 334 L404 338 L412 329" style={{ "--t": 3.0 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M400 360 L404 364 L412 355" style={{ "--t": 3.2 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M401 381 L411 391 M411 381 L401 391" style={{ "--t": 3.4 } as React.CSSProperties} />
        </g>
        <g fill="var(--line-2)">
          <text className="fade" x="424" y="338" style={{ "--t": 3.0 } as React.CSSProperties}>UNIVERSITY ID CARD</text>
          <text className="fade" x="424" y="364" style={{ "--t": 3.2 } as React.CSSProperties}>ONE CALCULATOR</text>
          <text className="fade" x="424" y="390" style={{ "--t": 3.4 } as React.CSSProperties}>ELECTRONIC DEVICES</text>
        </g>
      </g>
    </svg>
  );
}
