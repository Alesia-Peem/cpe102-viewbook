/** Week 14 — Game Day: a game controller in clean linework, with a few button presses. */
export default function Week14Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="A game controller drawn in clean lines on its centre lines, with a few of its buttons being pressed."
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        <g className="fade" style={{ "--t": 0 } as React.CSSProperties}>
          <text x="48" y="56" fill="var(--line-1)">GAME DAY</text>
          <text x="48" y="78" fill="var(--line-2)">MON 23 NOV 2026</text>
          <text x="672" y="56" fill="var(--line-2)" textAnchor="end">RUN BY ALL TAS</text>
        </g>

        {/* axis of symmetry and a centre mark */}
        <path className="clip" d="M360 100 V408" stroke="var(--line-3)" strokeWidth="1" strokeDasharray="14 4 2 4" style={{ "--t": 0.2 } as React.CSSProperties} />
        <path className="fade" d="M450 214 H462 M456 208 V220" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 1.8 } as React.CSSProperties} />

        {/* body, drawn from the top centre outwards */}
        <g stroke="var(--line-1)" strokeWidth="2">
          <path
            className="ln"
            pathLength="1"
            d="M360 150 C400 150 440 140 470 142 C520 144 548 170 560 210 C576 262 590 330 566 366 C548 392 512 384 496 360 C480 336 470 316 448 310 C420 304 400 304 360 304"
            style={{ "--t": 0.3 } as React.CSSProperties}
          />
          <path
            className="ln"
            pathLength="1"
            d="M360 150 C320 150 280 140 250 142 C200 144 172 170 160 210 C144 262 130 330 154 366 C172 392 208 384 224 360 C240 336 250 316 272 310 C300 304 320 304 360 304"
            style={{ "--t": 0.3 } as React.CSSProperties}
          />
          <path className="ln" pathLength="1" d="M211 150 C216 130 240 120 268 120 H290 Q298 120 298 128 V145" style={{ "--t": 0.9 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M509 150 C504 130 480 120 452 120 H430 Q422 120 422 128 V145" style={{ "--t": 0.9 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M254 186 H274 V204 H292 V224 H274 V242 H254 V224 H236 V204 H254 Z" style={{ "--t": 1.2 } as React.CSSProperties} />
          <circle className="ln" pathLength="1" cx="456" cy="188" r="11" style={{ "--t": 1.4 } as React.CSSProperties} />
          <circle className="ln" pathLength="1" cx="482" cy="214" r="11" style={{ "--t": 1.5 } as React.CSSProperties} />
          <circle className="ln" pathLength="1" cx="456" cy="240" r="11" style={{ "--t": 1.6 } as React.CSSProperties} />
          <circle className="ln" pathLength="1" cx="430" cy="214" r="11" style={{ "--t": 1.7 } as React.CSSProperties} />
        </g>
        <g stroke="var(--line-2)" strokeWidth="2">
          <rect className="ln" pathLength="1" x="324" y="191" width="24" height="10" rx="5" style={{ "--t": 1.8 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="372" y="191" width="24" height="10" rx="5" style={{ "--t": 1.8 } as React.CSSProperties} />
          <circle className="ln" pathLength="1" cx="310" cy="268" r="22" style={{ "--t": 1.9 } as React.CSSProperties} />
          <circle className="ln" pathLength="1" cx="410" cy="268" r="22" style={{ "--t": 2.0 } as React.CSSProperties} />
        </g>
        <g stroke="var(--line-2)" strokeWidth="1">
          <circle className="ln" pathLength="1" cx="310" cy="268" r="13" style={{ "--t": 2.1 } as React.CSSProperties} />
          <circle className="ln" pathLength="1" cx="410" cy="268" r="13" style={{ "--t": 2.2 } as React.CSSProperties} />
        </g>

        {/* presses: d-pad right, top button, then the highlighted button */}
        <path className="ln" pathLength="1" d="M300 207 L307 202 M302 214 H311 M300 221 L307 226" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 2.6 } as React.CSSProperties} />
        <circle className="ln" pathLength="1" cx="456" cy="188" r="17" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 2.9 } as React.CSSProperties} />
        <g className="fade" style={{ "--t": 3.2 } as React.CSSProperties}>
          <circle cx="456" cy="240" r="12" fill="var(--wk)" />
          <circle cx="456" cy="240" r="18" stroke="var(--wk)" strokeWidth="1" />
        </g>
      </g>
    </svg>
  );
}
