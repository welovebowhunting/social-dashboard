import type { DistributionItem } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

interface DonutChartProps {
  data: DistributionItem[];
  size?: number;
  centerLabel?: string;
  centerValue?: string;
  formatValue?: (n: number) => string;
}

export function DonutChart({
  data,
  size = 200,
  centerLabel,
  centerValue,
  formatValue = formatNumber,
}: DonutChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const radius = size / 2;
  const innerRadius = radius * 0.62;
  const cx = radius;
  const cy = radius;

  let cumulative = 0;
  const slices = data.map((d) => {
    const startAngle = (cumulative / total) * Math.PI * 2;
    cumulative += d.value;
    const endAngle = (cumulative / total) * Math.PI * 2;
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

    const x1 = cx + radius * Math.sin(startAngle);
    const y1 = cy - radius * Math.cos(startAngle);
    const x2 = cx + radius * Math.sin(endAngle);
    const y2 = cy - radius * Math.cos(endAngle);
    const x3 = cx + innerRadius * Math.sin(endAngle);
    const y3 = cy - innerRadius * Math.cos(endAngle);
    const x4 = cx + innerRadius * Math.sin(startAngle);
    const y4 = cy - innerRadius * Math.cos(startAngle);

    const path = [
      `M ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}`,
      "Z",
    ].join(" ");

    return { ...d, path, pct: (d.value / total) * 100 };
  });

  return (
    <div className="flex items-center gap-6 flex-wrap">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        className="shrink-0"
      >
        {slices.map((s, i) => (
          <path key={i} d={s.path} fill={s.color}>
            <title>
              {s.label}: {formatValue(s.value)} ({s.pct.toFixed(1)}%)
            </title>
          </path>
        ))}
        {(centerValue || centerLabel) && (
          <>
            <text
              x={cx}
              y={cy - 4}
              textAnchor="middle"
              fontSize="20"
              fontWeight="700"
              fill="#0f172a"
            >
              {centerValue}
            </text>
            <text
              x={cx}
              y={cy + 14}
              textAnchor="middle"
              fontSize="10"
              fill="#94a3b8"
            >
              {centerLabel}
            </text>
          </>
        )}
      </svg>

      <div className="flex-1 min-w-[140px] space-y-2">
        {slices.map((s, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{ background: s.color }}
              />
              <span className="text-slate-700 truncate">{s.label}</span>
            </div>
            <div className="text-right shrink-0 ml-2">
              <span className="font-semibold text-slate-900">
                {formatValue(s.value)}
              </span>
              <span className="text-slate-400 ml-1.5">
                {s.pct.toFixed(1)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
