import { formatNumber } from "@/lib/utils";

interface BarChartItem {
  label: string;
  value: number;
  color?: string;
}

interface BarChartProps {
  data: BarChartItem[];
  height?: number;
  formatValue?: (n: number) => string;
}

export function BarChart({
  data,
  height = 220,
  formatValue = formatNumber,
}: BarChartProps) {
  const width = 600;
  const padL = 44;
  const padR = 12;
  const padT = 12;
  const padB = 32;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const max = Math.max(...data.map((d) => d.value), 1);
  const barW = (innerW / data.length) * 0.6;
  const gap = (innerW / data.length) * 0.4;

  const ticks = [0, 0.5, 1].map((t) => ({
    value: max * t,
    y: padT + innerH - t * innerH,
  }));

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      preserveAspectRatio="none"
    >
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
      {ticks.map((t, i) => (
        <text
          key={i}
          x={padL - 6}
          y={t.y + 3}
          textAnchor="end"
          fontSize="10"
          fill="#94a3b8"
        >
          {formatValue(Math.round(t.value))}
        </text>
      ))}

      {data.map((d, i) => {
        const h = (d.value / max) * innerH;
        const x = padL + i * (barW + gap) + gap / 2;
        const y = padT + innerH - h;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              rx={4}
              fill={d.color ?? "#4f46e5"}
            >
              <title>
                {d.label}: {formatValue(d.value)}
              </title>
            </rect>
            <text
              x={x + barW / 2}
              y={padT + innerH + 16}
              textAnchor="middle"
              fontSize="10"
              fill="#94a3b8"
            >
              {d.label}
            </text>
            <text
              x={x + barW / 2}
              y={y - 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill="#475569"
            >
              {formatValue(d.value)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
