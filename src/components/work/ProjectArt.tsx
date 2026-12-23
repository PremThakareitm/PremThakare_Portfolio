import type { ReactNode } from "react";

/** Drawn covers for projects without photography. Always dark, like the stills. */
const frac = (n: number) => n - Math.floor(n);

const dots = Array.from({ length: 84 }, (_, i) => ({
  x: Math.round(90 + frac(i * 0.618034) * 620),
  y: Math.round(80 + frac(i * 0.754878) * 340),
}));

const art: Record<string, ReactNode> = {
  // A machined nut under inspection: heat on the chipped edge, outline, scan line.
  "explaininspect-ai": (
    <>
      <g fill="none" stroke="var(--line)" strokeWidth="2">
        <path d="M400 105 525.6 177.5V322.5L400 395 274.4 322.5V177.5Z" fill="#ffffff0d" />
        <circle cx="400" cy="250" r="68" fill="#0006" />
        <circle cx="400" cy="250" r="82" opacity=".5" />
        <path d="M200 90v-30h30M600 90v-30h-30M200 410v30h30M600 410v30h-30" />
      </g>
      <circle className="art-pulse" cx="500" cy="190" r="95" fill="url(#art-heat)" />
      <path
        className="art-dash"
        d="M470 150c25-14 58 2 66 30s-8 52-34 50-30-18-40-34-12-36 8-46Z"
        fill="none"
        stroke="var(--tone)"
        strokeWidth="3"
        strokeDasharray="10 7"
      />
      <path className="art-scan" d="M200 70H600" stroke="var(--tone)" strokeWidth="2" />
    </>
  ),
  // Every dot is a post, placed by score. Right of the line gets checked by a person.
  "disaster-tweet-triage": (
    <>
      <rect x="295" y="50" width="445" height="400" fill="var(--tone)" opacity=".07" />
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.x > 462 ? 8 : 5}
          fill={d.x > 295 ? "var(--tone)" : "#fff"}
          opacity={d.x > 462 ? 0.95 : d.x > 295 ? 0.5 : 0.2}
          className={d.x > 462 ? "art-pulse" : undefined}
          style={{ animationDelay: `${(i % 9) * -0.5}s` }}
        />
      ))}
      <path d="M295 50V450" stroke="var(--tone)" strokeWidth="2" strokeDasharray="6 6" />
    </>
  ),
  // Client lanes converge on a gate, one stream leaves.
  "llm-inference-service": (
    <>
      <g fill="none" strokeWidth="2">
        {[90, 170, 250, 330, 410].map((y) => (
          <g key={y}>
            <path d={`M-300 ${y}H0C180 ${y} 200 250 340 250`} stroke="var(--line)" />
            <path
              className="art-dash"
              d={`M-300 ${y}H0C180 ${y} 200 250 340 250`}
              stroke="var(--tone)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="4 48"
              style={{ animationDuration: `${2.4 + y / 200}s` }}
            />
          </g>
        ))}
        <rect
          x="340"
          y="170"
          width="120"
          height="160"
          rx="22"
          fill="#ffffff12"
          stroke="var(--line)"
        />
        <path
          d="M372 215h56M372 250h56M372 285h32"
          stroke="var(--tone)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          className="art-dash"
          d="M480 250H800"
          stroke="var(--tone)"
          strokeWidth="18"
          strokeDasharray="34 12 18 12 50 12 26 12"
          opacity=".8"
          style={{ animationDuration: "9s" }}
        />
      </g>
    </>
  ),
  // Feature contributions pushing a prediction up or down.
  "startupfund-ai": (
    <>
      <path d="M380 60V440" stroke="var(--line)" strokeWidth="2" />
      {[230, 176, -140, 118, -84, 60, -36].map((w, i) => (
        <rect
          key={w}
          className="art-grow"
          x={w > 0 ? 384 : 376 + w}
          y={78 + i * 51}
          width={Math.abs(w)}
          height="30"
          rx="6"
          fill={w > 0 ? "var(--tone)" : "#fff"}
          opacity={w > 0 ? 0.95 - i * 0.08 : 0.26}
          style={{ transformOrigin: `${w > 0 ? 384 : 376}px 0`, animationDelay: `${i * 0.09}s` }}
        />
      ))}
    </>
  ),
  // One message, six possible classes.
  mailmind: (
    <>
      {[70, 142, 214, 286, 358, 430].map((y, i) => (
        <g key={y} opacity={i === 1 ? 1 : 0.55}>
          <path
            d={`M300 250C440 250 440 ${y} 570 ${y}`}
            fill="none"
            stroke="var(--line)"
            strokeWidth="2"
          />
          <path
            className="art-dash"
            d={`M300 250C440 250 440 ${y} 570 ${y}`}
            fill="none"
            stroke="var(--tone)"
            strokeWidth={i === 1 ? 4 : 2}
            strokeLinecap="round"
            strokeDasharray="4 48"
          />
          <rect
            x="570"
            y={y - 20}
            width="120"
            height="40"
            rx="20"
            fill={i === 1 ? "var(--tone)" : "#ffffff1a"}
          />
        </g>
      ))}
      <g fill="#1b1a26" stroke="var(--tone)" strokeWidth="3" strokeLinejoin="round">
        <rect x="110" y="185" width="190" height="130" rx="14" />
        <path d="m116 194 89 68 89-68" fill="none" />
      </g>
    </>
  ),
  // A page writing itself, with the tailored lines highlighted.
  "ai-resume-generator": (
    <g transform="rotate(-5 400 250)">
      <rect
        x="265"
        y="40"
        width="270"
        height="430"
        rx="14"
        fill="#ffffff14"
        stroke="var(--line)"
        strokeWidth="2"
      />
      <circle cx="312" cy="92" r="20" fill="var(--tone)" />
      {[110, 70, 0, 200, 176, 190, 0, 200, 150, 184, 120].map((w, i) =>
        w ? (
          <rect
            key={i}
            className="art-grow"
            x={i < 2 ? 348 : 294}
            y={i < 2 ? 78 + i * 20 : 88 + i * 30}
            width={w}
            height="9"
            rx="4.5"
            fill={[4, 8].includes(i) ? "var(--tone)" : "#fff"}
            opacity={[4, 8].includes(i) ? 1 : 0.32}
            style={{ transformOrigin: `${i < 2 ? 348 : 294}px 0`, animationDelay: `${i * 0.1}s` }}
          />
        ) : null,
      )}
    </g>
  ),
  // The menu on a phone, plates and prices.
  "restaurant-digital-menu": (
    <>
      <rect
        x="290"
        y="30"
        width="220"
        height="460"
        rx="34"
        fill="#ffffff12"
        stroke="var(--line)"
        strokeWidth="2"
      />
      <rect x="312" y="66" width="80" height="22" rx="11" fill="var(--tone)" />
      <rect x="400" y="66" width="60" height="22" rx="11" fill="#ffffff22" />
      {[112, 232, 352].map((y, i) => (
        <g key={y}>
          <rect x="312" y={y} width="176" height="104" rx="18" fill="#ffffff14" />
          <circle cx="362" cy={y + 52} r="36" fill="#0005" stroke="#ffffff66" strokeWidth="2" />
          <circle
            className="art-pulse"
            cx="362"
            cy={y + 52}
            r="21"
            fill="var(--tone)"
            opacity={0.95 - i * 0.2}
            style={{ animationDelay: `${i * -1.2}s` }}
          />
          <rect x="412" y={y + 34} width="58" height="8" rx="4" fill="#fff" opacity=".55" />
          <rect x="412" y={y + 54} width="38" height="8" rx="4" fill="#fff" opacity=".25" />
        </g>
      ))}
    </>
  ),
};

export function ProjectArt({ slug }: { slug: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className="project-art size-full overflow-visible transition-transform duration-[1200ms] ease-[var(--ease-premium)] group-hover:scale-[1.04]"
    >
      <defs>
        <radialGradient id="art-heat">
          <stop offset="0" stopColor="#ff5a2b" stopOpacity=".95" />
          <stop offset=".45" stopColor="#ffb52e" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffb52e" stopOpacity="0" />
        </radialGradient>
      </defs>
      {art[slug]}
    </svg>
  );
}
