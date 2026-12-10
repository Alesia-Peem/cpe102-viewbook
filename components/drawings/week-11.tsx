/** Week 11 — Network Security: the CIA triad from the guest lecture, behind a line the four types of cyber threat arrive at. */
export default function Week11Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="The CIA triad drawn as an exact triangle of confidentiality, integrity and availability, with the four types of cyber threat pointing at a protective line beside it."
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        <text className="fade" x="48" y="64" fill="var(--line-1)" style={{ "--t": 0 } as React.CSSProperties}>
          THE BALANCE OF CIA TRIAD
        </text>

        {/* construction: medians, right-angle marks, incircle, centroid */}
        <g stroke="var(--line-3)" strokeWidth="1">
          <path className="ln" pathLength="1" d="M232 131 V346 M108 346 L294 238.5 M356 346 L170 238.5" style={{ "--t": 1.0 } as React.CSSProperties} />
          <circle className="ln" pathLength="1" cx="232" cy="274" r="71.6" style={{ "--t": 1.3 } as React.CSSProperties} />
          <path
            className="fade"
            d="M240 346 V338 H232 M298 245.4 L291.1 249.4 L287.1 242.5 M166 245.4 L172.9 249.4 L176.9 242.5"
            style={{ "--t": 1.6 } as React.CSSProperties}
          />
        </g>
        <path className="fade" d="M226 274 H238 M232 268 V280" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 1.6 } as React.CSSProperties} />

        {/* the triad */}
        <polygon className="ln" pathLength="1" points="232,131 356,346 108,346" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.2 } as React.CSSProperties} />
        <g fill="var(--line-1)">
          <circle className="fade" cx="108" cy="346" r="4.5" style={{ "--t": 0.9 } as React.CSSProperties} />
          <circle className="fade" cx="356" cy="346" r="4.5" style={{ "--t": 1.0 } as React.CSSProperties} />
        </g>
        {/* highlight: one vertex */}
        <g className="fade" style={{ "--t": 0.8 } as React.CSSProperties}>
          <circle cx="232" cy="131" r="7" fill="var(--wk)" />
          <circle cx="232" cy="131" r="13" stroke="var(--wk)" strokeWidth="1" />
        </g>
        <g fill="var(--line-2)" textAnchor="middle">
          <text className="fade" x="232" y="106" style={{ "--t": 1.0 } as React.CSSProperties}>CONFIDENTIALITY</text>
          <text className="fade" x="108" y="376" style={{ "--t": 1.15 } as React.CSSProperties}>INTEGRITY</text>
          <text className="fade" x="356" y="376" style={{ "--t": 1.3 } as React.CSSProperties}>AVAILABILITY</text>
        </g>

        {/* the line threats meet */}
        <path className="clip" d="M448 124 V384" stroke="var(--line-2)" strokeWidth="2" strokeDasharray="6 8" style={{ "--t": 2.0 } as React.CSSProperties} />

        {/* types of cyber threat */}
        <text className="fade" x="672" y="124" fill="var(--line-2)" textAnchor="end" style={{ "--t": 2.2 } as React.CSSProperties}>
          TYPES OF CYBER THREAT
        </text>
        <path className="clip" d="M512 140 H672" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 2.3 } as React.CSSProperties} />
        <g stroke="var(--line-2)" strokeWidth="1">
          <path className="ln" pathLength="1" d="M576 176 H456 M463 171 L456 176 L463 181" style={{ "--t": 2.5 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M584 224 H456 M463 219 L456 224 L463 229" style={{ "--t": 2.7 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M546 272 H456 M463 267 L456 272 L463 277" style={{ "--t": 2.9 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M561 320 H456 M463 315 L456 320 L463 325" style={{ "--t": 3.1 } as React.CSSProperties} />
        </g>
        <g fill="var(--line-2)" textAnchor="end">
          <text className="fade" x="672" y="180" style={{ "--t": 2.4 } as React.CSSProperties}>CYBER CRIME</text>
          <text className="fade" x="672" y="228" style={{ "--t": 2.6 } as React.CSSProperties}>HACKTIVISM</text>
          <text className="fade" x="672" y="276" style={{ "--t": 2.8 } as React.CSSProperties}>CYBER TERRORISM</text>
          <text className="fade" x="672" y="324" style={{ "--t": 3.0 } as React.CSSProperties}>CYBER WARFARE</text>
        </g>
      </g>
    </svg>
  );
}
