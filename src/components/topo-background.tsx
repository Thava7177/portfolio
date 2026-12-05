// Deterministic topographic contour lines, rendered on the server as SVG.
// Each "peak" produces a set of wobbly concentric rings like a contour map.

type Peak = { cx: number; cy: number; rings: number; base: number; step: number; seed: number };

function ringPath(cx: number, cy: number, r: number, seed: number, k: number) {
  const pts: [number, number][] = [];
  const n = 72;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const wobble =
      1 +
      0.13 * Math.sin(3 * t + seed + k * 0.18) +
      0.07 * Math.sin(5 * t + seed * 1.7 - k * 0.11) +
      0.04 * Math.cos(7 * t + seed * 0.6 + k * 0.07);
    pts.push([cx + Math.cos(t) * r * wobble, cy + Math.sin(t) * r * wobble * 0.82]);
  }
  // Smooth closed curve through the points using midpoint quadratic curves.
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(pts[n - 1], pts[0]);
  let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const m = mid(p, pts[(i + 1) % n]);
    d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return d + "Z";
}

const defaultPeaks: Peak[] = [
  { cx: 980, cy: 260, rings: 14, base: 28, step: 30, seed: 1.3 },
  { cx: 180, cy: 720, rings: 11, base: 24, step: 34, seed: 4.1 },
  { cx: 620, cy: -60, rings: 8, base: 40, step: 36, seed: 2.6 },
];

export function TopoBackground({
  className = "",
  peaks = defaultPeaks,
}: {
  className?: string;
  peaks?: Peak[];
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none ${className}`}
    >
      <g fill="none" stroke="var(--contour)" strokeWidth="1">
        {peaks.map((p, pi) =>
          Array.from({ length: p.rings }, (_, k) => (
            <path
              key={`${pi}-${k}`}
              d={ringPath(p.cx, p.cy, p.base + k * p.step, p.seed, k)}
              strokeWidth={k % 5 === 4 ? 1.6 : 1}
              opacity={k % 5 === 4 ? 1 : 0.75}
            />
          ))
        )}
      </g>
    </svg>
  );
}
