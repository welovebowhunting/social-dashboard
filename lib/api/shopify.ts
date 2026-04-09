import {
  mockComplaintByStore,
  mockOrderStatusDistribution,
  mockOrdersDaily,
  mockRevenueByStore,
  mockShopifyOrders,
  mockShopifyProducts,
  mockShopifyStores,
  mockTrafficDaily,
} from "../mock-data";
import type {
  DistributionItem,
  MultiSeriesPoint,
  ShopifyOrder,
  ShopifyProduct,
  ShopifyStore,
  TimeSeriesPoint,
} from "../types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

export async function getShopifyStores(): Promise<ShopifyStore[]> {
  if (USE_MOCK) return mockShopifyStores;
  return mockShopifyStores;
}

export async function getRevenueByStore(): Promise<MultiSeriesPoint[]> {
  return mockRevenueByStore;
}

export async function getTrafficDaily(): Promise<TimeSeriesPoint[]> {
  return mockTrafficDaily;
}

export async function getOrdersDaily(): Promise<TimeSeriesPoint[]> {
  return mockOrdersDaily;
}

export async function getOrderStatusDistribution(): Promise<DistributionItem[]> {
  return mockOrderStatusDistribution;
}

export async function getComplaintByStore(): Promise<MultiSeriesPoint[]> {
  return mockComplaintByStore;
}

// Để tích hợp Shopify thật:
// 1. Tạo Custom App trong Shopify Admin → lấy Admin API access token
// 2. Set SHOPIFY_STORE_DOMAIN và SHOPIFY_ADMIN_API_TOKEN trong .env.local
// 3. Bỏ comment phần fetch bên dưới và đặt USE_MOCK=false

export async function getShopifyProducts(): Promise<ShopifyProduct[]> {
  if (USE_MOCK) return mockShopifyProducts;

  // const domain = process.env.SHOPIFY_STORE_DOMAIN;
  // const token = process.env.SHOPIFY_ADMIN_API_TOKEN;
  // const res = await fetch(`https://${domain}/admin/api/2024-07/products.json`, {
  //   headers: { "X-Shopify-Access-Token": token! },
  //   next: { revalidate: 60 },
  // });
  // const data = await res.json();
  // return data.products.map(mapShopifyProduct);

  return mockShopifyProducts;
}

export async function getShopifyOrders(): Promise<ShopifyOrder[]> {
  if (USE_MOCK) return mockShopifyOrders;
  return mockShopifyOrders;
}
