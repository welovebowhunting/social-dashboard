// Mock data ban đầu — bạn có thể tự sửa số liệu/nội dung tại đây.
// Khi sẵn sàng dùng data thật, hãy thay thế bằng các API adapter trong lib/api/.

import type {
  Brand,
  Channel,
  DailyEngagement,
  DashboardStats,
  DistributionItem,
  Manager,
  MultiSeriesPoint,
  Post,
  ShopifyOrder,
  ShopifyProduct,
  ShopifyStore,
  TimeSeriesPoint,
} from "./types";

// ============ TIME SERIES HELPERS ============
function genDates(days: number): string[] {
  const out: string[] = [];
  const end = new Date("2026-04-08");
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end);
    d.setDate(end.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

function genSeries(days: number, base: number, variance: number, trend = 0): TimeSeriesPoint[] {
  const dates = genDates(days);
  return dates.map((date, i) => ({
    date,
    value: Math.max(
      0,
      Math.round(
        base +
          trend * i +
          Math.sin(i / 2) * variance * 0.6 +
          (Math.random() - 0.5) * variance
      )
    ),
  }));
}

// ============ MANAGERS (Người quản lý) ============
export const mockManagers: Manager[] = [
  {
    id: "mgr_1",
    name: "Nguyễn Thu Hà",
    email: "ha.nguyen@brand.com",
    role: "Social Media Lead",
    avatarColor: "#4f46e5",
    channelIds: ["ch_fb_main", "ch_ig_main", "ch_ig_lifestyle"],
  },
  {
    id: "mgr_2",
    name: "Trần Minh Quân",
    email: "quan.tran@brand.com",
    role: "Content Manager",
    avatarColor: "#10b981",
    channelIds: ["ch_fb_vn", "ch_tt_vn", "ch_tt_main"],
  },
  {
    id: "mgr_3",
    name: "Lê Hoàng Anh",
    email: "anh.le@brand.com",
    role: "Video Producer",
    avatarColor: "#ef4444",
    channelIds: ["ch_yt_main", "ch_yt_review"],
  },
  {
    id: "mgr_4",
    name: "Phạm Diệu Linh",
    email: "linh.pham@brand.com",
    role: "Community Manager",
    avatarColor: "#f59e0b",
    channelIds: ["ch_fb_shop", "ch_tw_main", "ch_li_main"],
  },
];

// ============ BRANDS ============
export const mockBrands: Brand[] = [
  {
    id: "brand_main",
    name: "Brand Main",
    description: "Thương hiệu chính toàn cầu",
    color: "#4f46e5",
  },
  {
    id: "brand_vn",
    name: "Brand Vietnam",
    description: "Thị trường Việt Nam",
    color: "#10b981",
  },
  {
    id: "brand_shop",
    name: "Brand Shop & Outlet",
    description: "Bán lẻ & outlet",
    color: "#f59e0b",
  },
];

// ============ CHANNELS ============
// Mỗi channel thuộc về 1 brand và có 1 người quản lý.
export const mockChannels: Channel[] = [
  // Brand Main
  {
    id: "ch_fb_main",
    name: "Brand Main Page",
    platform: "facebook",
    handle: "@yourbrand",
    followers: 48200,
    posts: 1185,
    engagementRate: 4.8,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_1",
    niche: "Thời trang",
    views: 420000,
    likes: 38200,
    comments: 6800,
    shares: 4200,
    reach: 185000,
    rpm: 2.8,
    revenue: 1176,
  },
  {
    id: "ch_ig_main",
    name: "Brand Official",
    platform: "instagram",
    handle: "@yourbrand",
    followers: 32500,
    posts: 499,
    engagementRate: 6.2,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_1",
    niche: "Thời trang",
    views: 380000,
    likes: 46200,
    comments: 5400,
    shares: 3100,
    reach: 148000,
    rpm: 3.1,
    revenue: 1178,
  },
  {
    id: "ch_ig_lifestyle",
    name: "Brand Lifestyle",
    platform: "instagram",
    handle: "@yourbrand.life",
    followers: 18700,
    posts: 357,
    engagementRate: 7.8,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_1",
    niche: "Lifestyle",
    views: 220000,
    likes: 28400,
    comments: 3200,
    shares: 1900,
    reach: 86000,
    rpm: 3.4,
    revenue: 748,
  },
  {
    id: "ch_yt_main",
    name: "Brand Channel",
    platform: "youtube",
    handle: "@yourbrand",
    followers: 22100,
    posts: 405,
    engagementRate: 7.4,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_3",
    niche: "Thời trang",
    views: 680000,
    likes: 42800,
    comments: 5600,
    shares: 3800,
    reach: 240000,
    rpm: 4.8,
    revenue: 3264,
  },
  {
    id: "ch_yt_review",
    name: "Brand Reviews",
    platform: "youtube",
    handle: "@yourbrand.reviews",
    followers: 9300,
    posts: 242,
    engagementRate: 8.9,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_3",
    niche: "Review sản phẩm",
    views: 320000,
    likes: 24600,
    comments: 3200,
    shares: 2100,
    reach: 118000,
    rpm: 5.2,
    revenue: 1664,
  },
  {
    id: "ch_tw_main",
    name: "Brand X",
    platform: "twitter",
    handle: "@yourbrand",
    followers: 15800,
    posts: 397,
    engagementRate: 3.1,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_4",
    niche: "Tin tức & Cộng đồng",
    views: 185000,
    likes: 8200,
    comments: 1400,
    shares: 2800,
    reach: 72000,
    rpm: 1.6,
    revenue: 296,
  },
  // Brand Vietnam
  {
    id: "ch_fb_vn",
    name: "Brand Vietnam",
    platform: "facebook",
    handle: "@yourbrand.vn",
    followers: 28100,
    posts: 797,
    engagementRate: 5.2,
    connected: true,
    brandId: "brand_vn",
    managerId: "mgr_2",
    niche: "Thời trang",
    views: 310000,
    likes: 24800,
    comments: 4600,
    shares: 2900,
    reach: 132000,
    rpm: 2.4,
    revenue: 744,
  },
  {
    id: "ch_tt_vn",
    name: "Brand VN TikTok",
    platform: "tiktok",
    handle: "@yourbrand.vn",
    followers: 14200,
    posts: 231,
    engagementRate: 11.3,
    connected: true,
    brandId: "brand_vn",
    managerId: "mgr_2",
    niche: "Giải trí & Trend",
    views: 920000,
    likes: 82000,
    comments: 9400,
    shares: 14800,
    reach: 320000,
    rpm: 2.1,
    revenue: 1932,
  },
  {
    id: "ch_tt_main",
    name: "Brand TikTok",
    platform: "tiktok",
    handle: "@yourbrand",
    followers: 8400,
    posts: 179,
    engagementRate: 9.6,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_2",
    niche: "Giải trí & Trend",
    views: 540000,
    likes: 48000,
    comments: 5200,
    shares: 8200,
    reach: 196000,
    rpm: 2.0,
    revenue: 1080,
  },
  // Brand Shop & Outlet
  {
    id: "ch_fb_shop",
    name: "Brand Shop",
    platform: "facebook",
    handle: "@yourbrand.shop",
    followers: 12400,
    posts: 191,
    engagementRate: 3.6,
    connected: true,
    brandId: "brand_shop",
    managerId: "mgr_4",
    niche: "Khuyến mãi & Shop",
    views: 140000,
    likes: 9200,
    comments: 1800,
    shares: 1100,
    reach: 58000,
    rpm: 2.2,
    revenue: 308,
  },
  {
    id: "ch_li_main",
    name: "Brand Company",
    platform: "linkedin",
    handle: "yourbrand",
    followers: 1400,
    posts: 25,
    engagementRate: 2.3,
    connected: false,
    brandId: "brand_main",
    managerId: "mgr_4",
    niche: "Doanh nghiệp",
    views: 24000,
    likes: 980,
    comments: 160,
    shares: 240,
    reach: 9800,
    rpm: 1.8,
    revenue: 43,
  },
  // Thêm niche phụ
  {
    id: "ch_fb_lifestyle",
    name: "Brand Lifestyle FB",
    platform: "facebook",
    handle: "@yourbrand.life",
    followers: 18600,
    posts: 419,
    engagementRate: 4.1,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_1",
    niche: "Lifestyle",
    views: 196000,
    likes: 15200,
    comments: 2600,
    shares: 1700,
    reach: 78000,
    rpm: 2.6,
    revenue: 509,
  },
  {
    id: "ch_fb_review",
    name: "Brand Review Hub",
    platform: "facebook",
    handle: "@yourbrand.review",
    followers: 9800,
    posts: 150,
    engagementRate: 5.4,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_3",
    niche: "Review sản phẩm",
    views: 128000,
    likes: 9600,
    comments: 1900,
    shares: 1200,
    reach: 52000,
    rpm: 2.9,
    revenue: 371,
  },
  {
    id: "ch_ig_beauty",
    name: "Brand Beauty",
    platform: "instagram",
    handle: "@yourbrand.beauty",
    followers: 14200,
    posts: 255,
    engagementRate: 6.8,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_1",
    niche: "Làm đẹp",
    views: 168000,
    likes: 21400,
    comments: 2600,
    shares: 1500,
    reach: 66000,
    rpm: 3.2,
    revenue: 537,
  },
  {
    id: "ch_yt_lifestyle",
    name: "Brand Daily Vlog",
    platform: "youtube",
    handle: "@yourbrand.daily",
    followers: 6400,
    posts: 158,
    engagementRate: 7.1,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_3",
    niche: "Lifestyle",
    views: 228000,
    likes: 16800,
    comments: 2200,
    shares: 1400,
    reach: 86000,
    rpm: 4.4,
    revenue: 1003,
  },
  {
    id: "ch_tt_review",
    name: "Brand Unbox TikTok",
    platform: "tiktok",
    handle: "@yourbrand.unbox",
    followers: 11200,
    posts: 259,
    engagementRate: 10.4,
    connected: true,
    brandId: "brand_main",
    managerId: "mgr_3",
    niche: "Review sản phẩm",
    views: 680000,
    likes: 58200,
    comments: 6400,
    shares: 10200,
    reach: 244000,
    rpm: 2.2,
    revenue: 1496,
  },
];

// ============ POSTS ============
export const mockPosts: Post[] = [
  {
    id: "p_1",
    title: "Ra mắt sản phẩm mới mùa xuân 2026",
    content: "Bộ sưu tập mới đã có mặt — khám phá ngay hôm nay!",
    channelId: "ch_fb_main",
    platform: "facebook",
    status: "published",
    publishedAt: "2026-04-05T09:00:00Z",
    metrics: { likes: 1820, comments: 340, shares: 280, reach: 24000 },
  },
  {
    id: "p_2",
    title: "Hậu trường buổi chụp hình",
    content: "Một ngày cùng team sản xuất.",
    channelId: "ch_ig_main",
    platform: "instagram",
    status: "published",
    publishedAt: "2026-04-04T12:30:00Z",
    metrics: { likes: 1500, comments: 210, shares: 95, reach: 18000 },
  },
  {
    id: "p_3",
    title: "Chương trình ưu đãi tháng 4",
    content: "Giảm 20% cho đơn hàng đầu tiên.",
    channelId: "ch_fb_vn",
    platform: "facebook",
    status: "scheduled",
    scheduledAt: "2026-04-15T08:00:00Z",
    metrics: { likes: 0, comments: 0, shares: 0, reach: 0 },
  },
  {
    id: "p_4",
    title: "Video review khách hàng",
    content: "Khách hàng thật, trải nghiệm thật.",
    channelId: "ch_yt_review",
    platform: "youtube",
    status: "published",
    publishedAt: "2026-04-02T15:00:00Z",
    metrics: { likes: 4200, comments: 580, shares: 410, reach: 52000 },
  },
  {
    id: "p_5",
    title: "Bài viết blog tuần này",
    content: "Xu hướng marketing 2026.",
    channelId: "ch_li_main",
    platform: "linkedin",
    status: "draft",
    metrics: { likes: 0, comments: 0, shares: 0, reach: 0 },
  },
  {
    id: "p_6",
    title: "Trend dance challenge tuần này",
    content: "Tham gia thử thách cùng chúng tôi!",
    channelId: "ch_tt_vn",
    platform: "tiktok",
    status: "published",
    publishedAt: "2026-04-06T18:00:00Z",
    metrics: { likes: 8200, comments: 920, shares: 1500, reach: 96000 },
  },
  {
    id: "p_7",
    title: "Lookbook mùa xuân",
    content: "Phối đồ theo xu hướng 2026.",
    channelId: "ch_ig_lifestyle",
    platform: "instagram",
    status: "published",
    publishedAt: "2026-04-03T10:00:00Z",
    metrics: { likes: 2400, comments: 180, shares: 130, reach: 22000 },
  },
];

// ============ DASHBOARD STATS ============
// Các số tổng quan này sẽ được tính từ channels — nhưng để nhanh mình hardcode trong mock.
export const mockStats: DashboardStats = {
  totalFollowers: 211100,
  totalViews: 4140000,
  totalLikes: 353400,
  totalComments: 46800,
  totalShares: 45200,
  totalReach: 1664800,
  totalEngagement: 445400,
  totalRevenue: 12433,
  avgRpm: 2.8,
  postsThisMonth: 142,
  reachRate: 6.4,
  followersChange: 12.5,
  viewsChange: 18.4,
  likesChange: 9.6,
  commentsChange: 6.2,
  sharesChange: 11.8,
  reachChange: -0.6,
  engagementChange: 8.2,
  postsChange: 4.1,
  revenueChange: 16.4,
  rpmChange: 3.2,
};

export const mockDailyEngagement: DailyEngagement[] = [
  { day: "T2", value: 60 },
  { day: "T3", value: 80 },
  { day: "T4", value: 45 },
  { day: "T5", value: 90 },
  { day: "T6", value: 70 },
  { day: "T7", value: 95 },
  { day: "CN", value: 65 },
];

// ============ TIME-SERIES DATA cho biểu đồ ============

export const mockFollowersGrowth: TimeSeriesPoint[] = genSeries(30, 200000, 800, 380);
export const mockEngagementDaily: TimeSeriesPoint[] = genSeries(30, 1800, 600, 18);
export const mockReachDaily: TimeSeriesPoint[] = genSeries(30, 12000, 3500, 80);
export const mockViewsDaily: TimeSeriesPoint[] = genSeries(30, 38000, 9000, 320);
export const mockLikesDaily: TimeSeriesPoint[] = genSeries(30, 4800, 1200, 28);
export const mockCommentsDaily: TimeSeriesPoint[] = genSeries(30, 850, 220, 6);
export const mockSharesDaily: TimeSeriesPoint[] = genSeries(30, 820, 240, 8);
export const mockRevenueDaily: TimeSeriesPoint[] = genSeries(30, 380, 110, 4);

// So sánh Views vs Engagement metrics 30 ngày
export const mockMetricsComparison: MultiSeriesPoint[] = (() => {
  const dates = genDates(30);
  return dates.map((date, i) => ({
    date,
    views: 35000 + Math.round(Math.sin(i / 3) * 9000 + Math.random() * 6000 + i * 300),
    likes: 4500 + Math.round(Math.cos(i / 2.5) * 1200 + Math.random() * 800 + i * 30),
    comments: 820 + Math.round(Math.sin(i / 2) * 200 + Math.random() * 150 + i * 5),
    shares: 780 + Math.round(Math.cos(i / 2.8) * 220 + Math.random() * 160 + i * 6),
  }));
})();

// Doanh thu theo brand 30 ngày (USD-equivalent)
export const mockRevenueByBrand: MultiSeriesPoint[] = (() => {
  const dates = genDates(30);
  return dates.map((date, i) => ({
    date,
    brand_main: 280 + Math.round(Math.sin(i / 3) * 60 + Math.random() * 40 + i * 2.4),
    brand_vn: 180 + Math.round(Math.cos(i / 2.5) * 50 + Math.random() * 35 + i * 2.8),
    brand_shop: 85 + Math.round(Math.sin(i / 4) * 20 + Math.random() * 18 + i * 0.8),
  }));
})();

// Followers growth theo platform 30 ngày
export const mockFollowersByPlatform: MultiSeriesPoint[] = (() => {
  const dates = genDates(30);
  return dates.map((date, i) => ({
    date,
    facebook: 84000 + Math.round(i * 150 + Math.random() * 200),
    instagram: 48000 + Math.round(i * 110 + Math.random() * 180),
    youtube: 29500 + Math.round(i * 65 + Math.random() * 120),
    tiktok: 20200 + Math.round(i * 85 + Math.random() * 200),
  }));
})();

export const mockEngagementByPlatform: MultiSeriesPoint[] = (() => {
  const dates = genDates(14);
  return dates.map((date, i) => ({
    date,
    facebook: 800 + Math.round(Math.sin(i / 2) * 200 + Math.random() * 150),
    instagram: 1200 + Math.round(Math.cos(i / 1.8) * 250 + Math.random() * 180),
    youtube: 600 + Math.round(Math.sin(i / 2.5) * 150 + Math.random() * 120),
    tiktok: 1500 + Math.round(Math.cos(i / 1.5) * 400 + Math.random() * 200),
  }));
})();

export const mockFollowersDistribution: DistributionItem[] = [
  { label: "Facebook", value: 88700, color: "#1877f2" },
  { label: "Instagram", value: 51200, color: "#dc2743" },
  { label: "YouTube", value: 31400, color: "#ff0000" },
  { label: "TikTok", value: 22600, color: "#000000" },
  { label: "Twitter / X", value: 15800, color: "#1d9bf0" },
  { label: "LinkedIn", value: 1400, color: "#0a66c2" },
];

export const mockPostStatusDistribution: DistributionItem[] = [
  { label: "Đã đăng", value: 86, color: "#10b981" },
  { label: "Lên lịch", value: 24, color: "#f59e0b" },
  { label: "Bản nháp", value: 18, color: "#94a3b8" },
  { label: "Thất bại", value: 4, color: "#ef4444" },
];

// ============ SHOPIFY STORES ============
export const mockShopifyStores: ShopifyStore[] = [
  {
    id: "store_main",
    name: "Brand Global Store",
    domain: "brand-global.myshopify.com",
    currency: "USD",
    connected: true,
    metrics: {
      revenue: 184320,
      revenueChange: 14.2,
      traffic: 28400,
      trafficChange: 9.8,
      orders: 1247,
      ordersChange: 11.4,
      conversionRate: 4.4,
      avgOrderValue: 147.8,
      complaintRate: 1.8,
      refundRate: 2.4,
      fulfillmentRate: 96.2,
    },
  },
  {
    id: "store_vn",
    name: "Brand Vietnam",
    domain: "brand-vn.myshopify.com",
    currency: "VND",
    connected: true,
    metrics: {
      revenue: 1245000000,
      revenueChange: 22.6,
      traffic: 18900,
      trafficChange: 18.4,
      orders: 892,
      ordersChange: 16.2,
      conversionRate: 4.7,
      avgOrderValue: 1395000,
      complaintRate: 2.6,
      refundRate: 3.1,
      fulfillmentRate: 94.8,
    },
  },
  {
    id: "store_outlet",
    name: "Brand Outlet",
    domain: "brand-outlet.myshopify.com",
    currency: "USD",
    connected: true,
    metrics: {
      revenue: 56240,
      revenueChange: -3.8,
      traffic: 9200,
      trafficChange: -1.2,
      orders: 384,
      ordersChange: -2.1,
      conversionRate: 4.2,
      avgOrderValue: 146.5,
      complaintRate: 4.2,
      refundRate: 5.6,
      fulfillmentRate: 91.4,
    },
  },
];

export const mockShopifyProducts: ShopifyProduct[] = [
  {
    id: "sp_1",
    storeId: "store_vn",
    title: "Áo thun cotton premium",
    price: 350000,
    currency: "VND",
    inventory: 124,
    status: "active",
  },
  {
    id: "sp_2",
    storeId: "store_vn",
    title: "Quần jeans slim fit",
    price: 650000,
    currency: "VND",
    inventory: 58,
    status: "active",
  },
  {
    id: "sp_3",
    storeId: "store_main",
    title: "Premium Cotton T-Shirt",
    price: 24,
    currency: "USD",
    inventory: 320,
    status: "active",
  },
  {
    id: "sp_4",
    storeId: "store_outlet",
    title: "Canvas tote bag",
    price: 9,
    currency: "USD",
    inventory: 0,
    status: "draft",
  },
];

export const mockRevenueByStore: MultiSeriesPoint[] = (() => {
  const dates = genDates(30);
  return dates.map((date, i) => ({
    date,
    store_main: 5500 + Math.round(Math.sin(i / 3) * 1200 + Math.random() * 800 + i * 40),
    store_vn: 3800 + Math.round(Math.cos(i / 2.5) * 900 + Math.random() * 600 + i * 60),
    store_outlet: 1800 + Math.round(Math.sin(i / 4) * 400 + Math.random() * 300 - i * 5),
  }));
})();

export const mockTrafficDaily: TimeSeriesPoint[] = genSeries(30, 1800, 500, 25);
export const mockOrdersDaily: TimeSeriesPoint[] = genSeries(30, 80, 25, 1.2);

export const mockOrderStatusDistribution: DistributionItem[] = [
  { label: "Đã thanh toán", value: 1280, color: "#10b981" },
  { label: "Đã giao", value: 980, color: "#3b82f6" },
  { label: "Chờ xử lý", value: 184, color: "#f59e0b" },
  { label: "Hoàn tiền", value: 79, color: "#94a3b8" },
];

export const mockComplaintByStore: MultiSeriesPoint[] = (() => {
  const dates = genDates(14);
  return dates.map((date, i) => ({
    date,
    store_main: +(1.5 + Math.sin(i / 3) * 0.5 + Math.random() * 0.4).toFixed(1),
    store_vn: +(2.4 + Math.cos(i / 2) * 0.6 + Math.random() * 0.5).toFixed(1),
    store_outlet: +(3.8 + Math.sin(i / 2.5) * 0.7 + Math.random() * 0.6).toFixed(1),
  }));
})();

export const mockShopifyOrders: ShopifyOrder[] = [
  {
    id: "so_1",
    storeId: "store_vn",
    orderNumber: "#1024",
    customer: "Nguyễn Văn A",
    total: 1000000,
    currency: "VND",
    status: "paid",
    createdAt: "2026-04-07T10:15:00Z",
  },
  {
    id: "so_2",
    storeId: "store_main",
    orderNumber: "#G-8821",
    customer: "John Smith",
    total: 148,
    currency: "USD",
    status: "fulfilled",
    createdAt: "2026-04-07T08:42:00Z",
  },
  {
    id: "so_3",
    storeId: "store_vn",
    orderNumber: "#1023",
    customer: "Trần Thị B",
    total: 650000,
    currency: "VND",
    status: "pending",
    createdAt: "2026-04-06T19:20:00Z",
  },
  {
    id: "so_4",
    storeId: "store_outlet",
    orderNumber: "#O-552",
    customer: "Maria Garcia",
    total: 86,
    currency: "USD",
    status: "refunded",
    createdAt: "2026-04-06T14:05:00Z",
  },
];
