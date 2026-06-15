/** Minimal dependency-free SVG line chart for weight history. */
export function LineChart({
  points,
  unit = "kg",
}: {
  points: { x: number; y: number }[];
  unit?: string;
}) {
  if (points.length === 0) return null;

  const width = 320;
  const height = 140;
  const padX = 14;
  const padY = 22;

  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;

  const toX = (x: number) => padX + ((x - minX) / spanX) * (width - padX * 2);
  const toY = (y: number) => height - padY - ((y - minY) / spanY) * (height - padY * 2);

  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`)
    .join(" ");
  const area = `${path} L${toX(maxX).toFixed(1)},${height - 6} L${toX(minX).toFixed(1)},${height - 6} Z`;
  const last = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      role="img"
      aria-label={`Weight chart, latest ${last.y}${unit}`}
    >
      <defs>
        <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#weightFill)" />
      <path
        d={path}
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map((p, i) => (
        <circle
          key={i}
          cx={toX(p.x)}
          cy={toY(p.y)}
          r={i === points.length - 1 ? 4.5 : 3}
          className="fill-white"
          stroke="var(--color-primary)"
          strokeWidth="2"
        />
      ))}
      <text
        x={toX(last.x)}
        y={toY(last.y) - 10}
        textAnchor="end"
        className="fill-foreground text-[11px] font-bold"
      >
        {last.y}
        {unit}
      </text>
    </svg>
  );
}
