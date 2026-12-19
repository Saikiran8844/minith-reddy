import type { Stage } from "@/lib/content";

/**
 * Bespoke dark-editorial SVG motion graphics for each of the 8 workflow stages.
 * Replaces static white "card / chat" boxes with living visual metaphors.
 */

function Discover() {
  const blips = [
    { x: 74, y: 30, r: 4.5, d: "0s" },
    { x: 30, y: 66, r: 4, d: "0.7s" },
    { x: 78, y: 70, r: 5, d: "1.4s" },
    { x: 34, y: 26, r: 3.5, d: "2.1s" },
    { x: 58, y: 40, r: 3.5, d: "0.35s" },
    { x: 46, y: 78, r: 4, d: "1.8s" },
  ];
  return (
    <div className="relative flex h-[22em] w-[22em] items-center justify-center">
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="radarCone" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff5a2b" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff5a2b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="46" fill="none" stroke="#eee7da" strokeOpacity="0.12" strokeWidth="0.6" />
        <circle cx="50" cy="50" r="32" fill="none" stroke="#eee7da" strokeOpacity="0.15" strokeWidth="0.6" strokeDasharray="2 2" />
        <circle cx="50" cy="50" r="18" fill="none" stroke="#ff5a2b" strokeOpacity="0.35" strokeWidth="0.6" />
        <line x1="4" y1="50" x2="96" y2="50" stroke="#eee7da" strokeOpacity="0.1" strokeWidth="0.5" />
        <line x1="50" y1="4" x2="50" y2="96" stroke="#eee7da" strokeOpacity="0.1" strokeWidth="0.5" />

        {/* Sweeping radar beam */}
        <g style={{ transformOrigin: "50px 50px", animation: "spin-slow 4.2s linear infinite" }}>
          <path d="M50,50 L50,4 A46,46 0 0,1 89,27 Z" fill="url(#radarCone)" />
          <line x1="50" y1="50" x2="50" y2="4" stroke="#ff5a2b" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Discovered creator blips */}
        {blips.map((b, i) => (
          <g key={i} data-art-bit>
            <circle
              cx={b.x}
              cy={b.y}
              r={b.r * 2.1}
              fill="#ff5a2b"
              fillOpacity="0.22"
              style={{
                transformOrigin: `${b.x}px ${b.y}px`,
                animation: `resume-ping 2.6s ${b.d} ease-out infinite`,
              }}
            />
            <circle cx={b.x} cy={b.y} r={b.r} fill={i % 2 === 0 ? "#ff5a2b" : "#eee7da"} />
          </g>
        ))}

        <circle cx="50" cy="50" r="5" fill="#ff5a2b" />
        <circle cx="50" cy="50" r="2" fill="#0e0d0b" />
      </svg>
      <span className="eyebrow absolute -bottom-[2.1em] text-[0.75em] text-bone/75">
        Scanning Instagram · Facebook · Regional reels
      </span>
    </div >
  );
}

  function Research() {
    const rings = [
      { label: "Audience fit", r: 44, dash: 0.88, color: "#ff5a2b" },
      { label: "Category", r: 36, dash: 0.78, color: "#c7a27a" },
      { label: "Engagement", r: 28, dash: 0.84, color: "#eee7da" },
      { label: "Reach", r: 20, dash: 0.72, color: "#ff5a2b" },
      { label: "Relevance", r: 12, dash: 0.92, color: "#c7a27a" },
    ];
    return (
            <div className="flex flex-col items-center gap-[1.8em] sm:flex-row sm:gap-[3em]">
              <div className="relative h-[19em] w-[19em] shrink-0">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                  {rings.map((ring) => (
                    <g key={ring.label}>
                      <circle
                        cx="50"
                        cy="50"
                        r={ring.r}
                        fill="none"
                        stroke="#eee7da"
                        strokeOpacity="0.1"
                        strokeWidth="3.6"
                      />
                      <circle
                        data-art-line
                        cx="50"
                        cy="50"
                        r={ring.r}
                        fill="none"
                        stroke={ring.color}
                        strokeWidth="3.6"
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray={`${ring.dash} 1`}
                      />
                    </g>
                  ))}
                </svg>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="h-[0.7em] w-[0.7em] rounded-full bg-flare" />
                </div>
              </div>

                    <ul className="space-y-[0.75em] text-[0.95em]">
                      {rings.map((ring, i) => (
                        <li key={ring.label} data-art-bit className="flex items-center gap-[0.8em] text-bone/90">
                          <span className="h-[0.65em] w-[0.65em] rounded-full" style={{ background: ring.color }} aria-hidden="true" />
                          <span className="text-[0.8em] tabular-nums text-bone/50">0{i + 1}</span>
                          <span className="font-medium tracking-wide">{ring.label}</span>
                        </li>
                      ))}
                    </ul>
    </div>
            );
}

            function Outreach() {
  const targets = [
            {x: 86, y: 18, c: "#ff5a2b" },
            {x: 92, y: 46, c: "#eee7da" },
            {x: 84, y: 76, c: "#c7a27a" },
            {x: 64, y: 88, c: "#ff5a2b" },
            ];
            return (
    <div className="relative h-[20em] w-[28em] max-w-full">
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
        {targets.map((t, i) => (
          <g key={i}>
            <path
              d={`M 14 52 Q 48 ${i % 2 === 0 ? 12 : 84}, ${t.x} ${t.y}`}
              fill="none"
              stroke="#eee7da"
              strokeOpacity="0.16"
              strokeWidth="0.9"
            />
            <path
              d={`M 14 52 Q 48 ${i % 2 === 0 ? 12 : 84}, ${t.x} ${t.y}`}
              fill="none"
              stroke={t.c}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="6 14"
              style={{ animation: `dash-flow ${1.6 + i * 0.25}s linear infinite` }}
            />
            <circle
              cx={t.x}
              cy={t.y}
              r="7.5"
              fill={t.c}
              fillOpacity="0.2"
              style={{
                transformOrigin: `${t.x}px ${t.y}px`,
                animation: `resume-ping 2.2s ${i * 0.35}s ease-out infinite`,
              }}
            />
            <circle cx={t.x} cy={t.y} r="4.2" fill={t.c} data-art-bit />
          </g>
        ))}

            {/* Expanding origin pulse rings */}
            {[1, 2, 3].map((k) => (
              <circle
                key={k}
                cx="14"
                cy="52"
                r={9 + k * 7}
                fill="none"
                stroke="#ff5a2b"
                strokeOpacity={0.45 - k * 0.1}
                strokeWidth="0.8"
                style={{
                  transformOrigin: "14px 52px",
                  animation: `resume-ping 2.6s ${k * 0.45}s ease-out infinite`,
                }}
              />
            ))}
            <circle cx="14" cy="52" r="9.5" fill="#ff5a2b" />
            <text x="14" y="53" textAnchor="middle" dominantBaseline="middle" className="fill-ink text-[5px] font-bold uppercase">
              Ping
            </text>
          </svg>
          <p className="eyebrow absolute -bottom-[1.6em] inset-x-0 text-center text-[0.72em] text-bone/75">
            Direct, personalised creator signal
          </p>
        </div>
        );
}

        function Negotiate() {
  const axes = [
        {left: "Pricing", w: 78 },
        {left: "Deliverables", w: 92 },
        {left: "Timeline", w: 84 },
        {left: "Usage & specs", w: 70 },
        ];
        return (
                <div className="w-[27em] max-w-full space-y-[1.4em]">
                  {axes.map((a, i) => (
                    <div key={a.left} data-art-bit className="space-y-[0.55em]">
                      <div className="flex items-center justify-between text-[0.82em] uppercase tracking-[0.14em] text-bone/75">
                        <span>{a.left}</span>
                        <span className="text-flare">Aligned</span>
                      </div>
                      <div className="relative h-[0.7em] w-full overflow-hidden rounded-full bg-bone/10">
                        <span
                          data-art-fill
                          className="absolute inset-y-0 left-0 rounded-full"
                          style={{
                            width: `${a.w}%`,
                            background: i % 2 === 0 ? "linear-gradient(90deg, #c7a27a, #ff5a2b)" : "linear-gradient(90deg, #eee7da, #ff5a2b)",
                          }}
                        />
                        <span
                          className="absolute top-1/2 h-[1.15em] w-[1.15em] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-bone"
                          style={{ left: `${a.w}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-center pt-[0.6em]">
                    <span className="inline-flex items-center gap-[0.6em] rounded-full border border-flare/60 bg-flare/15 px-[1.3em] py-[0.55em] text-[0.82em] font-semibold uppercase tracking-[0.14em] text-flare">
                      <span className="h-[0.5em] w-[0.5em] rounded-full bg-flare" />
                      Terms locked
                    </span>
                  </div>
              </div>
            );
}

            function Collaborate() {
  return (
            <div className="relative flex h-[20em] w-[28em] max-w-full items-center justify-center">
              <svg viewBox="0 0 140 90" className="h-full w-full overflow-visible" aria-hidden="true">
                <defs>
                  <radialGradient id="synergyGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ff5a2b" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#ff5a2b" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Left orbit: Brand */}
                <g data-art-bit style={{ transformOrigin: "50px 45px", animation: "float-y 4.2s ease-in-out infinite" }}>
                  <circle cx="52" cy="45" r="29" fill="none" stroke="#eee7da" strokeWidth="1.2" strokeOpacity="0.7" />
                  <circle cx="52" cy="45" r="23" fill="none" stroke="#eee7da" strokeWidth="0.6" strokeDasharray="3 4" strokeOpacity="0.35" className="spin-slow" style={{ transformOrigin: "52px 45px" }} />
                  <text x="36" y="46" textAnchor="middle" dominantBaseline="middle" className="fill-bone text-[6px] font-bold uppercase tracking-[0.15em]">
                    Brand
                  </text>
                </g>

                {/* Right orbit: Creator */}
                <g data-art-bit style={{ transformOrigin: "88px 45px", animation: "float-y 4.2s 0.6s ease-in-out infinite" }}>
                  <circle cx="88" cy="45" r="29" fill="none" stroke="#c7a27a" strokeWidth="1.2" strokeOpacity="0.8" />
                  <circle cx="88" cy="45" r="23" fill="none" stroke="#c7a27a" strokeWidth="0.6" strokeDasharray="3 4" strokeOpacity="0.4" className="spin-slow" style={{ transformOrigin: "88px 45px", animationDirection: "reverse" }} />
                  <text x="104" y="46" textAnchor="middle" dominantBaseline="middle" className="fill-clay text-[6px] font-bold uppercase tracking-[0.15em]">
                    Creator
                  </text>
                </g>

                {/* Overlapping synergy core */}
                <circle cx="70" cy="45" r="18" fill="url(#synergyGlow)" style={{ animation: "glow-pulse 2.8s ease-in-out infinite" }} />
                <circle cx="70" cy="45" r="9.5" fill="#ff5a2b" />
                <text x="70" y="45.8" textAnchor="middle" dominantBaseline="middle" className="fill-ink text-[5.5px] font-extrabold uppercase">
                  Brief
                </text>
              </svg>
              <p className="eyebrow absolute -bottom-[1.2em] text-[0.72em] text-bone/75">
                Brand objectives × authentic creator voice
              </p>
            </div>
            );
}

              function Deliver() {
                const stops = [
                  { x: 14, label: "Brief" },
                  { x: 50, label: "Dispatch" },
                  { x: 86, label: "Payment" },
                ];
                return (
    <div className="relative flex h-[18em] w-[29em] max-w-full flex-col justify-center">
      <svg viewBox="0 0 100 50" className="w-full overflow-visible" aria-hidden="true">
        <path
          d="M 14 26 Q 32 6, 50 26 T 86 26"
          fill="none"
          stroke="#eee7da"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
        <path
          d="M 14 26 Q 32 6, 50 26 T 86 26"
          fill="none"
          stroke="#ff5a2b"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="8 12"
          style={{ animation: "dash-flow 1.4s linear infinite" }}
        />
        {stops.map((s, i) => (
          <g key={s.label} data-art-bit>
            <circle
              cx={s.x}
              cy="26"
              r="9"
              fill={i === 1 ? "#ff5a2b" : "#171512"}
              stroke="#ff5a2b"
              strokeWidth="1.4"
            />
            <text
              x={s.x}
              y="26.8"
              textAnchor="middle"
              dominantBaseline="middle"
              className={`text-[5.5px] font-bold ${i === 1 ? "fill-ink" : "fill-bone"}`}
            >
              0{i + 1}
            </text>
            <text
              x={s.x}
              y="43"
              textAnchor="middle"
              className="fill-bone/80 text-[5px] font-semibold uppercase tracking-[0.12em]"
            >
              {s.label}
            </text>
          </g>
        ))}
      </svg>
                    <p className="eyebrow mt-[1em] text-center text-[0.72em] text-bone/75">
                      Logistics &amp; payouts coordinated end to end
                    </p>
                  </div>
                );
              }

            function FollowUp() {
  const cols = 7;
            const rows = 4;
            const active = new Set([2, 5, 9, 12, 16, 19, 23, 26]);
            return (
                <div className="w-[27em] max-w-full">
                  <div className="grid grid-cols-7 gap-[0.65em]">
                    {Array.from({ length: cols * rows }).map((_, i) => {
                      const isBeat = active.has(i);
                      return (
                        <div
                          key={i}
                          data-art-bit={isBeat ? "" : undefined}
                          className={`relative flex aspect-square items-center justify-center rounded-[0.6em] border ${isBeat
                              ? "border-flare bg-flare text-ink"
                              : "border-bone/10 bg-bone/[0.04]"
                            }`}
                          style={
                            isBeat
                              ? {
                                animation: `glow-pulse ${2 + (i % 4) * 0.4}s ease-in-out infinite`,
                                animationDelay: `${(i % 7) * 0.14}s`,
                              }
                              : undefined
                          }
                        >
                          {isBeat && <span className="h-[0.45em] w-[0.45em] rounded-full bg-ink" />}
                        </div>
                      );
                    })}
                  </div>
                    <div className="mt-[1.4em] flex items-center justify-between text-[0.75em] uppercase tracking-[0.14em] text-bone/70">
                      <span>Posting milestones</span>
                      <span className="text-flare">On schedule</span>
                    </div>
                </div>
                );
}

                function Growth() {
  const nodes = [
                [50, 50],
                [18, 22],
                [82, 20],
                [12, 70],
                [88, 72],
                [34, 88],
                [66, 90],
                [28, 40],
                [74, 44],
                [50, 12],
                ];
                return (
                    <div className="relative h-[21em] w-[26em] max-w-full">
                      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                        <circle cx="50" cy="50" r="38" fill="none" stroke="#eee7da" strokeOpacity="0.08" strokeDasharray="2 4" className="spin-slow" style={{ transformOrigin: "50px 50px" }} />
                        {nodes.slice(1).map(([x, y], i) => (
          <g key={i}>
            <line x1="50" y1="50" x2={x} y2={y} stroke="#eee7da" strokeOpacity="0.16" strokeWidth="0.5" />
            <line
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke="#ff5a2b"
              strokeOpacity="0.8"
              strokeWidth="0.8"
              strokeDasharray="4 10"
              style={{ animation: `dash-flow ${1.5 + (i % 3) * 0.3}s linear infinite` }}
            />
          </g>
                        ))}
                      </svg>
                      {nodes.map(([x, y], i) => (
                        <span
                          key={i}
                          data-art-bit
                          aria-hidden="true"
                          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${
                            i === 0 ? "bg-flare shadow-[0_0_24px_rgba(255,90,43,0.75)]" : "border border-bone/65 bg-ink"
                          }`}
                          style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            width: i === 0 ? "5.2em" : "2.1em",
                            height: i === 0 ? "5.2em" : "2.1em",
                          }}
                        />
                      ))}
                        <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[0.95em] font-extrabold text-ink">
                          1,000+
                        </p>
                          <p className="eyebrow absolute -bottom-[1.8em] inset-x-0 text-center text-[0.72em] text-bone/75">
                            Compounding repeat creator network
                          </p>
                        </div>
                        );
}

                        export default function Artifact({kind}: {kind: Stage["artifact"] }) {
  switch (kind) {
    case "feed":
                        return <Discover />;
                        case "profile":
                        return <Research />;
                        case "dm":
                        return <Outreach />;
                        case "brief":
                        return <Negotiate />;
                        case "collab":
                        return <Collaborate />;
                        case "parcel":
                        return <Deliver />;
                        case "calendar":
                        return <FollowUp />;
                        case "growth":
                        return <Growth />;
  }
}
