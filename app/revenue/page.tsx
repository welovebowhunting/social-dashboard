import {
  DonutChart,
  InteractiveAreaChart,
  InteractiveMultiLineChart,
} from "@/components/charts";
import { MetricCard } from "@/components/MetricCard";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import {
  getChannels,
  getComplaintByStore,
  getDashboardStats,
  getOrderStatusDistribution,
  getOrdersDaily,
  getRevenueByBrand,
  getRevenueByStore,
  getRevenueDaily,
  getShopifyStores,
  getTrafficDaily,
} from "@/lib/api";
import type { ShopifyStoreMetrics } from "@/lib/types";
import { formatCurrency, formatNumber, platformMeta } from "@/lib/utils";

function ChangeBadge({ value }: { value: number }) {
  const positive = value >= 0;
  return (
    <span
      className={`text-[11px] font-semibold ${
        positive ? "text-emerald-600" : "text-red-500"
      }`}
    >
      {positive ? "▲" : "▼"} {Math.abs(value)}%
    </span>
  );
}

function complaintBadge(rate: number) {
  if (rate < 2) return { label: "Tốt", cls: "bg-emerald-100 text-emerald-800" };
  if (rate < 4)
    return { label: "Trung bình", cls: "bg-amber-100 text-amber-800" };
  return { label: "Cao", cls: "bg-red-100 text-red-700" };
}

