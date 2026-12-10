/** Week 16 — Final Project Presentations: a poster on its stand next to the stapled final report. */
export default function Week16Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="A project poster with a title block, image areas and text lines standing on an easel, next to a stapled final report."
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        <path className="clip" d="M72 388 H672" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 0 } as React.CSSProperties} />

        {/* the stand */}
        <g stroke="var(--line-1)" strokeWidth="2">
          <path className="ln" pathLength="1" d="M160 354 L136 388 M320 354 L344 388" style={{ "--t": 0.2 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M240 28 V40" style={{ "--t": 0.2 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="124" y="346" width="232" height="8" rx="2" style={{ "--t": 0.4 } as React.CSSProperties} />
        </g>
        <path className="ln" pathLength="1" d="M240 354 V388" stroke="var(--line-3)" strokeWidth="2" style={{ "--t": 0.3 } as React.CSSProperties} />

        {/* the poster */}
        <rect className="ln" pathLength="1" x="132" y="48" width="216" height="298" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.5 } as React.CSSProperties} />
        <rect className="ln" pathLength="1" x="228" y="40" width="24" height="12" rx="2" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.8 } as React.CSSProperties} />
        {/* highlight: the poster's title block */}
        <g stroke="var(--wk)" strokeWidth="2">
          <rect className="ln" pathLength="1" x="148" y="68" width="184" height="48" rx="2" style={{ "--t": 1.0 } as React.CSSProperties} />
          <path className="clip" d="M164 86 H300 M164 100 H252" style={{ "--t": 1.3 } as React.CSSProperties} />
        </g>
        <path className="clip" d="M148 132 H268" stroke="var(--line-3)" strokeWidth="2" style={{ "--t": 1.4 } as React.CSSProperties} />
        <g stroke="var(--line-2)" strokeWidth="1">
          <rect className="ln" pathLength="1" x="148" y="148" width="88" height="68" style={{ "--t": 1.5 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="244" y="148" width="88" height="68" style={{ "--t": 1.6 } as React.CSSProperties} />
        </g>
        <path className="fade" d="M148 148 L236 216 M236 148 L148 216 M244 148 L332 216 M332 148 L244 216" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 1.8 } as React.CSSProperties} />
        <g stroke="var(--line-3)" strokeWidth="2">
          <path className="clip" d="M148 236 H236 M148 248 H220 M148 260 H236 M148 272 H204" style={{ "--t": 1.9 } as React.CSSProperties} />
          <path className="clip" d="M244 236 H332 M244 248 H324 M244 260 H308 M244 272 H332" style={{ "--t": 2.0 } as React.CSSProperties} />
        </g>
        <rect className="ln" pathLength="1" x="148" y="290" width="184" height="40" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 2.1 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M158 320 L182 310 L206 314 L230 302 L254 306 L278 298 L302 300 L322 296" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 2.3 } as React.CSSProperties} />

        {/* the stapled final report */}
        <g stroke="var(--line-2)" strokeWidth="1">
          <path className="ln" pathLength="1" d="M466 143 V138 H634 V378 H629" style={{ "--t": 2.4 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M461 148 V143 H629 V383 H624" style={{ "--t": 2.5 } as React.CSSProperties} />
        </g>
        <rect className="ln" pathLength="1" x="456" y="148" width="168" height="240" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 2.6 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M464.3 167.7 L475.7 156.3" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 3.0 } as React.CSSProperties} />
        <g stroke="var(--line-2)" strokeWidth="2">
          <path className="clip" d="M480 200 H600 M480 216 H568" style={{ "--t": 3.1 } as React.CSSProperties} />
        </g>
        <path className="clip" d="M480 240 H600" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 3.2 } as React.CSSProperties} />
        <path className="clip" d="M480 340 H560 M480 354 H536" stroke="var(--line-3)" strokeWidth="2" style={{ "--t": 3.2 } as React.CSSProperties} />

        {/* labels */}
        <g className="fade" fill="var(--line-2)" textAnchor="middle" style={{ "--t": 3.3 } as React.CSSProperties}>
          <text x="240" y="410">POSTER</text>
          <text x="540" y="410">FINAL REPORT</text>
        </g>
        <g className="fade" style={{ "--t": 3.4 } as React.CSSProperties}>
          <text x="456" y="64" fill="var(--line-1)">POSTER PRESENTATIONS</text>
          <text x="456" y="86" fill="var(--line-2)">MON 14 DEC 2026</text>
        </g>
      </g>
    </svg>
  );
}
