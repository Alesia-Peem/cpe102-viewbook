/** Week 13 — Project Progress Presentations: the 15-minute slot and the four equal scoring parts. */
export default function Week13Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="A 15-minute time bar split into a 10-minute presentation and 5 minutes of questions, and a ring divided into four equal scoring parts of 25 percent each."
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* the 15-minute slot */}
        <text className="fade" x="48" y="52" fill="var(--line-1)" style={{ "--t": 0 } as React.CSSProperties}>
          15 MINUTES PER GROUP
        </text>
        {/* highlight: the talk segment */}
        <rect className="clip" x="48" y="96" width="416" height="40" fill="var(--wk)" style={{ "--t": 0.9 } as React.CSSProperties} />
        <path
          className="fade"
          d="M464 112 L480 96 M464 128 L496 96 M472 136 L512 96 M488 136 L528 96 M504 136 L544 96 M520 136 L560 96 M536 136 L576 96 M552 136 L592 96 M568 136 L608 96 M584 136 L624 96 M600 136 L640 96 M616 136 L656 96 M632 136 L672 96 M648 136 L672 112 M664 136 L672 128"
          stroke="var(--line-3)"
          strokeWidth="1"
          style={{ "--t": 1.8 } as React.CSSProperties}
        />
        <rect className="ln" pathLength="1" x="48" y="96" width="624" height="40" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.2 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M464 96 V136" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.7 } as React.CSSProperties} />
        <path
          className="clip"
          d="M48 136 V148 M89.6 136 V142 M131.2 136 V142 M172.8 136 V142 M214.4 136 V142 M256 136 V148 M297.6 136 V142 M339.2 136 V142 M380.8 136 V142 M422.4 136 V142 M464 136 V148 M505.6 136 V142 M547.2 136 V142 M588.8 136 V142 M630.4 136 V142 M672 136 V148"
          stroke="var(--line-2)"
          strokeWidth="1"
          style={{ "--t": 0.5 } as React.CSSProperties}
        />
        <g className="fade" fill="var(--line-2)" textAnchor="middle" style={{ "--t": 0.7 } as React.CSSProperties}>
          <text x="48" y="166">0</text>
          <text x="256" y="166">5</text>
          <text x="464" y="166">10</text>
          <text x="672" y="166">15</text>
        </g>
        <g fill="var(--line-2)">
          <text className="fade" x="48" y="84" style={{ "--t": 1.2 } as React.CSSProperties}>PRESENTATION · 10 MIN</text>
          <text className="fade" x="480" y="84" style={{ "--t": 1.9 } as React.CSSProperties}>Q&amp;A · 5 MIN</text>
        </g>

        {/* scoring: four equal parts */}
        <text className="fade" x="48" y="224" fill="var(--line-2)" style={{ "--t": 2.0 } as React.CSSProperties}>
          SCORING RUBRIC
        </text>
        <g stroke="var(--line-1)" strokeWidth="2">
          <circle className="ln" pathLength="1" cx="152" cy="316" r="72" style={{ "--t": 2.1 } as React.CSSProperties} />
          <circle className="ln" pathLength="1" cx="152" cy="316" r="40" style={{ "--t": 2.2 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M152 244 V276" style={{ "--t": 2.5 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M224 316 H192" style={{ "--t": 2.6 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M152 388 V356" style={{ "--t": 2.7 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M80 316 H112" style={{ "--t": 2.8 } as React.CSSProperties} />
        </g>
        <g fill="var(--line-2)" textAnchor="middle">
          <text className="fade" x="152" y="320" style={{ "--t": 2.5 } as React.CSSProperties}>100%</text>
          <text className="fade" x="192" y="281" style={{ "--t": 2.6 } as React.CSSProperties}>1</text>
          <text className="fade" x="192" y="360" style={{ "--t": 2.7 } as React.CSSProperties}>2</text>
          <text className="fade" x="112" y="360" style={{ "--t": 2.8 } as React.CSSProperties}>3</text>
          <text className="fade" x="112" y="281" style={{ "--t": 2.9 } as React.CSSProperties}>4</text>
        </g>
        <path className="clip" d="M272 244 H672 M272 280 H672 M272 316 H672 M272 352 H672 M272 388 H672" stroke="var(--line-3)" strokeWidth="1" style={{ "--t": 2.4 } as React.CSSProperties} />
        <g fill="var(--line-2)">
          <g className="fade" style={{ "--t": 2.6 } as React.CSSProperties}>
            <text x="272" y="266">1</text>
            <text x="296" y="266">CLEAR PROJECT TOPIC</text>
            <text x="672" y="266" textAnchor="end">25%</text>
          </g>
          <g className="fade" style={{ "--t": 2.7 } as React.CSSProperties}>
            <text x="272" y="302">2</text>
            <text x="296" y="302">INTERESTING PROJECT DETAILS</text>
            <text x="672" y="302" textAnchor="end">25%</text>
          </g>
          <g className="fade" style={{ "--t": 2.8 } as React.CSSProperties}>
            <text x="272" y="338">3</text>
            <text x="296" y="338">WORK PLAN</text>
            <text x="672" y="338" textAnchor="end">25%</text>
          </g>
          <g className="fade" style={{ "--t": 2.9 } as React.CSSProperties}>
            <text x="272" y="374">4</text>
            <text x="296" y="374">PRESENTATION</text>
            <text x="672" y="374" textAnchor="end">25%</text>
          </g>
        </g>
      </g>
    </svg>
  );
}
