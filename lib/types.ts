// Định nghĩa kiểu dữ liệu dùng chung toàn dự án.
// Khi tích hợp API thật (Shopify, Meta, ...), hãy map response về các kiểu này.

export type Platform =
  | "facebook"
  | "instagram"
  | "twitter"
  | "youtube"
  | "tiktok"
  | "linkedin";

export interface Manager {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarColor: string;
  channelIds: string[];
}

export interface Brand {
  id: string;
  name: string;
  description?: string;
  color: string;
}

export interface Channel {
  id: string;
  name: string;
  platform: Platform;
  handle: string;
  followers: number;
  posts: number; // số bài đăng
  engagementRate: number; // %
  connected: boolean;
  brandId: string;
  managerId: string;
  niche: string; // Chủ đề: Thời trang, Lifestyle, Review, ...
  // Chỉ số chi tiết để hiển thị theo kênh
  views: number;
  likes: number;
  comments: number;
  shares: number;
  reach: number;
  rpm: number; // Revenue per mille (1000 views)
  revenue: number; // USD-equivalent
  avatarColor?: string;
}

export type PostStatus = "published" | "scheduled" | "draft" | "failed";

export interface Post {
  id: string;
  title: string;
  content: string;
  channelId: string;
  platform: Platform;
  status: PostStatus;
  publishedAt?: string; // ISO date
  scheduledAt?: string;
  metrics: {
    likes: number;
    comments: number;
    shares: number;
    reach: number;
  };
}

export interface DashboardStats {
  totalFollowers: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
  totalShares: number;
  totalReach: number;
  totalEngagement: number;
  totalRevenue: number; // USD
  avgRpm: number; // Revenue per mille views
  postsThisMonth: number;
  reachRate: number;
  followersChange: number; // %
  viewsChange: number;
  likesChange: number;
  commentsChange: number;
  sharesChange: number;
  reachChange: number;
  engagementChange: number;
  postsChange: number;
  revenueChange: number;
  rpmChange: number;
}

export interface DailyEngagement {
  day: string; // T2..CN
  value: number;
}

// Time-series cho chart 30 ngày
export interface TimeSeriesPoint {
  date: string; // YYYY-MM-DD
  value: number;
}

export interface MultiSeriesPoint {
  date: string;
  [seriesKey: string]: string | number;
}

// Phân bổ (cho donut/pie chart)
export interface DistributionItem {
  label: string;
  value: number;
  color: string;
}

// Shopify
export interface ShopifyStore {
  id: string;
  name: string;
  domain: string; // your-store.myshopify.com
  currency: string;
  connected: boolean;
  metrics: ShopifyStoreMetrics;
}

export interface ShopifyStoreMetrics {
  revenue: number; // tổng doanh thu (period hiện tại)
  revenueChange: number; // % so với kỳ trước
  traffic: number; // số lượt truy cập store
  trafficChange: number;
  orders: number;
  ordersChange: number;
  conversionRate: number; // %
  avgOrderValue: number;
  complaintRate: number; // % đơn hàng có khiếu nại
  refundRate: number; // % đơn hoàn tiền
  fulfillmentRate: number; // % đơn đã fulfill
}

export interface ShopifyProduct {
  id: string;
  storeId: string;
  title: string;
  price: number;
  currency: string;
  inventory: number;
  imageUrl?: string;
  status: "active" | "draft" | "archived";
}

export interface ShopifyOrder {
  id: string;
  storeId: string;
  orderNumber: string;
  customer: string;
  total: number;
  currency: string;
  status: "paid" | "pending" | "refunded" | "fulfilled";
  createdAt: string;
}
