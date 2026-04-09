import type { TimeSeriesPoint } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

interface AreaChartProps {
  data: TimeSeriesPoint[];
  height?: number;
  color?: string;
  gradientId?: string;
  showAxis?: boolean;
}

export function AreaChart({
  data,
  height = 220,
  color = "#4f46e5",
  gradientId = "areaGradient",
  showAxis = true,
}: AreaChartProps) {
  const width = 600;
  const padL = showAxis ? 40 : 8;
  const padR = 8;
  const padT = 12;
  const padB = showAxis ? 26 : 8;

  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const max = Math.max(...data.map((d) => d.value), 1);
  const min = Math.min(...data.map((d) => d.value), 0);
  const range = max - min || 1;

  const xStep = innerW / Math.max(data.length - 1, 1);
  const yScale = (v: number) => padT + innerH - ((v - min) / range) * innerH;

  const points = data.map((d, i) => ({
    x: padL + i * xStep,
    y: yScale(d.value),
    raw: d,
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const areaPath =
    linePath +
    ` L ${points[points.length - 1].x} ${padT + innerH}` +
    ` L ${points[0].x} ${padT + innerH} Z`;

  // Y-axis ticks
  const ticks = [0, 0.5, 1].map((t) => ({
    value: min + range * t,
    y: padT + innerH - t * innerH,
  }));

  // X-axis labels: lấy 5 điểm phân bố đều
  const labelIdxs = [0, Math.floor(data.length / 4), Math.floor(data.length / 2), Math.floor((3 * data.length) / 4), data.length - 1];

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {showAxis &&
          ticks.map((t, i) => (
            <line
              key={i}
              x1={padL}
              x2={width - padR}
              y1={t.y}
              y2={t.y}
              stroke="#e5e7eb"
              strokeDasharray="3 3"
            />
          ))}

        {/* Area */}
        <path d={areaPath} fill={`url(#${gradientId})`} />

        {/* Line */}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Y axis labels */}
        {showAxis &&
          ticks.map((t, i) => (
            <text
              key={i}
              x={padL - 6}
              y={t.y + 3}
              textAnchor="end"
              fontSize="10"
              fill="#94a3b8"
            >
              {formatNumber(Math.round(t.value))}
            </text>
          ))}

        {/* X axis labels */}
        {showAxis &&
          labelIdxs.map((idx) => {
            const p = points[idx];
            const d = new Date(data[idx].date);
            return (
              <text
                key={idx}
                x={p.x}
                y={height - 8}
                textAnchor="middle"
                fontSize="10"
                fill="#94a3b8"
              >
                {d.getDate()}/{d.getMonth() + 1}
              </text>
            );
          })}

        {/* Hover dots */}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="8" fill="transparent">
              <title>
                {data[i].date}: {formatNumber(data[i].value)}
              </title>
            </circle>
          </g>
        ))}
      </svg>
    </div>
  );
}
