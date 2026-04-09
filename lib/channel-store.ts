"use client";

// Client-side store cho channels. Dữ liệu lưu trong localStorage của trình duyệt.
// Mỗi user sẽ có dữ liệu riêng — không cần backend.

import { useCallback, useEffect, useState } from "react";
import type { Platform } from "./types";

// Snapshot các chỉ số tại một thời điểm — dùng để tính % thay đổi 30 ngày
export interface HistorySnapshot {
  ts: number;
  followers: number;
  posts: number;
  views: number;
  likes: number;
  comments: number;
  shares: number;
}

export interface UserChannel {
  id: string;
  platform: Platform;
  name: string;
  handle: string;
  niche: string;
  followers: number;
  posts: number;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  avatar?: string;
  history: HistorySnapshot[];
  createdAt: number;
}

const KEY = "socialhub.channels.v1";

// Khoảng tối thiểu giữa 2 snapshot để tránh nhiễu (6 giờ)
const MIN_SNAPSHOT_GAP_MS = 6 * 60 * 60 * 1000;

function snapshotOf(c: {
  followers: number;
  posts: number;
  views: number;
  likes: number;
  comments: number;
  shares: number;
}): HistorySnapshot {
  return {
    ts: Date.now(),
    followers: Number(c.followers) || 0,
    posts: Number(c.posts) || 0,
    views: Number(c.views) || 0,
    likes: Number(c.likes) || 0,
    comments: Number(c.comments) || 0,
    shares: Number(c.shares) || 0,
  };
}

function read(): UserChannel[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Migrate: đảm bảo record cũ có đủ field
    return (parsed as Partial<UserChannel>[]).map((c) => {
      const followers = Number(c.followers) || 0;
      const posts = Number(c.posts) || 0;
      const views = Number(c.views) || 0;
      const likes = Number(c.likes) || 0;
      const comments = Number(c.comments) || 0;
      const shares = Number(c.shares) || 0;
      const createdAt = Number(c.createdAt) || Date.now();
      const existingHistory = Array.isArray(c.history)
        ? (c.history as HistorySnapshot[]).map((h) => ({
            ts: Number(h.ts) || createdAt,
            followers: Number(h.followers) || 0,
            posts: Number(h.posts) || 0,
            views: Number(h.views) || 0,
            likes: Number(h.likes) || 0,
            comments: Number(h.comments) || 0,
            shares: Number(h.shares) || 0,
          }))
        : [];
      // Nếu chưa có history, seed bằng snapshot hiện tại ở thời điểm createdAt
      const history =
        existingHistory.length > 0
          ? existingHistory
          : [
              {
                ts: createdAt,
                followers,
                posts,
                views,
                likes,
                comments,
                shares,
              },
            ];
      return {
        id: String(c.id ?? ""),
        platform: (c.platform ?? "facebook") as UserChannel["platform"],
        name: c.name ?? "",
        handle: c.handle ?? "",
        niche: c.niche ?? "",
        followers,
        posts,
        views,
        likes,
        comments,
        shares,
        avatar: typeof c.avatar === "string" ? c.avatar : undefined,
        history,
        createdAt,
      };
    });
  } catch {
    return [];
  }
}

function write(list: UserChannel[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
  // Thông báo cho các component khác
  window.dispatchEvent(new CustomEvent("socialhub:channels-changed"));
}

export function useUserChannels() {
  const [channels, setChannels] = useState<UserChannel[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setChannels(read());
    setReady(true);

    const onChange = () => setChannels(read());
    window.addEventListener("socialhub:channels-changed", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("socialhub:channels-changed", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const addChannel = useCallback(
    (c: Omit<UserChannel, "id" | "createdAt" | "history">) => {
      const list = read();
      const now = Date.now();
      const next: UserChannel = {
        ...c,
        id: `ch_${now.toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        createdAt: now,
        history: [snapshotOf(c)],
      };
      write([...list, next]);
      return next;
    },
    []
  );

  const updateChannel = useCallback(
    (
      id: string,
      patch: Partial<Omit<UserChannel, "id" | "createdAt" | "history">>
    ) => {
      const list = read();
      write(
        list.map((c) => {
          if (c.id !== id) return c;
          const merged = { ...c, ...patch };
          // Chỉ push snapshot nếu cái gần nhất đã đủ xa (6h)
          const last = c.history[c.history.length - 1];
          const gap = last ? Date.now() - last.ts : Infinity;
          let history = c.history;
          if (gap >= MIN_SNAPSHOT_GAP_MS) {
            history = [...c.history, snapshotOf(merged)];
          } else {
            // Cập nhật snapshot gần nhất để phản ánh giá trị mới
            history = [
              ...c.history.slice(0, -1),
              { ...snapshotOf(merged), ts: last ? last.ts : Date.now() },
            ];
          }
          return { ...merged, history };
        })
      );
    },
    []
  );

  const removeChannel = useCallback((id: string) => {
    const list = read();
    write(list.filter((c) => c.id !== id));
  }, []);

  const clearAll = useCallback(() => write([]), []);

  return { channels, ready, addChannel, updateChannel, removeChannel, clearAll };
}

// ============ DELTA HELPERS ============

export type MetricKey =
  | "followers"
  | "posts"
  | "views"
  | "likes"
  | "comments"
  | "shares";

/**
 * Tính % thay đổi 30 ngày. Tìm snapshot xa nhất trong vòng 30 ngày qua
 * (hoặc snapshot cũ nhất nếu history < 30 ngày) làm baseline.
 * Trả null nếu không đủ dữ liệu để so sánh.
 */
export function getDelta30d(
  channel: UserChannel,
  metric: MetricKey
): { pct: number; diff: number; baseline: number } | null {
  const history = channel.history ?? [];
  if (history.length < 2) return null;
  const now = Date.now();
  const cutoff = now - 30 * 24 * 60 * 60 * 1000;
  // Tìm snapshot xa nhất nhưng còn trong 30 ngày (tức là snapshot cũ nhất trong cửa sổ)
  const inWindow = history.filter((h) => h.ts >= cutoff);
  const baselineSnap = inWindow.length > 0 ? inWindow[0] : history[0];
  const current = channel[metric];
  const base = baselineSnap[metric];
  if (base === 0 && current === 0) return null;
  if (base === 0) return { pct: 100, diff: current, baseline: 0 };
  const diff = current - base;
  const pct = (diff / base) * 100;
  return { pct, diff, baseline: base };
}
