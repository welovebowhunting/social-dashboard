"use client";

import { useRef, useState } from "react";
import type { TimeSeriesPoint } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

interface InteractiveAreaChartProps {
  data: TimeSeriesPoint[];
  height?: number;
  color?: string;
  label?: string;
  gradientId?: string;
  valuePrefix?: string;
  valueSuffix?: string;
  decimals?: number;
}

export function InteractiveAreaChart({
  data,
  height = 220,
  color = "#4f46e5",
  label = "Giá trị",
  gradientId,
  valuePrefix = "",
  valueSuffix = "",
  decimals = 0,
}: InteractiveAreaChartProps) {
  const formatValue = (n: number) => {
    const num = decimals > 0 ? n.toFixed(decimals) : formatNumber(Math.round(n));
    return `${valuePrefix}${num}${valueSuffix}`;
  };
  const width = 600;
  const padL = 44;
  const padR = 12;
  const padT = 14;
  const padB = 26;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const gid =
    gradientId ?? `iag-${Math.random().toString(36).slice(2, 8)}`;

  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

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

  const ticks = [0, 0.5, 1].map((t) => ({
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
    const xInView = ((e.clientX - rect.left) / rect.width) * width;
    const raw = (xInView - padL) / xStep;
    const idx = Math.round(raw);
    if (idx >= 0 && idx < data.length) setHoverIdx(idx);
    else setHoverIdx(null);
  };

  const tooltipX =
    hoverIdx !== null ? ((padL + hoverIdx * xStep) / width) * 100 : 0;

  // Tính % thay đổi so với ngày trước khi hover
  let changeVsPrev: number | null = null;
  if (hoverIdx !== null && hoverIdx > 0) {
    const cur = data[hoverIdx].value;
    const prev = data[hoverIdx - 1].value || 1;
    changeVsPrev = ((cur - prev) / prev) * 100;
  }

  return (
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
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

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

        <path d={areaPath} fill={`url(#${gid})`} />
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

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

        {labelIdxs.map((idx) => {
          const p = points[idx];
          return (
            <text
              key={idx}
              x={p.x}
              y={height - 8}
              textAnchor="middle"
              fontSize="10"
              fill="#94a3b8"
            >
              {formatDate(data[idx].date)}
            </text>
          );
        })}

        {hoverIdx !== null && (
          <>
            <line
              x1={points[hoverIdx].x}
              x2={points[hoverIdx].x}
              y1={padT}
              y2={padT + innerH}
              stroke="#94a3b8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle
              cx={points[hoverIdx].x}
              cy={points[hoverIdx].y}
              r="5"
              fill="#fff"
              stroke={color}
              strokeWidth="2.5"
            />
          </>
        )}
      </svg>

      {hoverIdx !== null && (
        <div
          className="pointer-events-none absolute top-2 bg-white border border-slate-200 rounded-lg shadow-lg px-3 py-2 text-xs min-w-[140px] z-10"
          style={{
            left: `${tooltipX}%`,
            transform:
              tooltipX > 70
                ? "translateX(-100%) translateX(-8px)"
                : "translateX(8px)",
          }}
        >
          <div className="font-semibold text-slate-900 mb-1">
            {formatDate(data[hoverIdx].date)}
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-sm"
                style={{ background: color }}
              />
              <span className="text-slate-600">{label}</span>
            </div>
            <span className="font-semibold text-slate-900">
              {formatValue(data[hoverIdx].value)}
            </span>
          </div>
          {changeVsPrev !== null && (
            <div
              className={`mt-1 text-[11px] font-medium ${
                changeVsPrev >= 0 ? "text-emerald-600" : "text-red-500"
              }`}
            >
              {changeVsPrev >= 0 ? "▲" : "▼"} {Math.abs(changeVsPrev).toFixed(1)}%
              <span className="text-slate-400 font-normal ml-1">
                so với hôm trước
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
