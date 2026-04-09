import type { MultiSeriesPoint } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

interface Series {
  key: string;
  label: string;
  color: string;
}

interface MultiLineChartProps {
  data: MultiSeriesPoint[];
  series: Series[];
  height?: number;
  formatValue?: (n: number) => string;
}

export function MultiLineChart({
  data,
  series,
  height = 240,
  formatValue = formatNumber,
}: MultiLineChartProps) {
  const width = 600;
  const padL = 44;
  const padR = 12;
  const padT = 12;
  const padB = 26;

  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const allValues = data.flatMap((d) =>
    series.map((s) => Number(d[s.key] ?? 0))
  );
  const max = Math.max(...allValues, 1);
  const min = Math.min(...allValues, 0);
  const range = max - min || 1;

  const xStep = innerW / Math.max(data.length - 1, 1);
  const yScale = (v: number) =>
    padT + innerH - ((v - min) / range) * innerH;

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    value: min + range * t,
    y: padT + innerH - t * innerH,
  }));

  const labelIdxs = [
    0,
    Math.floor(data.length / 3),
    Math.floor((2 * data.length) / 3),
    data.length - 1,
  ];

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        preserveAspectRatio="none"
      >
        {/* Grid */}
        {ticks.map((t, i) => (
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

        {/* Y labels */}
        {ticks.map((t, i) => (
          <text
            key={i}
            x={padL - 6}
            y={t.y + 3}
            textAnchor="end"
            fontSize="10"
            fill="#94a3b8"
          >
            {formatValue(Math.round(t.value * 10) / 10)}
          </text>
        ))}

        {/* X labels */}
        {labelIdxs.map((idx) => {
          const x = padL + idx * xStep;
          const d = new Date(data[idx].date);
          return (
            <text
              key={idx}
              x={x}
              y={height - 8}
              textAnchor="middle"
              fontSize="10"
              fill="#94a3b8"
            >
              {d.getDate()}/{d.getMonth() + 1}
            </text>
          );
        })}

        {/* Lines */}
        {series.map((s) => {
          const path = data
            .map(
              (d, i) =>
                `${i === 0 ? "M" : "L"} ${padL + i * xStep} ${yScale(
                  Number(d[s.key] ?? 0)
                )}`
            )
            .join(" ");
          return (
            <path
              key={s.key}
              d={path}
              fill="none"
              stroke={s.color}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-3 px-2">
        {series.map((s) => (
          <div key={s.key} className="flex items-center gap-2 text-xs text-slate-600">
            <span
              className="w-3 h-3 rounded-sm"
              style={{ background: s.color }}
            />
            {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}
