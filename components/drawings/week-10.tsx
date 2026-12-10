/** Week 10 — Game: a two-player game on one screen, built in Unity and uploaded to itch.io for Game Jam #40. */
export default function Week10Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="Two pixel players sharing one game screen and one keyboard, and the game going from Unity to a WebGL build to an itch.io upload before the 12 November 2026 deadline."
    >
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* monitor, stand and the shared keyboard */}
        <rect className="ln" pathLength="1" x="48" y="40" width="376" height="248" rx="10" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0 } as React.CSSProperties} />
        <rect className="ln" pathLength="1" x="60" y="52" width="352" height="224" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 0.2 } as React.CSSProperties} />
        <path className="ln" pathLength="1" d="M224 288 V304 M248 288 V304 M196 304 H276" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.3 } as React.CSSProperties} />
        <rect className="ln" pathLength="1" x="128" y="320" width="216" height="56" rx="6" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.4 } as React.CSSProperties} />
        <g className="fade" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 0.7 } as React.CSSProperties}>
          <rect x="164" y="330" width="16" height="16" rx="2" />
          <rect x="144" y="350" width="16" height="16" rx="2" />
          <rect x="164" y="350" width="16" height="16" rx="2" />
          <rect x="184" y="350" width="16" height="16" rx="2" />
          <rect x="212" y="350" width="48" height="16" rx="2" />
          <rect x="292" y="330" width="16" height="16" rx="2" />
          <rect x="272" y="350" width="16" height="16" rx="2" />
          <rect x="292" y="350" width="16" height="16" rx="2" />
          <rect x="312" y="350" width="16" height="16" rx="2" />
        </g>

        {/* playfield: ground, a platform and coins */}
        <path className="clip" d="M60 252 H412" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 0.4 } as React.CSSProperties} />
        <path
          className="clip"
          d="M92 252 V276 M124 252 V276 M156 252 V276 M188 252 V276 M220 252 V276 M252 252 V276 M284 252 V276 M316 252 V276 M348 252 V276 M380 252 V276"
          stroke="var(--line-3)"
          strokeWidth="1"
          style={{ "--t": 0.5 } as React.CSSProperties}
        />
        <path className="ln" pathLength="1" d="M204 148 H268 V164 H204 Z M220 148 V164 M236 148 V164 M252 148 V164" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 0.6 } as React.CSSProperties} />
        <g className="fade" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 1.3 } as React.CSSProperties}>
          <circle cx="220" cy="132" r="5" />
          <circle cx="236" cy="132" r="5" />
          <circle cx="252" cy="132" r="5" />
        </g>

        {/* two players, one screen */}
        <g stroke="var(--line-1)" strokeWidth="2">
          <polygon className="ln" pathLength="1" points="112,188 136,188 136,212 144,212 144,220 152,220 152,228 144,228 144,252 128,252 128,236 120,236 120,252 104,252 104,212 112,212" style={{ "--t": 0.8 } as React.CSSProperties} />
          <polygon className="ln" pathLength="1" points="360,188 336,188 336,212 328,212 328,220 320,220 320,228 328,228 328,252 344,252 344,236 352,236 352,252 368,252 368,212 360,212" style={{ "--t": 1.0 } as React.CSSProperties} />
        </g>
        <g fill="var(--line-2)">
          <rect className="fade" x="166" y="222" width="4" height="4" style={{ "--t": 1.5 } as React.CSSProperties} />
          <rect className="fade" x="182" y="222" width="4" height="4" style={{ "--t": 1.6 } as React.CSSProperties} />
          <rect className="fade" x="198" y="222" width="4" height="4" style={{ "--t": 1.7 } as React.CSSProperties} />
        </g>
        <g className="fade" fill="var(--line-2)" textAnchor="middle" style={{ "--t": 1.2 } as React.CSSProperties}>
          <text x="236" y="80">2 PLAYERS · 1 SCREEN</text>
          <text x="128" y="176">P1</text>
          <text x="344" y="176">P2</text>
        </g>

        {/* build and upload */}
        <g stroke="var(--line-2)" strokeWidth="2">
          <path className="ln" pathLength="1" d="M428 70 H474 M468 64 L474 70 L468 76" style={{ "--t": 1.8 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M576 92 V124 M570 118 L576 124 L582 118" style={{ "--t": 2.2 } as React.CSSProperties} />
          <path className="ln" pathLength="1" d="M576 172 V204 M570 198 L576 204 L582 198" style={{ "--t": 2.5 } as React.CSSProperties} />
        </g>
        <g stroke="var(--line-1)" strokeWidth="2">
          <rect className="ln" pathLength="1" x="480" y="48" width="192" height="44" rx="4" style={{ "--t": 1.9 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="480" y="128" width="192" height="44" rx="4" style={{ "--t": 2.3 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="480" y="208" width="192" height="44" rx="4" style={{ "--t": 2.6 } as React.CSSProperties} />
        </g>
        <g fill="var(--line-2)">
          <text className="fade" x="496" y="74" style={{ "--t": 2.1 } as React.CSSProperties}>UNITY</text>
          <text className="fade" x="496" y="154" style={{ "--t": 2.4 } as React.CSSProperties}>WEBGL BUILD</text>
          <g className="fade" style={{ "--t": 2.7 } as React.CSSProperties}>
            <text x="496" y="234">ITCH.IO</text>
            <text x="480" y="290">UPLOAD · GAME JAM #40</text>
          </g>
        </g>
        <rect className="ln" pathLength="1" x="480" y="300" width="192" height="14" rx="3" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 2.8 } as React.CSSProperties} />
        {/* highlight: the upload bar */}
        <rect className="clip" x="483" y="303" width="186" height="8" rx="1" fill="var(--wk)" style={{ "--t": 3.0 } as React.CSSProperties} />
        <g className="fade" style={{ "--t": 3.4 } as React.CSSProperties}>
          <text x="480" y="350" fill="var(--line-2)">DEADLINE</text>
          <text x="480" y="372" fill="var(--line-1)">12 NOV 2026 · 11:59 PM</text>
        </g>
      </g>
    </svg>
  );
}
