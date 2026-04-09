import type { Channel } from "@/lib/types";
import { formatNumber, platformMeta } from "@/lib/utils";

export function ChannelCard({ channel }: { channel: Channel }) {
  const meta = platformMeta[channel.platform];
  return (
    <div className="card p-4 flex items-center gap-3 hover:border-slate-300 hover:-translate-y-0.5 transition-all">
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0 ${meta.bg}`}
      >
        {meta.symbol}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-slate-900 truncate">
          {channel.name}
        </div>
        <div className="text-xs text-slate-500 mt-0.5">
          {formatNumber(channel.followers)} người theo dõi
        </div>
      </div>
      <div
        className={`w-2 h-2 rounded-full ${
          channel.connected ? "bg-emerald-500" : "bg-slate-300"
        }`}
        title={channel.connected ? "Đã kết nối" : "Chưa kết nối"}
      />
    </div>
  );
}
