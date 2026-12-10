/** Week 05 — Intelligent Systems: image-processing fundamentals — pixels, a 3×3 kernel sliding across them, the feature map it makes, and a class. */
export default function Week05Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="A 10 by 10 pixel image of a circle with a 3 by 3 kernel sliding across it, building a feature map of the circle's outline, which leads to the class label circle."
    >
      <style>{`
        .draw.play .w05-x{animation:w05-x 4s steps(8) 3.8s infinite}
        .draw.play .w05-y{animation:w05-y 32s steps(8) 3.8s infinite}
        @keyframes w05-x{to{transform:translateX(144px)}}
        @keyframes w05-y{to{transform:translateY(144px)}}
        @media (prefers-reduced-motion:reduce){.draw.play .w05-x,.draw.play .w05-y{animation:none}}
      `}</style>

      {/* input: pixels */}
      <text className="fade" x="40" y="102" fill="var(--line-2)" style={{ "--t": 0 } as React.CSSProperties}>PIXELS</text>
      <path
        className="fade"
        d="M94 130H166V148H184V166H202V238H184V256H166V274H94V256H76V238H58V166H76V148H94Z"
        fill="var(--line-2)"
        style={{ "--t": 0.6 } as React.CSSProperties}
      />
      <path
        className="clip"
        d="M58 112V292M76 112V292M94 112V292M112 112V292M130 112V292M148 112V292M166 112V292M184 112V292M202 112V292M40 130H220M40 148H220M40 166H220M40 184H220M40 202H220M40 220H220M40 238H220M40 256H220M40 274H220"
        stroke="var(--line-3)"
        strokeWidth="1"
        style={{ "--t": 0.3 } as React.CSSProperties}
      />
      {/* frames are open paths from mid-edge with a 2 px overlap, so no seam shows at the start point */}
      <path className="ln" pathLength="1" d="M130 112H220V292H40V112H132" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 0.1 } as React.CSSProperties} />

      {/* output: feature map (the outline) */}
      <text className="fade" x="290" y="120" fill="var(--line-2)" style={{ "--t": 1.3 } as React.CSSProperties}>FEATURE MAP</text>
      <path
        className="clip"
        d="M308 130V274M326 130V274M344 130V274M362 130V274M380 130V274M398 130V274M416 130V274M290 148H434M290 166H434M290 184H434M290 202H434M290 220H434M290 238H434M290 256H434"
        stroke="var(--line-3)"
        strokeWidth="1"
        style={{ "--t": 1.5 } as React.CSSProperties}
      />
      <path
        className="clip"
        d="M326 130h72v18h-72zM326 256h72v18h-72zM290 166h18v72h-18zM416 166h18v72h-18zM308 148h18v18h-18zM398 148h18v18h-18zM308 238h18v18h-18zM398 238h18v18h-18z"
        fill="var(--line-2)"
        style={{ "--t": 2 } as React.CSSProperties}
      />
      <path className="ln" pathLength="1" d="M362 130H434V274H290V130H364" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 1.4 } as React.CSSProperties} />

      {/* highlight: the 3×3 kernel and the output cell it writes, scanning together */}
      <g className="fade" style={{ "--t": 1.1 } as React.CSSProperties}>
        <g className="w05-y">
          <g className="w05-x" stroke="var(--wk)">
            <rect x="40" y="112" width="54" height="54" strokeWidth="2" />
            <path d="M58 112V166M76 112V166M40 130H94M40 148H94" strokeWidth="1" />
            <path d="M94 112L290 130M94 166L290 148" strokeWidth="1" strokeDasharray="3 3" />
            <rect x="290" y="130" width="18" height="18" strokeWidth="2" />
          </g>
        </g>
      </g>
      <g className="fade" style={{ "--t": 1.2 } as React.CSSProperties}>
        <rect x="40" y="309" width="10" height="10" stroke="var(--wk)" strokeWidth="2" />
        <text x="60" y="318" fill="var(--line-2)">KERNEL 3×3</text>
      </g>

      {/* to a class */}
      <path className="ln" pathLength="1" d="M452 202H508L500 197L508 202L500 207" stroke="var(--line-1)" strokeWidth="2" strokeLinejoin="round" style={{ "--t": 2.6 } as React.CSSProperties} />
      <text className="fade" x="520" y="164" fill="var(--line-2)" style={{ "--t": 2.8 } as React.CSSProperties}>CLASS</text>
      <path className="ln" pathLength="1" d="M596 176H666A6 6 0 0 1 672 182V222A6 6 0 0 1 666 228H526A6 6 0 0 1 520 222V182A6 6 0 0 1 526 176H598" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 2.8 } as React.CSSProperties} />
      <text className="fade" x="596" y="206" textAnchor="middle" fill="var(--line-1)" style={{ "--t": 3.2 } as React.CSSProperties}>
        CIRCLE
      </text>

      <text className="fade" x="40" y="392" fill="var(--line-2)" style={{ "--t": 3.4 } as React.CSSProperties}>
        FUNDAMENTALS OF IMAGE PROCESSING
      </text>
    </svg>
  );
}
