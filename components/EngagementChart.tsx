import type { DailyEngagement } from "@/lib/types";

export function EngagementChart({ data }: { data: DailyEngagement[] }) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="h-52 flex items-end gap-3 pt-5 pb-6">
      {data.map((d) => {
        const heightPct = (d.value / max) * 100;
        return (
          <div
            key={d.day}
            className="flex-1 relative group"
            style={{ height: "100%" }}
          >
            <div
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand to-brand-light rounded-t-md hover:opacity-85 transition-opacity"
              style={{ height: `${heightPct}%` }}
            />
            <div className="absolute -bottom-6 left-0 right-0 text-center text-[11px] text-slate-400">
              {d.day}
            </div>
          </div>
        );
      })}
    </div>
  );
}
