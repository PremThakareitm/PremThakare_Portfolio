import type { CSSProperties, ReactNode } from "react";

/**
 * One drawn cover per project. The same lines glow over space in the dark theme and
 * print as hatched ink on parchment in the light one (see .art-stage in styles.css).
 */
const frac = (n: number) => n - Math.floor(n);

const dots = Array.from({ length: 84 }, (_, i) => ({
  x: Math.round(90 + frac(i * 0.618034) * 620),
  y: Math.round(80 + frac(i * 0.754878) * 340),
}));

/** Shared sky behind every cover: orbit rings and a scatter of stars. */
const sky = (
  <g stroke="var(--line)" fill="none">
    <g opacity=".45">
      <circle cx="660" cy="40" r="210" />
      <circle cx="660" cy="40" r="330" strokeDasharray="2 9" />
      <circle cx="660" cy="40" r="470" />
      <circle cx="660" cy="40" r="640" strokeDasharray="2 9" />
    </g>
    {Array.from({ length: 46 }, (_, i) => (
      <circle
        key={i}
        cx={Math.round(frac(i * 0.618034 + 0.13) * 800)}
        cy={Math.round(frac(i * 0.754878 + 0.37) * 500)}
        r={i % 9 ? 1.3 : 2.4}
        fill="var(--ink)"
        stroke="none"
        opacity={i % 9 ? 0.4 : 0.75}
      />
    ))}
  </g>
);

