"use client";

// Client-side store cho channels. Giờ gọi qua API server (chạy trên máy bạn).
// Base URL đọc từ NEXT_PUBLIC_API_URL. Nếu không set → dùng relative path
// (chạy cùng domain — dev mode hoặc self-hosted).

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

// Tìm base URL của API
function apiBase(): string {
  const env = process.env.NEXT_PUBLIC_API_URL;
  if (env && env.trim()) return env.replace(/\/$/, "");
  return ""; // relative path
}

function apiKey(): string | null {
  // Nếu NEXT_PUBLIC_API_KEY set → client sẽ gửi header x-api-key
  return process.env.NEXT_PUBLIC_API_KEY ?? null;
}

async function apiFetch<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((init.headers as Record<string, string>) ?? {}),
  };
  const key = apiKey();
  if (key) headers["x-api-key"] = key;
  const res = await fetch(`${apiBase()}${path}`, { ...init, headers });
  const json = (await res.json().catch(() => ({}))) as {
    data?: T;
    error?: string;
  };
  if (!res.ok) {
    throw new Error(json.error ?? `HTTP ${res.status}`);
  }
  return json.data as T;
}

export function useUserChannels() {
  const [channels, setChannels] = useState<UserChannel[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const list = await apiFetch<UserChannel[]>("/api/channels");
      setChannels(list);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    refresh();
    const onChange = () => refresh();
    window.addEventListener("socialhub:channels-changed", onChange);
    return () => {
      window.removeEventListener("socialhub:channels-changed", onChange);
    };
  }, [refresh]);

  const addChannel = useCallback(
    async (c: Omit<UserChannel, "id" | "createdAt" | "history">) => {
      const created = await apiFetch<UserChannel>("/api/channels", {
        method: "POST",
        body: JSON.stringify(c),
      });
      window.dispatchEvent(new CustomEvent("socialhub:channels-changed"));
      return created;
    },
    []
  );

  const updateChannel = useCallback(
    async (
      id: string,
      patch: Partial<Omit<UserChannel, "id" | "createdAt" | "history">>
    ) => {
      await apiFetch<UserChannel>(`/api/channels/${id}`, {
        method: "PUT",
        body: JSON.stringify(patch),
      });
      window.dispatchEvent(new CustomEvent("socialhub:channels-changed"));
    },
    []
  );

  const removeChannel = useCallback(async (id: string) => {
    await apiFetch<{ id: string }>(`/api/channels/${id}`, {
      method: "DELETE",
    });
    window.dispatchEvent(new CustomEvent("socialhub:channels-changed"));
  }, []);

  const clearAll = useCallback(async () => {
    // Replace với mảng rỗng
    await apiFetch<UserChannel[]>("/api/channels", {
      method: "POST",
      body: JSON.stringify({ mode: "replace", data: [] }),
    });
    window.dispatchEvent(new CustomEvent("socialhub:channels-changed"));
  }, []);

  return {
    channels,
    ready,
    error,
    addChannel,
    updateChannel,
    removeChannel,
    clearAll,
  };
}

// ============ DELTA HELPERS (không đổi) ============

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
