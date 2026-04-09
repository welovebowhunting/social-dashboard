import type { TimeSeriesPoint } from "@/lib/types";

interface MetricCardProps {
  label: string;
  value: string;
  change?: number;
  data: TimeSeriesPoint[];
  color?: string;
  icon?: string;
}

export function MetricCard({
  label,
  value,
  change,
  data,
  color = "#4f46e5",
  icon,
}: MetricCardProps) {
  const positive = (change ?? 0) >= 0;

  // Sparkline path
  const w = 120;
  const h = 36;
  const max = Math.max(...data.map((d) => d.value), 1);
  const min = Math.min(...data.map((d) => d.value), 0);
  const range = max - min || 1;
  const xStep = w / Math.max(data.length - 1, 1);

  const linePath = data
    .map(
      (d, i) =>
        `${i === 0 ? "M" : "L"} ${i * xStep} ${h - ((d.value - min) / range) * h}`
    )
    .join(" ");

  const areaPath = linePath + ` L ${w} ${h} L 0 ${h} Z`;
  const gradId = `mc-${label.replace(/\s/g, "")}`;

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-2">
        <div className="text-xs font-medium text-slate-500">{label}</div>
        {icon && (
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-sm shrink-0"
            style={{ background: color }}
          >
            {icon}
          </div>
        )}
      </div>

      <div className="text-2xl font-bold text-slate-900">{value}</div>

      {change !== undefined && (
        <div
          className={`text-xs font-semibold mt-1 ${
            positive ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {positive ? "▲" : "▼"} {Math.abs(change)}%
          <span className="text-slate-400 font-normal ml-1">
            so với kỳ trước
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-9 mt-3"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradId})`} />
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
