/** Week 04 — Basic Embedded Systems: an ESP32 board driving an LED, its 50% duty-cycle signal, and the Arduino IDE it is programmed from. */
export default function Week04Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="An ESP32 board connected to the Arduino IDE, with a pin wired through a resistor to a blinking LED and the pin's square-wave signal shown on a scope."
    >
      <style>{`
        .draw.play .w04-on{animation:w04-blink 1.2s steps(1,end) 4.2s infinite}
        @keyframes w04-blink{0%{opacity:1}50%{opacity:0}}
        @media (prefers-reduced-motion:reduce){.draw.play .w04-on{animation:none}}
      `}</style>

      {/* ESP32 dev board (outlines are open paths from mid-edge, overlapping 2 px, so no seam shows) */}
      <g stroke="var(--line-1)" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M204 96H346A6 6 0 0 1 352 102V230A6 6 0 0 1 346 236H62A6 6 0 0 1 56 230V102A6 6 0 0 1 62 96H206" strokeWidth="2" style={{ "--t": 0.2 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M56 150H68A2 2 0 0 1 70 152V180A2 2 0 0 1 68 182H44A2 2 0 0 1 42 180V152A2 2 0 0 1 44 150H58" strokeWidth="1" style={{ "--t": 0.5 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M252 126H305A3 3 0 0 1 308 129V203A3 3 0 0 1 305 206H199A3 3 0 0 1 196 203V129A3 3 0 0 1 199 126H254" strokeWidth="1" style={{ "--t": 0.8 } as React.CSSProperties} />
      </g>
      <g className="fade" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 0.7 } as React.CSSProperties}>
        <rect x="84" y="102" width="254" height="16" rx="2" />
        <rect x="84" y="214" width="254" height="16" rx="2" />
        <path d="M90 110H334M90 222H334" strokeWidth="4" strokeDasharray="4 13" />
        <rect x="80" y="134" width="14" height="14" rx="2" />
        <rect x="80" y="184" width="14" height="14" rx="2" />
        <rect x="112" y="146" width="40" height="40" rx="2" />
        <path d="M308 126H348V206H308M318 196V136h6v60h6V136h6v60" />
      </g>
      <text className="fade" x="252" y="170" textAnchor="middle" fill="var(--line-1)" style={{ "--t": 1.2 } as React.CSSProperties}>
        ESP32
      </text>

      {/* Arduino IDE, over USB */}
      <path className="ln" pathLength="1" d="M42 166H34V326H56" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 1.3 } as React.CSSProperties} />
      <g stroke="var(--line-1)" strokeWidth="1">
        <path className="ln" pathLength="1" d="M204 268H346A6 6 0 0 1 352 274V378A6 6 0 0 1 346 384H62A6 6 0 0 1 56 378V274A6 6 0 0 1 62 268H206" style={{ "--t": 1.4 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M56 290H352" stroke="var(--line-2)" style={{ "--t": 1.6 } as React.CSSProperties} />
      </g>
      <text className="fade" x="70" y="284" fill="var(--line-2)" style={{ "--t": 1.6 } as React.CSSProperties}>ARDUINO IDE</text>
      <g stroke="var(--line-3)" strokeWidth="3" strokeLinecap="round">
        <path className="clip" d="M74 312H170" style={{ "--t": 1.7 } as React.CSSProperties} />
        <path className="clip" d="M92 330H232" style={{ "--t": 1.8 } as React.CSSProperties} />
        <path className="clip" d="M92 348H196" style={{ "--t": 1.9 } as React.CSSProperties} />
        <path className="clip" d="M74 366H120" style={{ "--t": 2 } as React.CSSProperties} />
      </g>

      {/* pin → resistor → LED → ground */}
      <path className="ln" pathLength="1" d="M330 106V56H424l4-8 8 16 8-16 8 16 8-16 8 16 4-8H560V92" stroke="var(--line-1)" strokeWidth="2" strokeLinejoin="round" style={{ "--t": 2 } as React.CSSProperties} />
      <path className="ln" pathLength="1" d="M560 112V140M544 140H576M550 147H570M556 154H564" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 2.8 } as React.CSSProperties} />
      <text className="fade" x="356" y="44" fill="var(--line-2)" style={{ "--t": 2.4 } as React.CSSProperties}>3.3 V</text>

      {/* highlight: the LED, blinking with the signal */}
      <path className="ln" pathLength="1" d="M560 92H572L560 112L548 92H562M548 112H572" stroke="var(--wk)" strokeWidth="2" strokeLinejoin="round" style={{ "--t": 2.6 } as React.CSSProperties} />
      <g className="fade" style={{ "--t": 3.1 } as React.CSSProperties}>
        <g className="w04-on">
          <path d="M548 92H572L560 112Z" fill="var(--wk)" />
          <path d="M580 98l12-10m-7 0h7v7M582 110l12-10m-7 0h7v7" stroke="var(--wk)" strokeWidth="1" strokeLinejoin="round" />
        </g>
      </g>
      <text className="fade" x="586" y="136" fill="var(--line-2)" style={{ "--t": 3 } as React.CSSProperties}>LED</text>

      {/* probe and scope: the signal on that pin */}
      <g className="fade" style={{ "--t": 2.9 } as React.CSSProperties}>
        <circle cx="500" cy="56" r="3" fill="var(--line-1)" />
        <path d="M500 60V264" stroke="var(--line-2)" strokeWidth="1" strokeDasharray="3 4" />
      </g>
      <path className="ln" pathLength="1" d="M550 268H674A6 6 0 0 1 680 274V378A6 6 0 0 1 674 384H426A6 6 0 0 1 420 378V274A6 6 0 0 1 426 268H550" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 3 } as React.CSSProperties} />
      <path
        className="fade"
        d="M446 268V384M472 268V384M498 268V384M524 268V384M550 268V384M576 268V384M602 268V384M628 268V384M654 268V384M420 296H680M420 324H680M420 352H680"
        stroke="var(--line-3)"
        strokeWidth="1"
        style={{ "--t": 3.1 } as React.CSSProperties}
      />
      <path
        className="ln"
        pathLength="1"
        d="M432 352H446V296H472V352H498V296H524V352H550V296H576V352H602V296H628V352H654V296H668"
        stroke="var(--line-1)"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ "--t": 3.2 } as React.CSSProperties}
      />
      <g className="fade" fill="var(--line-2)" style={{ "--t": 3.4 } as React.CSSProperties}>
        <text x="420" y="258">SIGNALS</text>
        <text x="420" y="406">50% DUTY CYCLE</text>
      </g>
    </svg>
  );
}
