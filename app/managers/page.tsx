import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { getBrands, getChannels, getManagers } from "@/lib/api";
import { formatNumber, platformMeta } from "@/lib/utils";

export default async function ManagersPage() {
  const [managers, channels, brands] = await Promise.all([
    getManagers(),
    getChannels(),
    getBrands(),
  ]);

  return (
    <>
      <PageHeader
        title="Người quản lý"
        description={`${managers.length} người quản lý đang chịu trách nhiệm ${channels.length} kênh`}
        action={<button className="btn-primary">+ Thêm người quản lý</button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {managers.map((mgr) => {
          const mgrChannels = channels.filter((c) => mgr.channelIds.includes(c.id));
          const totalFollowers = mgrChannels.reduce((s, c) => s + c.followers, 0);
          const totalViews = mgrChannels.reduce((s, c) => s + c.views, 0);
          const brandIds = Array.from(new Set(mgrChannels.map((c) => c.brandId)));
          const mgrBrands = brands.filter((b) => brandIds.includes(b.id));

          return (
            <div key={mgr.id} className="card p-5">
              <div className="flex items-start gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-base shrink-0"
                  style={{ background: mgr.avatarColor }}
                >
                  {mgr.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-slate-900 truncate">
                    {mgr.name}
                  </div>
                  <div className="text-xs text-slate-500">{mgr.role}</div>
                  <div className="text-[11px] text-slate-400 truncate">
                    {mgr.email}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 py-3 border-y border-slate-100 text-center">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Kênh</div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">
                    {mgrChannels.length}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Followers</div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">
                    {formatNumber(totalFollowers)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Views</div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">
                    {formatNumber(totalViews)}
                  </div>
                </div>
              </div>

              <div className="mt-3">
                <div className="text-[11px] font-semibold text-slate-400 uppercase mb-2">
                  Brand phụ trách
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {mgrBrands.map((b) => (
                    <span
                      key={b.id}
                      className="text-[11px] font-medium px-2 py-0.5 rounded"
                      style={{
                        background: `${b.color}18`,
                        color: b.color,
                      }}
                    >
                      {b.name}
                    </span>
                  ))}
                </div>

                <div className="text-[11px] font-semibold text-slate-400 uppercase mb-2">
                  Kênh đang quản lý
                </div>
                <div className="space-y-1.5">
                  {mgrChannels.map((c) => {
                    const meta = platformMeta[c.platform];
                    return (
                      <div
                        key={c.id}
                        className="flex items-center gap-2 text-xs"
                      >
                        <div
                          className={`w-5 h-5 rounded flex items-center justify-center text-white text-[10px] font-bold shrink-0 ${meta.bg}`}
                        >
                          {meta.symbol}
                        </div>
                        <span className="text-slate-700 truncate flex-1">
                          {c.name}
                        </span>
                        <span className="text-slate-400 shrink-0">
                          {formatNumber(c.followers)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bảng tổng hợp */}
      <Section title="Tổng hợp phân công" className="mt-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-semibold text-slate-500 uppercase">
                <th className="py-3 px-2">Người quản lý</th>
                <th className="py-3 px-2">Vai trò</th>
                <th className="py-3 px-2 text-right">Số kênh</th>
                <th className="py-3 px-2 text-right">Followers</th>
                <th className="py-3 px-2 text-right">Views</th>
                <th className="py-3 px-2 text-right">Doanh thu</th>
              </tr>
            </thead>
            <tbody>
              {managers.map((mgr) => {
                const mgrChannels = channels.filter((c) =>
                  mgr.channelIds.includes(c.id)
                );
                const tf = mgrChannels.reduce((s, c) => s + c.followers, 0);
                const tv = mgrChannels.reduce((s, c) => s + c.views, 0);
                const tr = mgrChannels.reduce((s, c) => s + c.revenue, 0);
                return (
                  <tr
                    key={mgr.id}
                    className="border-t border-slate-100 text-sm hover:bg-slate-50/50"
                  >
                    <td className="py-3.5 px-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs"
                          style={{ background: mgr.avatarColor }}
                        >
                          {mgr.name.charAt(0)}
                        </div>
                        <span className="font-medium text-slate-900">
                          {mgr.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-2 text-slate-600">{mgr.role}</td>
                    <td className="py-3.5 px-2 text-right text-slate-700">
                      {mgrChannels.length}
                    </td>
                    <td className="py-3.5 px-2 text-right text-slate-700">
                      {formatNumber(tf)}
                    </td>
                    <td className="py-3.5 px-2 text-right text-slate-700">
                      {formatNumber(tv)}
                    </td>
                    <td className="py-3.5 px-2 text-right text-slate-900 font-semibold">
                      ${formatNumber(tr)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
