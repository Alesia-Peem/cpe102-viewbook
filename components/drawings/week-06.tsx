/** Week 06 — Natural Language Processing: a question split into tokens, the key words picked out, and the chatbot's reply. */
export default function Week06Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="A chat where the question 'When is the First Project?' is split into word tokens, the words first and project are picked out, and the chatbot replies week 8, 1 to 2 October."
    >
      <style>{`
        .draw.play .w06-caret{animation:w06-blink 1s steps(1,end) 4s infinite}
        @keyframes w06-blink{0%{opacity:1}50%{opacity:0}}
        @media (prefers-reduced-motion:reduce){.draw.play .w06-caret{animation:none}}
      `}</style>

      <text className="fade" x="40" y="52" fill="var(--line-2)" style={{ "--t": 0 } as React.CSSProperties}>
        BUILDING A SIMPLE CHATBOT
      </text>

      {/* the question */}
      <text className="fade" x="672" y="46" textAnchor="end" fill="var(--line-2)" style={{ "--t": 0.3 } as React.CSSProperties}>YOU</text>
      <path
        className="ln"
        pathLength="1"
        d="M548 58H660Q672 58 672 70V110L656 98H436Q424 98 424 86V70Q424 58 436 58H550"
        stroke="var(--line-1)"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ "--t": 0.2 } as React.CSSProperties}
      />
      <text className="fade" x="448" y="82" fill="var(--line-2)" style={{ "--t": 0.7 } as React.CSSProperties}>
        WHEN IS THE FIRST PROJECT?
      </text>

      {/* split into tokens */}
      <path
        className="clip"
        d="M463 104L374 166M494 104L424 166M521 104L470 166M559 104L528 166M613 104L602 166M644 104L660 166"
        stroke="var(--line-3)"
        strokeWidth="1"
        style={{ "--t": 1.1 } as React.CSSProperties}
      />
      <text className="fade" x="334" y="186" textAnchor="end" fill="var(--line-2)" style={{ "--t": 1.3 } as React.CSSProperties}>TOKENS</text>
      {/* token outlines are open paths from mid-edge with a 2 px overlap, so no seam shows */}
      <g stroke="var(--line-1)" strokeWidth="1">
        <path className="ln" pathLength="1" d="M374 168H394A4 4 0 0 1 398 172V192A4 4 0 0 1 394 196H354A4 4 0 0 1 350 192V172A4 4 0 0 1 354 168H376" style={{ "--t": 1.3 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M424 168H436A4 4 0 0 1 440 172V192A4 4 0 0 1 436 196H412A4 4 0 0 1 408 192V172A4 4 0 0 1 412 168H426" style={{ "--t": 1.4 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M470 168H486A4 4 0 0 1 490 172V192A4 4 0 0 1 486 196H454A4 4 0 0 1 450 192V172A4 4 0 0 1 454 168H472" style={{ "--t": 1.5 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M660 168H668A4 4 0 0 1 672 172V192A4 4 0 0 1 668 196H652A4 4 0 0 1 648 192V172A4 4 0 0 1 652 168H662" style={{ "--t": 1.8 } as React.CSSProperties} />
      </g>

      {/* highlight: the key words the bot matches */}
      <g stroke="var(--wk)" strokeWidth="2" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M528 168H552A4 4 0 0 1 556 172V192A4 4 0 0 1 552 196H504A4 4 0 0 1 500 192V172A4 4 0 0 1 504 168H530" style={{ "--t": 1.6 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M602 168H634A4 4 0 0 1 638 172V192A4 4 0 0 1 634 196H570A4 4 0 0 1 566 192V172A4 4 0 0 1 570 168H604" style={{ "--t": 1.7 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M528 200V212H602V200" style={{ "--t": 2.2 } as React.CSSProperties} />
      </g>
      <g fill="var(--line-2)" textAnchor="middle">
        <text className="fade" x="374" y="186" style={{ "--t": 1.5 } as React.CSSProperties}>WHEN</text>
        <text className="fade" x="424" y="186" style={{ "--t": 1.6 } as React.CSSProperties}>IS</text>
        <text className="fade" x="470" y="186" style={{ "--t": 1.7 } as React.CSSProperties}>THE</text>
        <text className="fade" x="528" y="186" style={{ "--t": 1.8 } as React.CSSProperties}>FIRST</text>
        <text className="fade" x="602" y="186" style={{ "--t": 1.9 } as React.CSSProperties}>PROJECT</text>
        <text className="fade" x="660" y="186" style={{ "--t": 2 } as React.CSSProperties}>?</text>
      </g>

      {/* to the reply */}
      <path
        className="ln"
        pathLength="1"
        d="M565 212V322H254L264 316L254 322L264 328"
        stroke="var(--line-1)"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ "--t": 2.5 } as React.CSSProperties}
      />
      <text className="fade" x="48" y="290" fill="var(--line-2)" style={{ "--t": 3 } as React.CSSProperties}>CHATBOT</text>
      <path
        className="ln"
        pathLength="1"
        d="M146 302H232Q244 302 244 314V330Q244 342 232 342H64L48 354V314Q48 302 60 302H148"
        stroke="var(--line-1)"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ "--t": 2.9 } as React.CSSProperties}
      />
      <text className="fade" x="64" y="327" fill="var(--line-1)" style={{ "--t": 3.4 } as React.CSSProperties}>
        WEEK 8 · 1–2 OCT
      </text>
      <g className="fade" style={{ "--t": 3.6 } as React.CSSProperties}>
        <path className="w06-caret" d="M193 314V331" stroke="var(--line-1)" strokeWidth="2" />
      </g>
    </svg>
  );
}
