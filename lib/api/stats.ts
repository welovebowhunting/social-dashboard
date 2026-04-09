import {
  mockCommentsDaily,
  mockDailyEngagement,
  mockEngagementByPlatform,
  mockEngagementDaily,
  mockFollowersByPlatform,
  mockFollowersDistribution,
  mockFollowersGrowth,
  mockLikesDaily,
  mockMetricsComparison,
  mockPostStatusDistribution,
  mockReachDaily,
  mockRevenueByBrand,
  mockRevenueDaily,
  mockSharesDaily,
  mockStats,
  mockViewsDaily,
} from "../mock-data";
import type {
  DailyEngagement,
  DashboardStats,
  DistributionItem,
  MultiSeriesPoint,
  TimeSeriesPoint,
} from "../types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

export async function getDashboardStats(): Promise<DashboardStats> {
  if (USE_MOCK) return mockStats;
  return mockStats;
}

export async function getDailyEngagement(): Promise<DailyEngagement[]> {
  return mockDailyEngagement;
}

export async function getFollowersGrowth(): Promise<TimeSeriesPoint[]> {
  return mockFollowersGrowth;
}

export async function getEngagementDaily(): Promise<TimeSeriesPoint[]> {
  return mockEngagementDaily;
}

export async function getReachDaily(): Promise<TimeSeriesPoint[]> {
  return mockReachDaily;
}

export async function getViewsDaily(): Promise<TimeSeriesPoint[]> {
  return mockViewsDaily;
}

export async function getLikesDaily(): Promise<TimeSeriesPoint[]> {
  return mockLikesDaily;
}

export async function getCommentsDaily(): Promise<TimeSeriesPoint[]> {
  return mockCommentsDaily;
}

export async function getSharesDaily(): Promise<TimeSeriesPoint[]> {
  return mockSharesDaily;
}

export async function getRevenueDaily(): Promise<TimeSeriesPoint[]> {
  return mockRevenueDaily;
}

export async function getMetricsComparison(): Promise<MultiSeriesPoint[]> {
  return mockMetricsComparison;
}

export async function getRevenueByBrand(): Promise<MultiSeriesPoint[]> {
  return mockRevenueByBrand;
}

export async function getFollowersByPlatform(): Promise<MultiSeriesPoint[]> {
  return mockFollowersByPlatform;
}

export async function getEngagementByPlatform(): Promise<MultiSeriesPoint[]> {
  return mockEngagementByPlatform;
}

export async function getFollowersDistribution(): Promise<DistributionItem[]> {
  return mockFollowersDistribution;
}

export async function getPostStatusDistribution(): Promise<DistributionItem[]> {
  return mockPostStatusDistribution;
}
