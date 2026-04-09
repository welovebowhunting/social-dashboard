"use client";

import { useRef, useState } from "react";
import type { MultiSeriesPoint } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

interface Series {
  key: string;
  label: string;
  color: string;
}

interface InteractiveMultiLineChartProps {
  data: MultiSeriesPoint[];
  series: Series[];
  height?: number;
  valuePrefix?: string;
  valueSuffix?: string;
  decimals?: number;
}

export function InteractiveMultiLineChart({
  data,
  series,
  height = 260,
  valuePrefix = "",
  valueSuffix = "",
  decimals = 0,
}: InteractiveMultiLineChartProps) {
  const formatValue = (n: number) => {
    const num = decimals > 0 ? n.toFixed(decimals) : formatNumber(Math.round(n));
    return `${valuePrefix}${num}${valueSuffix}`;
  };
  const width = 600;
  const padL = 48;
  const padR = 16;
  const padT = 14;
  const padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const allValues = data.flatMap((d) =>
    series.map((s) => Number(d[s.key] ?? 0))
  );
  const max = Math.max(...allValues, 1);
  const min = Math.min(...allValues, 0);
  const range = max - min || 1;

  const xStep = innerW / Math.max(data.length - 1, 1);
  const yScale = (v: number) => padT + innerH - ((v - min) / range) * innerH;

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    value: min + range * t,
    y: padT + innerH - t * innerH,
  }));

  const labelIdxs = [
    0,
    Math.floor(data.length / 4),
    Math.floor(data.length / 2),
    Math.floor((3 * data.length) / 4),
    data.length - 1,
  ];

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return `${d.getDate()}/${d.getMonth() + 1}`;
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    // SVG coordinate conversion: x in viewBox units
    const xInView = ((e.clientX - rect.left) / rect.width) * width;
    const raw = (xInView - padL) / xStep;
    const idx = Math.round(raw);
    if (idx >= 0 && idx < data.length) setHoverIdx(idx);
    else setHoverIdx(null);
  };

  const tooltipX =
    hoverIdx !== null
      ? ((padL + hoverIdx * xStep) / width) * 100
      : 0;

  const hoverPoint = hoverIdx !== null ? data[hoverIdx] : null;

  return (
    <div className="w-full">
      <div
        ref={wrapRef}
        className="relative w-full"
        onMouseMove={handleMove}
        onMouseLeave={() => setHoverIdx(null)}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto block"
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
              {formatValue(t.value)}
            </text>
          ))}

          {/* X labels */}
          {labelIdxs.map((idx) => {
            const x = padL + idx * xStep;
            return (
              <text
                key={idx}
                x={x}
                y={height - 8}
                textAnchor="middle"
                fontSize="10"
                fill="#94a3b8"
              >
                {formatDate(data[idx].date)}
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

          {/* Hover crosshair + dots */}
          {hoverIdx !== null && (
            <>
              <line
                x1={padL + hoverIdx * xStep}
                x2={padL + hoverIdx * xStep}
                y1={padT}
                y2={padT + innerH}
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {series.map((s) => (
                <circle
                  key={s.key}
                  cx={padL + hoverIdx * xStep}
                  cy={yScale(Number(data[hoverIdx][s.key] ?? 0))}
                  r="4"
                  fill="#fff"
                  stroke={s.color}
                  strokeWidth="2.5"
                />
              ))}
            </>
          )}
        </svg>

        {/* Tooltip */}
        {hoverPoint && (
          <div
            className="pointer-events-none absolute top-2 bg-white border border-slate-200 rounded-lg shadow-lg px-3 py-2 text-xs min-w-[160px] z-10"
            style={{
              left: `${tooltipX}%`,
              transform:
                tooltipX > 70
                  ? "translateX(-100%) translateX(-8px)"
                  : "translateX(8px)",
            }}
          >
            <div className="font-semibold text-slate-900 mb-1.5">
              {formatDate(hoverPoint.date)}
            </div>
            <div className="space-y-1">
              {series.map((s) => (
                <div
                  key={s.key}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-sm"
                      style={{ background: s.color }}
                    />
                    <span className="text-slate-600">{s.label}</span>
                  </div>
                  <span className="font-semibold text-slate-900">
                    {formatValue(Number(hoverPoint[s.key] ?? 0))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-3 px-2">
        {series.map((s) => (
          <div
            key={s.key}
            className="flex items-center gap-2 text-xs text-slate-600"
          >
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
