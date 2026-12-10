/** Week 07 — Programming Concept (Happy Coding): the four POP-168 labs — LED, speaker, LDR light sensor and SLCD display. */
export default function Week07Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="Four numbered lab panels for the POP-168 board: an LED circuit, a 261.626 hertz square wave driving a speaker, a light sensor feeding a graph, and a 16 by 2 serial LCD scrolling 'Happy Coding'."
    >
      <style>{`
        .draw.play .w07-scroll{animation:w07-scroll 9s 4.2s infinite}
        @keyframes w07-scroll{
          0%{transform:translateX(0);animation-timing-function:steps(1,end)}
          20%{transform:translateX(0);animation-timing-function:steps(13,end)}
          50%{transform:translateX(-133.1px);animation-timing-function:steps(1,end)}
          50.01%{transform:translateX(204.8px);animation-timing-function:steps(20,end)}
          100%{transform:translateX(0)}
        }
        @media (prefers-reduced-motion:reduce){.draw.play .w07-scroll{animation:none}}
      `}</style>
      <defs>
        <clipPath id="w07-lcd">
          <rect x="424" y="298" width="208" height="60" />
        </clipPath>
      </defs>

      {/* the four panels (outlines are open paths from mid-edge, so no seam shows at the start point) */}
      <g stroke="var(--line-2)" strokeWidth="1">
        <path className="ln" pathLength="1" d="M192 40H340A8 8 0 0 1 348 48V204A8 8 0 0 1 340 212H44A8 8 0 0 1 36 204V48A8 8 0 0 1 44 40H192" style={{ "--t": 0.1 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M528 40H676A8 8 0 0 1 684 48V204A8 8 0 0 1 676 212H380A8 8 0 0 1 372 204V48A8 8 0 0 1 380 40H528" style={{ "--t": 0.8 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M192 236H340A8 8 0 0 1 348 244V400A8 8 0 0 1 340 408H44A8 8 0 0 1 36 400V244A8 8 0 0 1 44 236H192" style={{ "--t": 1.5 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M528 236H676A8 8 0 0 1 684 244V400A8 8 0 0 1 676 408H380A8 8 0 0 1 372 400V244A8 8 0 0 1 380 236H528" style={{ "--t": 2.2 } as React.CSSProperties} />
      </g>
      <g fill="var(--line-2)">
        <text className="fade" x="52" y="64" style={{ "--t": 0.3 } as React.CSSProperties}>LAB 1 · LED</text>
        <text className="fade" x="52" y="196" style={{ "--t": 1 } as React.CSSProperties}>ACTIVE-LOW · ACTIVE-HIGH</text>
        <text className="fade" x="388" y="64" style={{ "--t": 1 } as React.CSSProperties}>LAB 2 · SPEAKER</text>
        <text className="fade" x="388" y="196" style={{ "--t": 1.7 } as React.CSSProperties}>261.626 Hz</text>
        <text className="fade" x="52" y="260" style={{ "--t": 1.7 } as React.CSSProperties}>LAB 3 · LDR</text>
        <text className="fade" x="52" y="392" style={{ "--t": 2.4 } as React.CSSProperties}>LIGHT SENSOR · SERIAL</text>
        <text className="fade" x="388" y="260" style={{ "--t": 2.4 } as React.CSSProperties}>LAB 4 · SLCD</text>
        <text className="fade" x="388" y="398" style={{ "--t": 3.1 } as React.CSSProperties}>16×2 SERIAL LCD</text>
      </g>

      {/* 1 — LED with its resistor */}
      <g stroke="var(--line-1)" strokeWidth="2" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M75 136H104l4-8 8 16 8-16 8 16 8-16 8 16 4-8H200" style={{ "--t": 0.4 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M200 136V150L224 136L200 122V138M224 122V150M224 136H296" style={{ "--t": 0.7 } as React.CSSProperties} />
      </g>
      <g className="fade" style={{ "--t": 1 } as React.CSSProperties}>
        <circle cx="72" cy="136" r="3" fill="var(--line-1)" />
        <circle cx="299" cy="136" r="3" fill="var(--line-1)" />
        <path d="M210 118l10-12m-6 0h6v6M222 121l10-12m-6 0h6v6" stroke="var(--line-1)" strokeWidth="1" strokeLinejoin="round" />
      </g>

      {/* 2 — a square wave to the speaker, one period dimensioned */}
      <path className="ln" pathLength="1" d="M396 152H404V112H426V152H448V112H470V152H492V112H514V152H528" stroke="var(--line-1)" strokeWidth="2" strokeLinejoin="round" style={{ "--t": 1.1 } as React.CSSProperties} />
      <g className="fade" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 1.5 } as React.CSSProperties}>
        <path d="M404 158V178M448 158V178M404 172H448" />
        <path d="M404 172l7-3v6zM448 172l-7-3v6z" fill="var(--line-2)" stroke="none" />
        <text x="456" y="176" fill="var(--line-2)" stroke="none">≈ 3,822 µs</text>
      </g>
      <g stroke="var(--line-1)" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M538 132H560L553 128L560 132L553 136" strokeWidth="1" style={{ "--t": 1.3 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M574 118H580V146H568V118H576M580 118L600 100V164L580 146" strokeWidth="2" style={{ "--t": 1.4 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M610 116a20 20 0 0 1 0 32M620 108a32 32 0 0 1 0 48" strokeWidth="1" style={{ "--t": 1.7 } as React.CSSProperties} />
      </g>

      {/* 3 — LDR feeding a reading */}
      <g stroke="var(--line-1)" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M136 326A24 24 0 1 1 88 326A24 24 0 1 1 136 326A24 24 0 0 1 135.77 329.34" strokeWidth="2" style={{ "--t": 1.8 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M64 326H98V320H126V332H98V326M126 326H192" strokeWidth="2" style={{ "--t": 1.9 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M72 284L86 298V290V298H78M88 276L102 290V282V290H94" strokeWidth="1" style={{ "--t": 2.1 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M260 284H325A3 3 0 0 1 328 287V365A3 3 0 0 1 325 368H195A3 3 0 0 1 192 365V287A3 3 0 0 1 195 284H260" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 2.2 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M200 344C216 344 222 304 240 304S262 336 278 336 300 300 320 302" strokeWidth="2" style={{ "--t": 2.4 } as React.CSSProperties} />
      </g>

      {/* 4 — serial LCD, 16×2 */}
      <g stroke="var(--line-1)" strokeLinejoin="round">
        <path className="ln" pathLength="1" d="M528 276H656A4 4 0 0 1 660 280V376A4 4 0 0 1 656 380H400A4 4 0 0 1 396 376V280A4 4 0 0 1 400 276H530" strokeWidth="1" style={{ "--t": 2.5 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M528 294H634A2 2 0 0 1 636 296V360A2 2 0 0 1 634 362H422A2 2 0 0 1 420 360V296A2 2 0 0 1 422 294H530" strokeWidth="2" style={{ "--t": 2.7 } as React.CSSProperties} />
      </g>
      <g className="fade" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 2.8 } as React.CSSProperties}>
        <circle cx="408" cy="288" r="4" />
        <circle cx="648" cy="288" r="4" />
        <circle cx="408" cy="368" r="4" />
        <circle cx="648" cy="368" r="4" />
      </g>
      {/* highlight: HAPPY CODING on the display */}
      <g className="fade" style={{ "--t": 3.1 } as React.CSSProperties}>
        <g clipPath="url(#w07-lcd)">
          <g className="w07-scroll">
            <text x="432" y="320" fill="var(--wk)" style={{ fontSize: 16 }}>HAPPY CODING</text>
          </g>
        </g>
        <text x="432" y="348" fill="var(--line-2)" style={{ fontSize: 16 }}>POP-168</text>
      </g>
    </svg>
  );
}
