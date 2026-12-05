import type { Project } from "@/data/resume";

/**
 * Lightweight, theme-aware SVG illustrations for each project type.
 * They stand in for screenshots of confidential client work.
 */
export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  const common = "absolute inset-0 h-full w-full";
  switch (kind) {
    case "map":
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <g stroke="var(--contour)" fill="none">
            {[30, 55, 80, 105, 130, 155].map((r, i) => (
              <ellipse key={r} cx="290" cy="80" rx={r * 1.25} ry={r * 0.85} transform={`rotate(${i * 4} 290 80)`} />
            ))}
          </g>
          <path d="M20 180 L120 120 L190 150 L260 70 L380 110" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M40 60 L110 90 L150 40 L220 60" fill="none" stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="5 5" />
          {[[120, 120], [190, 150], [260, 70]].map(([x, y]) => (
            <g key={`${x}`}>
              <circle cx={x} cy={y} r="9" fill="var(--accent)" opacity="0.2" />
              <circle cx={x} cy={y} r="4" fill="var(--card)" stroke="var(--accent)" strokeWidth="2" />
            </g>
          ))}
          <rect x="24" y="20" width="96" height="26" rx="8" fill="var(--card)" stroke="var(--card-border)" />
          <circle cx="38" cy="33" r="4" fill="var(--accent-2)" />
          <rect x="48" y="30" width="60" height="6" rx="3" fill="var(--muted)" opacity="0.4" />
        </svg>
      );
    case "trace": {
      // Fiber cable fanning into colour-coded strands; one strand is traced end to end.
      const strands = ["#3b82f6", "#f97316", "#22c55e", "#a16207", "#94a3b8", "#e5e7eb"];
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <g stroke="var(--contour)" fill="none">
            {[30, 55, 80, 105].map((r) => (
              <ellipse key={r} cx="330" cy="60" rx={r * 1.3} ry={r * 0.8} />
            ))}
          </g>
          {/* Cable in */}
          <path d="M-10 110 H 90" stroke="var(--muted)" strokeOpacity="0.35" strokeWidth="14" strokeLinecap="round" />
          {/* Strands fan out from splice closure */}
          {strands.map((c, i) => {
            const y = 70 + i * 23;
            const traced = i === 1;
            return (
              <g key={c}>
                <path
                  d={`M110 110 C 160 110, 170 ${y}, 220 ${y} H 330`}
                  fill="none"
                  stroke={c}
                  strokeWidth={traced ? 3 : 1.5}
                  strokeOpacity={traced ? 1 : 0.35}
                />
                {traced && (
                  <path
                    d={`M110 110 C 160 110, 170 ${y}, 220 ${y} H 330`}
                    fill="none"
                    stroke="var(--card)"
                    strokeWidth="1.5"
                    className="animate-flow"
                  />
                )}
                <circle cx="330" cy={y} r={traced ? 6 : 3.5} fill={traced ? c : "var(--card)"} stroke={c} strokeOpacity={traced ? 1 : 0.5} strokeWidth="1.5" />
              </g>
            );
          })}
          {/* Splice closure */}
          <rect x="84" y="88" width="34" height="44" rx="10" fill="var(--card)" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="101" cy="110" r="4" fill="var(--accent)" />
          <rect x="16" y="172" width="92" height="22" rx="11" fill="var(--card)" stroke="var(--card-border)" />
          <text x="62" y="187" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
            trace · F02
          </text>
        </svg>
      );
    }
    case "deploy":
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <g transform="translate(0 14)">
          {/* Pipeline stages */}
          {["build", "test", "deploy"].map((stage, i) => {
            const x = 30 + i * 92;
            return (
              <g key={stage}>
                {i > 0 && (
                  <line x1={x - 22} y1="62" x2={x} y2="62" stroke="var(--accent)" strokeWidth="2" className="animate-flow" />
                )}
                <rect x={x} y="40" width="70" height="44" rx="12" fill="var(--card)" stroke="var(--card-border)" />
                <circle cx={x + 18} cy="62" r="8" fill="var(--accent)" opacity="0.18" />
                <path d={`M${x + 14} 62 l3 3 6 -6`} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <text x={x + 32} y="66" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">{stage}</text>
              </g>
            );
          })}
          <path d="M311 84 V 112 H 200 V 124 M311 112 H 330 V 124" fill="none" stroke="var(--card-border)" strokeWidth="1.5" />
          </g>
          {/* Old instance going down */}
          <g opacity="0.45">
            <rect x="150" y="132" width="100" height="56" rx="12" fill="var(--card)" stroke="var(--card-border)" strokeDasharray="4 4" />
            <rect x="164" y="148" width="50" height="6" rx="3" fill="var(--muted)" opacity="0.5" />
            <rect x="164" y="162" width="34" height="6" rx="3" fill="var(--muted)" opacity="0.4" />
            <path d="M228 150 l10 10 M238 150 l-10 10" stroke="var(--accent-2)" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* New instance up */}
          <rect x="280" y="132" width="100" height="56" rx="12" fill="var(--card)" stroke="var(--accent)" strokeOpacity="0.6" />
          <rect x="294" y="148" width="50" height="6" rx="3" fill="var(--foreground)" opacity="0.4" />
          <rect x="294" y="162" width="34" height="6" rx="3" fill="var(--accent)" opacity="0.7" />
          <path d="M362 162 v-12 m-5 5 l5 -5 5 5" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="30" y="166" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">$ linux</text>
        </svg>
      );
    case "support":
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <g transform="translate(0 16)">
          <rect x="40" y="28" width="210" height="164" rx="14" fill="var(--card)" stroke="var(--card-border)" />
          {[
            ["resolved", "var(--accent)"],
            ["resolved", "var(--accent)"],
            ["in review", "var(--accent-2)"],
            ["resolved", "var(--accent)"],
          ].map(([label, c], i) => (
            <g key={i}>
              <rect x="56" y={46 + i * 36} width="90" height="6" rx="3" fill="var(--muted)" opacity="0.4" />
              <rect x="56" y={58 + i * 36} width="60" height="5" rx="2.5" fill="var(--muted)" opacity="0.2" />
              <rect x="168" y={44 + i * 36} width="66" height="20" rx="10" fill={c} opacity="0.15" />
              <text x="201" y={58 + i * 36} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={c}>{label}</text>
            </g>
          ))}
          </g>
          {/* Uptime bars */}
          <g>
            {Array.from({ length: 10 }, (_, i) => (
              <rect key={i} x={275 + i * 9} y="70" width="6" height="40" rx="2" fill={i === 6 ? "var(--accent-2)" : "var(--accent)"} opacity={i === 6 ? 0.8 : 0.55} />
            ))}
            <text x="275" y="128" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">SW · uptime</text>
          </g>
          {/* Wrench */}
          <g transform="translate(305 150) rotate(-45)">
            <rect x="-4" y="0" width="8" height="34" rx="4" fill="var(--accent)" opacity="0.8" />
            <circle cx="0" cy="-2" r="11" fill="none" stroke="var(--accent)" strokeWidth="6" strokeOpacity="0.8" />
          </g>
        </svg>
      );
    case "flow":
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <g fill="none" stroke="var(--accent)" strokeWidth="2">
            <path d="M110 110 C 150 110, 150 60, 190 60" className="animate-flow" />
            <path d="M110 110 C 150 110, 150 160, 190 160" className="animate-flow" />
            <path d="M250 60 C 290 60, 290 110, 320 110" className="animate-flow" />
            <path d="M250 160 C 290 160, 290 110, 320 110" className="animate-flow" />
          </g>
          {[
            [50, 85, "var(--accent-2)"],
            [190, 35, "var(--accent)"],
            [190, 135, "var(--accent)"],
            [320, 85, "var(--accent-2)"],
          ].map(([x, y, c], i) => (
            <g key={i}>
              <rect x={x as number} y={y as number} width="60" height="50" rx="12" fill="var(--card)" stroke="var(--card-border)" />
              <rect x={(x as number) + 18} y={(y as number) + 13} width="24" height="24" rx="6" fill={c as string} opacity="0.85" />
            </g>
          ))}
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          {[[90, 50], [90, 110], [90, 170]].map(([x, y], i) => (
            <line key={`l${i}`} x1={x} y1={y} x2="200" y2="110" stroke="var(--card-border)" strokeWidth="1.5" />
          ))}
          {[[310, 60], [310, 160]].map(([x, y], i) => (
            <line key={`r${i}`} x1="200" y1="110" x2={x} y2={y} stroke="var(--accent)" strokeWidth="1.5" className="animate-flow" />
          ))}
          <circle cx="200" cy="110" r="38" fill="var(--accent)" opacity="0.12" />
          <circle cx="200" cy="110" r="22" fill="var(--card)" stroke="var(--accent)" strokeWidth="2" />
          <path d="M200 99 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" fill="var(--accent)" />
          {["admin", "field", "client"].map((t, i) => (
            <g key={t}>
              <rect x="40" y={36 + i * 60} width="60" height="28" rx="14" fill="var(--card)" stroke="var(--card-border)" />
              <text x="70" y={54 + i * 60} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--muted)">{t}</text>
            </g>
          ))}
          {[44, 144].map((y) => (
            <rect key={y} x="300" y={y} width="70" height="32" rx="10" fill="var(--card)" stroke="var(--accent)" strokeOpacity="0.5" />
          ))}
        </svg>
      );
    case "cim":
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${70 + i * 18} ${40 + i * 18})`}>
              <rect width="150" height="110" rx="12" fill="var(--card)" stroke="var(--card-border)" />
              <rect x="14" y="14" width="70" height="6" rx="3" fill="var(--muted)" opacity="0.35" />
              <rect x="14" y="28" width="110" height="6" rx="3" fill="var(--muted)" opacity="0.2" />
            </g>
          ))}
          <g transform="translate(106 76)">
            {[0, 1, 2, 3].map((r) => (
              <g key={r}>
                <rect x="14" y={46 + r * 12} width="8" height="6" rx="2" fill={r === 2 ? "var(--accent-2)" : "var(--accent)"} />
                <rect x="28" y={46 + r * 12} width={90 - r * 12} height="6" rx="3" fill="var(--muted)" opacity="0.25" />
              </g>
            ))}
          </g>
          {/* ICP: one connection point carrying more than two circuits */}
          {[78, 108, 138, 168].map((y, i) => (
            <path
              key={y}
              d={`M300 123 C 320 123, 325 ${y}, 360 ${y}`}
              fill="none"
              stroke={i === 0 ? "var(--accent-2)" : "var(--accent)"}
              strokeWidth="2"
              strokeOpacity={0.85}
            />
          ))}
          {[78, 108, 138, 168].map((y) => (
            <circle key={`c${y}`} cx="360" cy={y} r="4" fill="var(--card)" stroke="var(--accent)" strokeWidth="1.5" />
          ))}
          <circle cx="300" cy="123" r="13" fill="var(--card)" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="300" cy="123" r="4" fill="var(--accent)" />
          <text x="300" y="98" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--accent)">ICP</text>
        </svg>
      );
    case "shop":
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${60 + i * 100} 40)`}>
              <rect width="84" height="130" rx="12" fill="var(--card)" stroke="var(--card-border)" />
              <rect x="8" y="8" width="68" height="62" rx="8" fill={i === 1 ? "var(--accent)" : "var(--surface)"} opacity={i === 1 ? 0.25 : 1} />
              <rect x="8" y="80" width="50" height="6" rx="3" fill="var(--muted)" opacity="0.4" />
              <rect x="8" y="92" width="30" height="6" rx="3" fill="var(--accent-2)" opacity="0.8" />
              <rect x="8" y="108" width="68" height="14" rx="7" fill={i === 1 ? "var(--accent)" : "var(--card-border)"} />
            </g>
          ))}
        </svg>
      );
    case "game":
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <rect x="50" y="40" width="190" height="140" rx="14" fill="var(--card)" stroke="var(--card-border)" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="64" y={56 + i * 40} width="28" height="28" rx="6" fill={i === 0 ? "var(--accent)" : "var(--surface)"} opacity={i === 0 ? 0.5 : 1} />
              <rect x="102" y={60 + i * 40} width="100" height="6" rx="3" fill="var(--muted)" opacity="0.4" />
              <rect x="102" y={72 + i * 40} width={60 - i * 12} height="5" rx="2.5" fill="var(--accent)" opacity="0.6" />
            </g>
          ))}
          <rect x="260" y="60" width="100" height="34" rx="14" fill="var(--accent)" opacity="0.2" />
          <rect x="250" y="106" width="100" height="34" rx="14" fill="var(--card)" stroke="var(--card-border)" />
          <rect x="270" y="74" width="60" height="6" rx="3" fill="var(--accent)" />
          <rect x="262" y="120" width="70" height="6" rx="3" fill="var(--muted)" opacity="0.4" />
        </svg>
      );
    case "bank":
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <rect x="60" y="50" width="170" height="104" rx="14" fill="var(--accent)" opacity="0.18" />
          <rect x="60" y="50" width="170" height="104" rx="14" fill="none" stroke="var(--accent)" strokeOpacity="0.5" />
          <rect x="78" y="70" width="28" height="20" rx="4" fill="var(--accent-2)" opacity="0.8" />
          <rect x="78" y="124" width="110" height="7" rx="3.5" fill="var(--foreground)" opacity="0.4" />
          <polyline points="260,150 290,120 315,132 350,80" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" />
          {[260, 290, 315, 350].map((x, i) => (
            <rect key={x} x={x - 6} y={170 - [20, 50, 38, 90][i]} width="12" height={[20, 50, 38, 90][i]} rx="3" fill="var(--muted)" opacity="0.18" />
          ))}
        </svg>
      );
    case "blog":
    default:
      return (
        <svg viewBox="0 0 400 220" className={common} preserveAspectRatio="xMidYMid slice" aria-hidden>
          <rect x="60" y="30" width="280" height="160" rx="14" fill="var(--card)" stroke="var(--card-border)" />
          <rect x="60" y="30" width="280" height="70" rx="14" fill="var(--accent-2)" opacity="0.18" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={76 + i * 86} y="112" width="76" height="40" rx="8" fill="var(--surface)" />
              <rect x={76 + i * 86} y="160" width="56" height="6" rx="3" fill="var(--muted)" opacity="0.4" />
            </g>
          ))}
          <rect x="80" y="54" width="120" height="10" rx="5" fill="var(--foreground)" opacity="0.5" />
          <rect x="80" y="72" width="80" height="6" rx="3" fill="var(--muted)" opacity="0.5" />
        </svg>
      );
  }
}
