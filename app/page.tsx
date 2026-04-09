import { BrandBreakdown } from "@/components/BrandBreakdown";
import {
  BarChart,
  DonutChart,
  InteractiveAreaChart,
  InteractiveMultiLineChart,
} from "@/components/charts";
import { MetricCard } from "@/components/MetricCard";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import {
  getBrands,
  getChannels,
  getCommentsDaily,
  getDashboardStats,
  getEngagementByPlatform,
  getEngagementDaily,
  getFollowersByPlatform,
  getFollowersDistribution,
  getFollowersGrowth,
  getLikesDaily,
  getManagers,
  getMetricsComparison,
  getRevenueByBrand,
  getRevenueDaily,
  getViewsDaily,
} from "@/lib/api";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default async function OverviewPage() {
  const [
    stats,
    brands,
    channels,
    managers,
    viewsDaily,
    engagementDaily,
    followersGrowth,
    likesDaily,
    commentsDaily,
    revenueDaily,
    engagementByPlatform,
    metricsComparison,
    revenueByBrand,
    followersByPlatform,
    followersDist,
  ] = await Promise.all([
    getDashboardStats(),
    getBrands(),
    getChannels(),
    getManagers(),
    getViewsDaily(),
    getEngagementDaily(),
    getFollowersGrowth(),
    getLikesDaily(),
    getCommentsDaily(),
    getRevenueDaily(),
    getEngagementByPlatform(),
    getMetricsComparison(),
    getRevenueByBrand(),
    getFollowersByPlatform(),
    getFollowersDistribution(),
  ]);

  const totalInteractions =
    stats.totalLikes + stats.totalComments + stats.totalShares;

  // Brand comparison bar chart
  const brandBarData = brands.map((b) => {
    const bChannels = channels.filter((c) => c.brandId === b.id);
    return {
      label: b.name.length > 14 ? b.name.slice(0, 14) + "…" : b.name,
      value: Math.round(bChannels.reduce((s, c) => s + c.revenue, 0)),
      color: b.color,
    };
  });

  return (
    <>
      <PageHeader
        title="Tổng quan"
        description="Số liệu tổng hợp toàn bộ kênh mạng xã hội"
        action={<button className="btn-primary">+ Tạo bài đăng</button>}
      />

      {/* =========================================
          SECTION 1 — SỐ LIỆU TỔNG QUAN
          ========================================= */}
      <div className="mb-2">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Section 1 · Số liệu tổng quan
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <MetricCard
          label="Lượt view"
          value={formatNumber(stats.totalViews)}
          change={stats.viewsChange}
          data={viewsDaily}
          color="#8b5cf6"
          icon="👁"
        />
        <MetricCard
          label="Lượt tương tác"
          value={formatNumber(stats.totalEngagement)}
          change={stats.engagementChange}
          data={engagementDaily}
          color="#06b6d4"
          icon="⚡"
        />
        <MetricCard
          label="Người theo dõi"
          value={formatNumber(stats.totalFollowers)}
          change={stats.followersChange}
          data={followersGrowth}
          color="#4f46e5"
          icon="👥"
        />
        <MetricCard
          label="Like + Comment + Share"
          value={formatNumber(totalInteractions)}
          change={stats.likesChange}
          data={likesDaily}
          color="#ef4444"
          icon="♥"
        />
        <MetricCard
          label="RPM"
          value={`$${stats.avgRpm.toFixed(2)}`}
          change={stats.rpmChange}
          data={commentsDaily}
          color="#10b981"
          icon="📊"
        />
        <MetricCard
          label="Doanh thu"
          value={formatCurrency(stats.totalRevenue, "USD")}
          change={stats.revenueChange}
          data={revenueDaily}
          color="#f59e0b"
          icon="$"
        />
      </div>

      {/* Biểu đồ chi tiết — hover để so sánh */}
      <Section
        title="So sánh Views · Like · Comment · Share · 30 ngày"
        className="mb-6"
      >
        <InteractiveMultiLineChart
          data={metricsComparison}
          series={[
            { key: "views", label: "Views", color: "#8b5cf6" },
            { key: "likes", label: "Like", color: "#ef4444" },
            { key: "comments", label: "Comment", color: "#10b981" },
            { key: "shares", label: "Share", color: "#3b82f6" },
          ]}
          height={280}
        />
      </Section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Section title="Doanh thu hàng ngày · 30 ngày" className="lg:col-span-2">
          <InteractiveAreaChart
            data={revenueDaily}
            color="#f59e0b"
            label="Doanh thu"
            valuePrefix="$"
            height={240}
          />
        </Section>
        <div className="card p-5">
          <div className="text-xs font-medium text-slate-500 mb-4">
            Chi tiết tương tác
          </div>
          <div className="space-y-3">
            <DetailRow
              label="Like"
              value={stats.totalLikes}
              change={stats.likesChange}
              color="#ef4444"
            />
            <DetailRow
              label="Comment"
              value={stats.totalComments}
              change={stats.commentsChange}
              color="#10b981"
            />
            <DetailRow
              label="Share"
              value={stats.totalShares}
              change={stats.sharesChange}
              color="#3b82f6"
            />
            <DetailRow
              label="Lượt tiếp cận"
              value={stats.totalReach}
              change={stats.reachChange}
              color="#f59e0b"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Section title="Tăng trưởng followers theo nền tảng · 30 ngày">
          <InteractiveMultiLineChart
            data={followersByPlatform}
            series={[
              { key: "facebook", label: "Facebook", color: "#1877f2" },
              { key: "instagram", label: "Instagram", color: "#dc2743" },
              { key: "youtube", label: "YouTube", color: "#ff0000" },
              { key: "tiktok", label: "TikTok", color: "#0f172a" },
            ]}
            height={250}
          />
        </Section>
        <Section title="Tương tác theo nền tảng · 14 ngày">
          <InteractiveMultiLineChart
            data={engagementByPlatform}
            series={[
              { key: "facebook", label: "Facebook", color: "#1877f2" },
              { key: "instagram", label: "Instagram", color: "#dc2743" },
              { key: "youtube", label: "YouTube", color: "#ff0000" },
              { key: "tiktok", label: "TikTok", color: "#0f172a" },
            ]}
            height={250}
          />
        </Section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Section title="Doanh thu theo brand · 30 ngày" className="lg:col-span-2">
          <InteractiveMultiLineChart
            data={revenueByBrand}
            series={brands.map((b) => ({
              key: b.id,
              label: b.name,
              color: b.color,
            }))}
            height={250}
            valuePrefix="$"
          />
        </Section>
        <Section title="Phân bổ followers">
          <DonutChart
            data={followersDist}
            centerValue={formatNumber(stats.totalFollowers)}
            centerLabel="Tổng"
            size={180}
          />
        </Section>
      </div>

      <Section title="So sánh doanh thu giữa các brand" className="mb-8">
        <BarChart
          data={brandBarData}
          height={240}
          formatValue={(n) => "$" + formatNumber(n)}
        />
      </Section>

      {/* =========================================
          SECTION 2 — BRAND · PLATFORM · MANAGERS
          ========================================= */}
      <div className="mb-2">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Section 2 · Các brand
        </h2>
      </div>

      <div className="space-y-6">
        {brands.map((brand) => {
          const brandChannels = channels.filter((c) => c.brandId === brand.id);
          return (
            <BrandBreakdown
              key={brand.id}
              brand={brand}
              channels={brandChannels}
              managers={managers}
            />
          );
        })}
      </div>
    </>
  );
}

function DetailRow({
  label,
  value,
  change,
  color,
}: {
  label: string;
  value: number;
  change: number;
  color: string;
}) {
  const positive = change >= 0;
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full" style={{ background: color }} />
        <span className="text-sm text-slate-700">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-sm font-semibold text-slate-900">
          {formatNumber(value)}
        </span>
        <span
          className={`text-[11px] font-medium ${
            positive ? "text-emerald-600" : "text-red-500"
          }`}
        >
          {positive ? "▲" : "▼"} {Math.abs(change)}%
        </span>
      </div>
    </div>
  );
}
