interface StatCardProps {
  label: string;
  value: string;
  change?: number;
  changeLabel?: string;
}

export function StatCard({ label, value, change, changeLabel }: StatCardProps) {
  const positive = (change ?? 0) >= 0;
  return (
    <div className="card p-5">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="text-2xl font-bold text-slate-900 mt-2">{value}</div>
      {change !== undefined && (
        <div
          className={`text-xs font-medium mt-1.5 ${
            positive ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {positive ? "▲" : "▼"} {Math.abs(change)}%
          {changeLabel && (
            <span className="text-slate-400 font-normal ml-1">
              {changeLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