export default async function RevenuePage() {
  const [
    stats,
    channels,
    stores,
    revenueDaily,
    revenueByStore,
    revenueByBrand,
    trafficDaily,
    ordersDaily,
    orderStatusDist,
    complaintByStore,
  ] = await Promise.all([
    getDashboardStats(),
    getChannels(),
    getShopifyStores(),
    getRevenueDaily(),
    getRevenueByStore(),
    getRevenueByBrand(),
    getTrafficDaily(),
    getOrdersDaily(),
    getOrderStatusDistribution(),
    getComplaintByStore(),
  ]);

  // Tổng doanh thu social (ad/RPM)
  const socialRevenue = channels.reduce((s, c) => s + c.revenue, 0);

  // Tổng doanh thu shopify (quy đổi USD đơn giản)
  const shopifyRevenueUSD = stores.reduce((s, st) => {
    const usd = st.currency === "VND" ? st.metrics.revenue / 25000 : st.metrics.revenue;
    return s + usd;
  }, 0);

  const totalRevenue = socialRevenue + shopifyRevenueUSD;
  const totalOrders = stores.reduce((s, st) => s + st.metrics.orders, 0);
  const totalTraffic = stores.reduce((s, st) => s + st.metrics.traffic, 0);

  // Doanh thu theo platform
  const platformRevenue = Array.from(
    channels.reduce((map, c) => {
      const cur = map.get(c.platform) ?? 0;
      map.set(c.platform, cur + c.revenue);
      return map;
    }, new Map<string, number>())
  )
    .map(([platform, value]) => ({
      label: platformMeta[platform as keyof typeof platformMeta]?.label ?? platform,
      value: Math.round(value),
      color:
        platform === "facebook"
          ? "#1877f2"
          : platform === "instagram"
            ? "#dc2743"
            : platform === "youtube"
              ? "#ff0000"
              : platform === "tiktok"
                ? "#0f172a"
                : platform === "twitter"
                  ? "#1d9bf0"
                  : "#0a66c2",
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <>
      <PageHeader
        title="Doanh thu"
        description="Tổng hợp doanh thu từ social media (RPM) và Shopify stores"
        action={<button className="btn-primary">Đồng bộ ngay</button>}
      />

      {/* 1. TỔNG QUAN */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mb-6">
        <MetricCard
          label="Tổng doanh thu"
          value={formatCurrency(totalRevenue, "USD")}
          change={stats.revenueChange}
          data={revenueDaily}
          color="#f59e0b"
          icon="$"
        />
        <MetricCard
          label="Doanh thu social"
          value={formatCurrency(socialRevenue, "USD")}
          change={stats.rpmChange}
          data={revenueDaily}
          color="#10b981"
          icon="📱"
        />
        <MetricCard
          label="Doanh thu Shopify"
          value={formatCurrency(shopifyRevenueUSD, "USD")}
          change={14.2}
          data={ordersDaily}
          color="#4f46e5"
          icon="🛍"
        />
        <MetricCard
          label="RPM trung bình"
          value={`$${stats.avgRpm.toFixed(2)}`}
          change={stats.rpmChange}
          data={revenueDaily}
          color="#8b5cf6"
          icon="📊"
        />
        <MetricCard
          label="Tổng đơn hàng"
          value={formatNumber(totalOrders)}
          change={11.4}
          data={ordersDaily}
          color="#06b6d4"
          icon="📦"
        />
      </div>

      {/* 2. BIỂU ĐỒ — hover để so sánh */}
      <Section title="Doanh thu theo store · 30 ngày" className="mb-6">
        <InteractiveMultiLineChart
          data={revenueByStore}
          series={stores.map((s, i) => ({
            key: s.id,
            label: s.name,
            color: ["#10b981", "#3b82f6", "#f59e0b"][i % 3],
          }))}
          height={280}
          valuePrefix="$"
        />
      </Section>

      <Section title="Doanh thu theo brand · 30 ngày" className="mb-6">
        <InteractiveMultiLineChart
          data={revenueByBrand}
          series={[
            { key: "brand_main", label: "Brand Main", color: "#4f46e5" },
            { key: "brand_vn", label: "Brand Vietnam", color: "#10b981" },
            { key: "brand_shop", label: "Brand Shop & Outlet", color: "#f59e0b" },
          ]}
          height={260}
          valuePrefix="$"
        />
      </Section>

      <Section title="Doanh thu social (RPM) · 30 ngày" className="mb-6">
        <InteractiveAreaChart
          data={revenueDaily}
          color="#10b981"
          label="Doanh thu"
          valuePrefix="$"
          height={220}
        />
      </Section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Section title="Traffic vào store · 30 ngày">
          <InteractiveAreaChart
            data={trafficDaily}
            color="#3b82f6"
            label="Traffic"
          />
        </Section>
        <Section title="Đơn hàng hàng ngày · 30 ngày">
          <InteractiveAreaChart
            data={ordersDaily}
            color="#10b981"
            label="Đơn hàng"
          />
        </Section>
      </div>

      <Section title="Tỷ lệ khiếu nại theo store · 14 ngày" className="mb-6">
        <InteractiveMultiLineChart
          data={complaintByStore}
          series={stores.map((s, i) => ({
            key: s.id,
            label: s.name,
            color: ["#10b981", "#f59e0b", "#ef4444"][i % 3],
          }))}
          height={240}
          valueSuffix="%"
          decimals={1}
        />
      </Section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Section title="Phân bổ trạng thái đơn hàng">
          <DonutChart
            data={orderStatusDist}
            centerValue={formatNumber(
              orderStatusDist.reduce((s, d) => s + d.value, 0)
            )}
            centerLabel="Tổng đơn"
          />
        </Section>
        <Section title="Doanh thu social theo nền tảng">
          <DonutChart
            data={platformRevenue}
            centerValue={formatCurrency(socialRevenue, "USD")}
            centerLabel="Tổng social"
            formatValue={(n) => "$" + formatNumber(n)}
          />
        </Section>
      </div>

      {/* 3. BẢNG CHI TIẾT SHOPIFY */}
      <Section title="Thống kê theo Shopify store" className="mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-semibold text-slate-500 uppercase">
                <th className="py-3 px-2">Store</th>
                <th className="py-3 px-2 text-right">Doanh thu</th>
                <th className="py-3 px-2 text-right">Traffic</th>
                <th className="py-3 px-2 text-right">Đơn hàng</th>
                <th className="py-3 px-2 text-right">CR</th>
                <th className="py-3 px-2 text-right">AOV</th>
                <th className="py-3 px-2 text-right">Khiếu nại</th>
                <th className="py-3 px-2 text-right">Hoàn tiền</th>
                <th className="py-3 px-2 text-right">Fulfill</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((store) => {
                const m = store.metrics;
                const complaint = complaintBadge(m.complaintRate);
                return (
                  <tr
                    key={store.id}
                    className="border-t border-slate-100 text-sm hover:bg-slate-50/50 align-top"
                  >
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                          🛍
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-900">
                            {store.name}
                          </div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {store.domain}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-right">
                      <div className="font-semibold text-slate-900">
                        {formatCurrency(m.revenue, store.currency)}
                      </div>
                      <ChangeBadge value={m.revenueChange} />
                    </td>
                    <td className="py-4 px-2 text-right">
                      <div className="text-slate-800">{formatNumber(m.traffic)}</div>
                      <ChangeBadge value={m.trafficChange} />
                    </td>
                    <td className="py-4 px-2 text-right">
                      <div className="text-slate-800">{formatNumber(m.orders)}</div>
                      <ChangeBadge value={m.ordersChange} />
                    </td>
                    <td className="py-4 px-2 text-right text-slate-700">
                      {m.conversionRate}%
                    </td>
                    <td className="py-4 px-2 text-right text-slate-700">
                      {formatCurrency(m.avgOrderValue, store.currency)}
                    </td>
                    <td className="py-4 px-2 text-right">
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-slate-800">{m.complaintRate}%</span>
                        <span
                          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${complaint.cls}`}
                        >
                          {complaint.label}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-right text-slate-700">
                      {m.refundRate}%
                    </td>
                    <td className="py-4 px-2 text-right text-slate-700">
                      {m.fulfillmentRate}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Doanh thu social theo kênh */}
      <Section title="Doanh thu theo kênh social media">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs font-semibold text-slate-500 uppercase">
                <th className="py-3 px-2">Kênh</th>
                <th className="py-3 px-2">Nền tảng</th>
                <th className="py-3 px-2 text-right">Views</th>
                <th className="py-3 px-2 text-right">RPM</th>
                <th className="py-3 px-2 text-right">Doanh thu</th>
              </tr>
            </thead>
            <tbody>
              {[...channels]
                .sort((a, b) => b.revenue - a.revenue)
                .map((c) => {
                  const meta = platformMeta[c.platform];
                  return (
                    <tr
                      key={c.id}
                      className="border-t border-slate-100 text-sm hover:bg-slate-50/50"
                    >
                      <td className="py-3.5 px-2 font-medium text-slate-900">
                        {c.name}
                      </td>
                      <td className="py-3.5 px-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-6 h-6 rounded flex items-center justify-center text-white text-[11px] font-bold ${meta.bg}`}
                          >
                            {meta.symbol}
                          </div>
                          <span className="text-slate-600">{meta.label}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-2 text-right text-slate-700">
                        {formatNumber(c.views)}
                      </td>
                      <td className="py-3.5 px-2 text-right text-slate-700">
                        ${c.rpm.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-2 text-right font-semibold text-slate-900">
                        ${formatNumber(c.revenue)}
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
