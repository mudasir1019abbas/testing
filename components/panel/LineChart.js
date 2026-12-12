// Simple line chart drawn as an SVG (no chart library). Works in a server component.
//   labels: x-axis text for every point      series: [{ name, color, values: [number, ...] }]
export default function LineChart({ labels, series }) {
  const width = 640;
  const height = 240;
  const pad = { top: 16, right: 16, bottom: 28, left: 32 };
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  // y axis goes up to a "round" number just above the biggest value
  const biggest = Math.max(4, ...series.flatMap((line) => line.values));
  const step = Math.ceil(biggest / 4);
  const yMax = step * 4;
  const x = (index) => pad.left + (labels.length > 1 ? (index / (labels.length - 1)) * innerW : innerW / 2);
  const y = (value) => pad.top + innerH - (value / yMax) * innerH;
  const ticks = [0, 1, 2, 3, 4].map((n) => n * step);
  const labelEvery = Math.ceil(labels.length / 6);

  return (
    <figure>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label={`Chart of ${series.map((line) => `${line.name}: ${line.values.reduce((a, b) => a + b, 0)}`).join(", ")}`}>
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={pad.left} x2={width - pad.right} y1={y(tick)} y2={y(tick)} stroke="#e2e8f0" strokeWidth="1" />
            <text x={pad.left - 8} y={y(tick) + 4} textAnchor="end" fontSize="11" fill="#64748b">{tick}</text>
          </g>
        ))}
        {labels.map((label, index) =>
          index % labelEvery === 0 ? (
            <text key={label} x={x(index)} y={height - 8} textAnchor="middle" fontSize="11" fill="#64748b">{label}</text>
          ) : null
        )}
        {series.map((line) => (
          <g key={line.name}>
            <polyline fill="none" stroke={line.color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" points={line.values.map((value, index) => `${x(index)},${y(value)}`).join(" ")} />
            {line.values.map((value, index) =>
              value > 0 ? (
                <circle key={index} cx={x(index)} cy={y(value)} r="4" fill={line.color} stroke="#fff" strokeWidth="2">
                  <title>{`${line.name}: ${value} on ${labels[index]}`}</title>
                </circle>
              ) : null
            )}
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold text-slate-600">
        {series.map((line) => (
          <span key={line.name} className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: line.color }} />
            {line.name} ({line.values.reduce((a, b) => a + b, 0)})
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