const art: Record<string, ReactNode> = {
  // A college, and the paths out of it.
  campuspe: (
    <>
      <g fill="var(--wash)" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round">
        <path d="M270 190 400 118 530 190Z" />
        <path d="M284 190H516V212H284Z" />
        {[300, 348, 396, 444, 492].map((x) => (
          <path key={x} d={`M${x - 4} 212h20v116h-20z`} />
        ))}
        <path d="M276 328H524V346H276ZM260 346H540V364H260Z" />
      </g>
      <circle cx="400" cy="164" r="13" fill="var(--tone)" />
      {[110, 210, 310, 410].map((y, i) => (
        <g key={y}>
          <path
            d={`M124 ${y}C200 ${y} 210 270 264 270`}
            fill="none"
            stroke="var(--line)"
            strokeWidth="2"
          />
          <path
            className="art-dash"
            d={`M124 ${y}C200 ${y} 210 270 264 270M536 270C600 270 600 ${y} 660 ${y}`}
            fill="none"
            stroke="var(--tone)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="4 48"
          />
          <path
            d={`M536 270C600 270 600 ${y} 660 ${y}`}
            fill="none"
            stroke="var(--line)"
            strokeWidth="2"
          />
          <circle cx="106" cy={y - 14} r="10" fill="var(--ink)" opacity=".75" />
          <path d={`M88 ${y + 18}a18 18 0 0 1 36 0z`} fill="var(--ink)" opacity=".75" />
          <rect
            x="660"
            y={y - 22}
            width="64"
            height="44"
            rx="8"
            fill="var(--wash)"
            stroke="var(--line)"
            strokeWidth="2"
          />
          <path
            d={`m680 ${y} 9 9 16-18`}
            fill="none"
            stroke="var(--tone)"
            strokeWidth="5"
            strokeLinecap="round"
            opacity={i === 2 ? 0.3 : 1}
          />
        </g>
      ))}
    </>
  ),
  // A globe, its meridians, and the routes flown across it.
  micekart: (
    <>
      <g fill="none" stroke="var(--line)" strokeWidth="2">
        <circle cx="400" cy="270" r="165" fill="var(--wash)" />
        <ellipse cx="400" cy="270" rx="62" ry="165" />
        <ellipse cx="400" cy="270" rx="122" ry="165" />
        <path d="M400 105V435M235 270H565M257 187H543M257 353H543" />
      </g>
      <g fill="none" stroke="var(--tone)" strokeWidth="4" strokeLinecap="round">
        <path className="art-dash" d="M290 330C300 110 500 90 520 215" strokeDasharray="14 12" />
        <path className="art-dash" d="M290 330C370 250 440 300 478 372" strokeDasharray="14 12" />
      </g>
      {[
        [290, 330],
        [520, 215],
        [478, 372],
      ].map(([x, y]) => (
        <g key={x}>
          <circle className="art-pulse" cx={x} cy={y} r="20" fill="var(--tone)" opacity=".3" />
          <circle cx={x} cy={y} r="8" fill="var(--tone)" />
        </g>
      ))}
      <path
        d="M0-34C5-34 7-24 7-14L36 6V14L7 6 5 24 14 32V37L0 33-14 37V32L-5 24-7 6-36 14V6L-7-14C-7-24-5-34 0-34Z"
        transform="translate(403 128) rotate(82)"
        fill="var(--ink)"
      />
    </>
  ),
  // A bowl of ground spice with star anise.
  "shivai-masale": (
    <>
      <path
        d="M250 262C300 160 350 128 400 118 450 128 500 160 550 262Z"
        fill="var(--tone)"
        opacity=".9"
      />
      {dots.slice(0, 40).map((d, i) => (
        <circle
          key={i}
          className={i % 3 ? undefined : "art-pulse"}
          cx={400 + (d.x - 400) * 0.36}
          cy={88 + d.y * 0.2 - Math.abs(d.x - 400) * -0.12}
          r={2.5 + (i % 3)}
          fill="var(--tone)"
          opacity=".7"
        />
      ))}
      <g fill="var(--stage)" stroke="var(--line)" strokeWidth="2.5">
        <path d="M222 262H578C574 356 500 404 400 404S226 356 222 262Z" />
        <path d="M222 262H578C574 356 500 404 400 404S226 356 222 262Z" fill="var(--wash)" />
        <path d="M340 402h120l14 26H326z" />
        <path d="M232 300C300 318 500 318 568 300M248 336C310 354 490 354 552 336" fill="none" />
      </g>
      {[
        [150, 372, 1],
        [660, 356, 0.8],
      ].map(([x, y, k]) => (
        <g
          key={x}
          transform={`translate(${x} ${y}) scale(${k})`}
          stroke="var(--line)"
          strokeWidth="2"
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path
              key={a}
              d="M0-8C-14-26-10-50 0-62 10-50 14-26 0-8Z"
              transform={`rotate(${a})`}
              fill="var(--wash)"
            />
          ))}
          <circle r="9" fill="var(--tone)" />
        </g>
      ))}
    </>
  ),
  // Ploughed fields running to a rising sun.
  "nakoda-overseas": (
    <>
      <g stroke="#dca03a" strokeWidth="4" strokeLinecap="round">
        {Array.from({ length: 13 }, (_, i) => (
          <g key={i} transform={`translate(400 252) rotate(${i * 15 - 90})`}>
            <path
              className="art-pulse"
              d={i % 2 ? "M0-104V-140" : "M0-104V-126"}
              style={{ animationDelay: `${i * -0.35}s` }}
            />
          </g>
        ))}
      </g>
      <path d="M312 252a88 88 0 0 1 176 0z" fill="#dca03a" />
      <path d="M0 252H800V500H0Z" fill="var(--stage)" />
      <path d="M0 252H800V500H0Z" fill="var(--wash)" />
      <g stroke="var(--line)" strokeWidth="2" fill="none">
        <path d="M0 252H800" />
        {[-900, -560, -330, -170, -50, 50, 170, 330, 560, 900].map((x) => (
          <path key={x} d={`M${400 + x * 0.16} 252 ${400 + x} 500`} />
        ))}
      </g>
      {[
        [150, 1.15],
        [236, 0.8],
        [650, 1],
        [570, 0.75],
      ].map(([x, k]) => (
        <g
          key={x}
          transform={`translate(${x} 430) scale(${k})`}
          stroke="var(--ink)"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path d="M0 0C4-60 0-110 0-170" fill="none" />
          {[-170, -150, -130, -110, -90].map((y) => (
            <path
              key={y}
              d={`M0 ${y + 18}q-20-6-18-26 16 4 18 26Zm0 0q20-6 18-26-16 4-18 26Z`}
              fill="var(--tone)"
              strokeWidth="1.5"
            />
          ))}
        </g>
      ))}
    </>
  ),
  // A room drawn to scale, with the measurements left on.
  "livspace-clone": (
    <g transform="translate(46 20) scale(.885)">
      <g fill="none" stroke="var(--line)" strokeWidth="2" strokeLinejoin="round">
        <path d="M400 60 170 175V365L400 480 630 365V175Z" fill="var(--wash)" />
        <path d="M400 60V250M170 365 400 250 630 365" />
        <path d="M478 137 562 179V262L478 220Z" fill="var(--hole)" />
        <path d="M520 158V241M478 178 562 220" />
        <path d="M232 178 308 140V200L232 238Z" fill="var(--hole)" />
      </g>
      <path d="M244 226 268 176 298 196Z" fill="var(--tone)" opacity=".7" />
      <g stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" fill="var(--tone)">
        <path d="M262 300 372 245 372 296 262 351Z" opacity=".75" />
        <path d="M262 334 372 279 424 305 314 360Z" />
        <path d="M262 334V368L314 394V360Z" opacity=".7" />
        <path d="M314 360V394L424 339V305Z" opacity=".5" />
      </g>
      <g stroke="var(--ink)" strokeWidth="2" fill="none">
        <path d="M512 380V268" />
        <ellipse cx="512" cy="380" rx="20" ry="9" fill="var(--hole)" />
        <path d="M490 268H534L524 232H500Z" fill="var(--tone)" />
      </g>
      <circle className="art-pulse" cx="512" cy="262" r="54" fill="var(--tone)" opacity=".16" />
      <g
        className="art-dash"
        stroke="var(--tone)"
        strokeWidth="2.5"
        strokeDasharray="8 8"
        fill="none"
      >
        <path d="M150 380 384 497M650 380 416 497" />
      </g>
      <path
        d="M144 372l12 16M378 489l12 16M656 372l-12 16M422 489l-12 16"
        stroke="var(--tone)"
        strokeWidth="3"
      />
    </g>
  ),
  // The order on its way.
  grabon: (
    <>
      <path d="M60 396H740" stroke="var(--line)" strokeWidth="2" />
      <path
        className="art-dash"
        d="M60 412H740"
        stroke="var(--tone)"
        strokeWidth="4"
        strokeDasharray="34 18"
      />
      <g stroke="var(--line)" strokeWidth="4" strokeLinecap="round">
        <path className="art-pulse" d="M110 214H196M84 254H184M126 294H200" />
      </g>
      <g stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="300" cy="352" r="42" fill="var(--hole)" />
        <circle cx="520" cy="352" r="42" fill="var(--hole)" />
        <circle cx="300" cy="352" r="14" fill="var(--tone)" />
        <circle cx="520" cy="352" r="14" fill="var(--tone)" />
        <path
          d="M246 330C246 286 280 276 330 276H392L410 322H448L478 210H462"
          fill="none"
          strokeWidth="9"
        />
        <path
          d="M250 326C250 288 282 278 330 278H390L408 324H446L462 352H342C338 322 322 308 300 308S262 320 250 326Z"
          fill="var(--wash)"
        />
        <path d="M478 214 520 352" fill="none" strokeWidth="7" />
        <path d="M452 206H486" fill="none" strokeWidth="7" />
        <rect x="236" y="158" width="118" height="104" rx="10" fill="var(--tone)" />
        <path d="M236 190H354M295 158V190" fill="none" opacity=".6" />
        <path d="M340 266H398" fill="none" strokeWidth="11" />
      </g>
      <g>
        <circle className="art-pulse" cx="640" cy="164" r="58" fill="var(--tone)" opacity=".22" />
        <path
          d="M640 236C606 192 594 176 594 156a46 46 0 0 1 92 0c0 20-12 36-46 80Z"
          fill="var(--tone)"
        />
        <circle cx="640" cy="156" r="17" fill="var(--stage)" />
      </g>
    </>
  ),
  // A machined nut under inspection: heat on the chipped edge, outline, scan line.
  "explaininspect-ai": (
    <>
      <g fill="none" stroke="var(--line)" strokeWidth="2">
        <path d="M400 105 525.6 177.5V322.5L400 395 274.4 322.5V177.5Z" fill="var(--wash)" />
        <circle cx="400" cy="250" r="68" fill="var(--hole)" />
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
          fill={d.x > 295 ? "var(--tone)" : "var(--ink)"}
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
          fill="var(--wash)"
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
          fill={w > 0 ? "var(--tone)" : "var(--ink)"}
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
            fill={i === 1 ? "var(--tone)" : "var(--wash)"}
          />
        </g>
      ))}
      <g fill="var(--hole)" stroke="var(--tone)" strokeWidth="3" strokeLinejoin="round">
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
        fill="var(--wash)"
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
            fill={[4, 8].includes(i) ? "var(--tone)" : "var(--ink)"}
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
        fill="var(--wash)"
        stroke="var(--line)"
        strokeWidth="2"
      />
      <rect x="312" y="66" width="80" height="22" rx="11" fill="var(--tone)" />
      <rect x="400" y="66" width="60" height="22" rx="11" fill="var(--wash)" />
      {[112, 232, 352].map((y, i) => (
        <g key={y}>
          <rect x="312" y={y} width="176" height="104" rx="18" fill="var(--wash)" />
          <circle
            cx="362"
            cy={y + 52}
            r="36"
            fill="var(--hole)"
            stroke="var(--line)"
            strokeWidth="2"
          />
          <circle
            className="art-pulse"
            cx="362"
            cy={y + 52}
            r="21"
            fill="var(--tone)"
            opacity={0.95 - i * 0.2}
            style={{ animationDelay: `${i * -1.2}s` }}
          />
          <rect x="412" y={y + 34} width="58" height="8" rx="4" fill="var(--ink)" opacity=".55" />
          <rect x="412" y={y + 54} width="38" height="8" rx="4" fill="var(--ink)" opacity=".25" />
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
      style={{ "--hatch": "url(#art-hatch)" } as CSSProperties}
      preserveAspectRatio="xMidYMid slice"
      className="project-art size-full overflow-visible transition-transform duration-[1200ms] ease-[var(--ease-premium)] group-hover:scale-[1.04]"
    >
      <defs>
        <radialGradient id="art-heat">
          <stop offset="0" stopColor="#ff5a2b" stopOpacity=".95" />
          <stop offset=".45" stopColor="#ffb52e" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffb52e" stopOpacity="0" />
        </radialGradient>
        <pattern
          id="art-hatch"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(38)"
        >
          <path d="M0 0V6" stroke="var(--ink)" strokeWidth="1.1" opacity=".42" />
        </pattern>
      </defs>
      {sky}
      {art[slug]}
    </svg>
  );
}
