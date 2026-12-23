/** An engraved celestial chart, after the star atlases of the 1600s. */

type Star = [x: number, y: number, size: number];
type Figure = { name: string; at: [number, number]; stars: Star[]; lines: string };

// Hand-placed after the real constellations. `lines` indexes into stars.
const figures: Figure[] = [
  {
    name: "Ursa Major",
    at: [-330, -290],
    stars: [
      [-120, -36, 5],
      [-66, -48, 5],
      [-22, -26, 5],
      [22, -8, 4],
      [34, 42, 5],
      [104, 48, 5],
      [108, -16, 6],
    ],
    lines: "0 1 2 3 4 5 6 3",
  },
  {
    name: "Cassiopeia",
    at: [120, -400],
    stars: [
      [-84, -16, 5],
      [-42, 30, 5],
      [0, -10, 6],
      [40, 34, 5],
      [84, -22, 5],
    ],
    lines: "0 1 2 3 4",
  },
  {
    name: "Cygnus",
    at: [390, -170],
    stars: [
      [0, -92, 7],
      [0, -30, 5],
      [0, 40, 3],
      [0, 100, 4],
      [-76, -6, 4],
      [80, -48, 4],
    ],
    lines: "0 1 2 3|4 1 5",
  },
  {
    name: "Orion",
    at: [330, 270],
    stars: [
      [-58, -92, 7],
      [48, -84, 5],
      [-20, -6, 5],
      [0, 0, 5],
      [20, 8, 5],
      [-46, 92, 5],
      [60, 84, 7],
    ],
    lines: "0 1 4 6 5 2 0|2 3 4",
  },
  {
    name: "Leo",
    at: [-60, 400],
    stars: [
      [-100, 26, 6],
      [-70, -20, 4],
      [30, -30, 4],
      [70, -62, 3],
      [48, -92, 4],
      [40, 22, 7],
    ],
    lines: "0 1 2 3 4|2 5 0",
  },
  {
    name: "Lyra",
    at: [-400, 130],
    stars: [
      [0, -66, 7],
      [-22, -18, 3],
      [20, -14, 3],
      [-12, 50, 4],
      [32, 54, 4],
    ],
    lines: "0 1 3 4 2 0|1 2",
  },
];

const ray = (r: number) =>
  `M0-${r}L${r * 0.2}-${r * 0.2} ${r} 0 ${r * 0.2} ${r * 0.2} 0 ${r}-${r * 0.2} ${r * 0.2}-${r} 0-${r * 0.2}-${r * 0.2}Z`;

export function StarChart({ className }: { className?: string }) {
  return (
    <svg viewBox="-700 -700 1400 1400" className={className} fill="none" stroke="currentColor">
      <g strokeWidth="1.4">
        <circle r="690" strokeWidth="3" />
        <circle r="680" />
        <circle r="640" />
        <circle r="630" />
        <circle r="470" opacity=".6" />
        <circle r="310" opacity=".6" />
        <circle r="150" opacity=".6" />
        <circle cx="96" cy="-62" r="430" strokeDasharray="10 7" opacity=".7" />
      </g>
      {/* Degree scale: dashes along the rim, long ones every ten degrees. */}
      <circle r="650" strokeWidth="20" pathLength="360" strokeDasharray=".16 .84" />
      <circle r="660" strokeWidth="40" pathLength="36" strokeDasharray=".03 .97" />
      <g strokeWidth="1" opacity=".5">
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M0-60V-630" transform={`rotate(${i * 30})`} />
        ))}
      </g>
      {/* Compass rose */}
      <g strokeWidth="1.4">
        <path d={ray(120)} fill="currentColor" fillOpacity=".12" />
        <path d={ray(74)} transform="rotate(45)" fill="currentColor" fillOpacity=".3" />
        <circle r="17" fill="currentColor" fillOpacity=".5" />
      </g>
      {figures.map((f) => (
        <g key={f.name} transform={`translate(${f.at[0]} ${f.at[1]})`}>
          {f.lines.split("|").map((line) => (
            <polyline
              key={line}
              points={line
                .split(" ")
                .map((n) => f.stars[Number(n)]!.slice(0, 2).join(","))
                .join(" ")}
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
          ))}
          {f.stars.map(([x, y, size]) => (
            <path
              key={`${x},${y}`}
              d={ray(size * 2.4)}
              transform={`translate(${x} ${y})`}
              fill="currentColor"
              stroke="none"
            />
          ))}
          <text
            y="132"
            textAnchor="middle"
            className="chart-label"
            fill="currentColor"
            stroke="none"
          >
            {f.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
