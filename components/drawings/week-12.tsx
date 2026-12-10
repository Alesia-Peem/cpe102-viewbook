/** Week 12 — Operating Systems: the virtual machine stack from the lab, and an SSH terminal into the guest. */
export default function Week12Drawing() {
  return (
    <svg
      className="draw"
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="A layered stack of hardware, host OS, the VMware Workstation hypervisor and an Ubuntu Server guest running Apache, PHP and MySQL, next to an SSH terminal with a blinking cursor."
    >
      <style>{`
        .draw.play .w12-cur { animation: w12-blink 1.1s steps(1, end) 3.8s infinite; }
        @keyframes w12-blink { 50% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .draw.play .w12-cur { animation: none; } }
      `}</style>
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* the stack, built from the bottom up */}
        <g stroke="var(--line-1)" strokeWidth="2">
          <rect className="ln" pathLength="1" x="48" y="328" width="384" height="48" rx="3" style={{ "--t": 0 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="48" y="270" width="384" height="48" rx="3" style={{ "--t": 0.3 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="48" y="212" width="384" height="48" rx="3" style={{ "--t": 0.6 } as React.CSSProperties} />
        </g>
        <g fill="var(--line-2)">
          <g className="fade" style={{ "--t": 0.4 } as React.CSSProperties}>
            <text x="64" y="356">HARDWARE</text>
            <text x="416" y="356" textAnchor="end">CPU · RAM · DISK · NIC</text>
          </g>
          <g className="fade" style={{ "--t": 0.7 } as React.CSSProperties}>
            <text x="64" y="298">HOST OS</text>
            <text x="416" y="298" textAnchor="end">WINDOWS / MACOS</text>
          </g>
          <g className="fade" style={{ "--t": 1.0 } as React.CSSProperties}>
            <text x="64" y="240">HYPERVISOR</text>
            <text x="416" y="240" textAnchor="end">VMWARE WORKSTATION</text>
          </g>
        </g>

        {/* the virtual machine */}
        <rect className="clip" x="60" y="88" width="360" height="116" rx="4" stroke="var(--line-2)" strokeWidth="1" strokeDasharray="5 6" style={{ "--t": 1.6 } as React.CSSProperties} />
        <text className="fade" x="60" y="76" fill="var(--line-2)" style={{ "--t": 1.8 } as React.CSSProperties}>
          VIRTUAL MACHINE · 4 GB · 2 CORES
        </text>
        {/* highlight: the guest OS layer */}
        <rect className="ln" pathLength="1" x="72" y="148" width="336" height="44" rx="3" stroke="var(--wk)" strokeWidth="2" style={{ "--t": 0.9 } as React.CSSProperties} />
        <g className="fade" style={{ "--t": 1.2 } as React.CSSProperties}>
          <text x="88" y="174" fill="var(--line-2)">GUEST OS</text>
          <text x="392" y="174" fill="var(--line-1)" textAnchor="end">UBUNTU SERVER</text>
        </g>
        <g stroke="var(--line-2)" strokeWidth="1">
          <rect className="ln" pathLength="1" x="72" y="100" width="104" height="36" rx="3" style={{ "--t": 1.2 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="188" y="100" width="104" height="36" rx="3" style={{ "--t": 1.3 } as React.CSSProperties} />
          <rect className="ln" pathLength="1" x="304" y="100" width="104" height="36" rx="3" style={{ "--t": 1.4 } as React.CSSProperties} />
        </g>
        <g className="fade" fill="var(--line-2)" textAnchor="middle" style={{ "--t": 1.5 } as React.CSSProperties}>
          <text x="124" y="122">APACHE</text>
          <text x="240" y="122">PHP</text>
          <text x="356" y="122">MYSQL</text>
        </g>

        {/* SSH from the host into the guest */}
        <g stroke="var(--line-2)" strokeWidth="1">
          <path className="ln" pathLength="1" d="M408 170 H472" style={{ "--t": 2.3 } as React.CSSProperties} />
          <circle className="fade" cx="408" cy="170" r="3" fill="var(--line-2)" style={{ "--t": 2.3 } as React.CSSProperties} />
        </g>
        <rect className="ln" pathLength="1" x="472" y="88" width="200" height="196" rx="6" stroke="var(--line-1)" strokeWidth="2" style={{ "--t": 2.0 } as React.CSSProperties} />
        <path className="clip" d="M472 112 H672" stroke="var(--line-2)" strokeWidth="1" style={{ "--t": 2.2 } as React.CSSProperties} />
        <g className="fade" fill="var(--line-2)" style={{ "--t": 2.4 } as React.CSSProperties}>
          <text x="488" y="105">SSH</text>
          <text x="656" y="105" textAnchor="end">PORT 22</text>
        </g>
        <g stroke="var(--line-3)" strokeWidth="2">
          <path className="clip" d="M488 140 H616" style={{ "--t": 2.5 } as React.CSSProperties} />
          <path className="clip" d="M488 160 H568" style={{ "--t": 2.6 } as React.CSSProperties} />
          <path className="clip" d="M488 180 H640" style={{ "--t": 2.7 } as React.CSSProperties} />
          <path className="clip" d="M488 200 H592" style={{ "--t": 2.8 } as React.CSSProperties} />
        </g>
        <g className="fade" style={{ "--t": 3.1 } as React.CSSProperties}>
          <text x="488" y="240" fill="var(--line-1)">$</text>
          <rect className="w12-cur" x="502" y="229" width="9" height="14" fill="var(--line-1)" />
        </g>
        <g className="fade" fill="var(--line-2)" style={{ "--t": 3.3 } as React.CSSProperties}>
          <text x="472" y="316">$ MEANS YOU ARE</text>
          <text x="472" y="338">INSIDE THE SERVER</text>
        </g>
      </g>
    </svg>
  );
}
