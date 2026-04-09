import type { Brand, Channel, Manager, Platform } from "@/lib/types";
import { formatCurrency, formatNumber, platformMeta } from "@/lib/utils";

interface BrandBreakdownProps {
  brand: Brand;
  channels: Channel[];
  managers: Manager[];
}

const platformOrder: Platform[] = [
  "facebook",
  "instagram",
  "youtube",
  "tiktok",
  "twitter",
  "linkedin",
];

export function BrandBreakdown({ brand, channels, managers }: BrandBreakdownProps) {
  // Group theo platform
  const platforms = platformOrder
    .map((p) => {
      const items = channels.filter((c) => c.platform === p);
      if (!items.length) return null;
      const totalFollowers = items.reduce((s, c) => s + c.followers, 0);
      const totalViews = items.reduce((s, c) => s + c.views, 0);
      const totalRevenue = items.reduce((s, c) => s + c.revenue, 0);
      const totalEngagement = items.reduce(
        (s, c) => s + c.likes + c.comments + c.shares,
        0
      );
      return {
        platform: p,
        meta: platformMeta[p],
        items,
        totalFollowers,
        totalViews,
        totalRevenue,
        totalEngagement,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const brandFollowers = channels.reduce((s, c) => s + c.followers, 0);
  const brandRevenue = channels.reduce((s, c) => s + c.revenue, 0);
  const brandViews = channels.reduce((s, c) => s + c.views, 0);

  return (
    <div className="card overflow-hidden">
      {/* Header thương hiệu */}
      <div
        className="p-5 border-b border-slate-100 flex items-center gap-4"
        style={{
          background: `linear-gradient(90deg, ${brand.color}14, transparent)`,
        }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0"
          style={{ background: brand.color }}
        >
          {brand.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-slate-900 text-base truncate">
            {brand.name}
          </div>
          {brand.description && (
            <div className="text-xs text-slate-500 truncate">
              {brand.description}
            </div>
          )}
        </div>
        <div className="hidden md:flex items-center gap-6 shrink-0 text-xs">
          <div className="text-right">
            <div className="text-slate-400">Followers</div>
            <div className="font-semibold text-slate-900">
              {formatNumber(brandFollowers)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-slate-400">Views</div>
            <div className="font-semibold text-slate-900">
              {formatNumber(brandViews)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-slate-400">Doanh thu</div>
            <div className="font-semibold text-slate-900">
              {formatCurrency(brandRevenue, "USD")}
            </div>
          </div>
        </div>
      </div>

      {/* Bảng platform */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-[11px] font-semibold text-slate-500 uppercase bg-slate-50/50">
              <th className="py-3 px-4">Nền tảng</th>
              <th className="py-3 px-4 text-right">Kênh</th>
              <th className="py-3 px-4 text-right">Followers</th>
              <th className="py-3 px-4 text-right">Views</th>
              <th className="py-3 px-4 text-right">Tương tác</th>
              <th className="py-3 px-4 text-right">Doanh thu</th>
              <th className="py-3 px-4">Danh sách kênh · Người quản lý</th>
            </tr>
          </thead>
          <tbody>
            {platforms.map((p) => (
              <tr
                key={p.platform}
                className="border-t border-slate-100 text-sm align-top"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-md flex items-center justify-center text-white text-sm font-bold ${p.meta.bg}`}
                    >
                      {p.meta.symbol}
                    </div>
                    <span className="font-semibold text-slate-900">
                      {p.meta.label}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4 text-right text-slate-700 font-medium">
                  {p.items.length}
                </td>
                <td className="py-4 px-4 text-right text-slate-700">
                  {formatNumber(p.totalFollowers)}
                </td>
                <td className="py-4 px-4 text-right text-slate-700">
                  {formatNumber(p.totalViews)}
                </td>
                <td className="py-4 px-4 text-right text-slate-700">
                  {formatNumber(p.totalEngagement)}
                </td>
                <td className="py-4 px-4 text-right text-slate-800 font-semibold">
                  {formatCurrency(p.totalRevenue, "USD")}
                </td>
                <td className="py-4 px-4">
                  <div className="space-y-1.5 min-w-[240px]">
                    {p.items.map((c) => {
                      const mgr = managers.find((m) => m.id === c.managerId);
                      return (
                        <div
                          key={c.id}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="font-medium text-slate-800 truncate">
                              {c.name}
                            </div>
                            <div className="text-slate-400 truncate">
                              {c.handle} · {formatNumber(c.followers)}
                            </div>
                          </div>
                          {mgr && (
                            <div className="flex items-center gap-1.5 shrink-0">
                              <div
                                className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                                style={{ background: mgr.avatarColor }}
                              >
                                {mgr.name.charAt(0)}
                              </div>
                              <span className="text-slate-600 truncate max-w-[100px]">
                                {mgr.name}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
