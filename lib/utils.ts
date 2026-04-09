import type { Platform } from "./types";

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toString();
}

export function formatCurrency(amount: number, currency = "VND"): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso?: string): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export const platformMeta: Record<
  Platform,
  { label: string; symbol: string; bg: string }
> = {
  facebook: { label: "Facebook", symbol: "f", bg: "bg-[#1877f2]" },
  instagram: {
    label: "Instagram",
    symbol: "◎",
    bg: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600",
  },
  twitter: { label: "X", symbol: "𝕏", bg: "bg-black" },
  youtube: { label: "YouTube", symbol: "▶", bg: "bg-[#ff0000]" },
  tiktok: { label: "TikTok", symbol: "♪", bg: "bg-neutral-900" },
  linkedin: { label: "LinkedIn", symbol: "in", bg: "bg-[#0a66c2]" },
};
