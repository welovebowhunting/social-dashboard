import { promises as fs } from "fs";
import path from "path";
import type { Platform } from "../types";

// Server-side storage: đọc/ghi data/channels.json
// Cấu trúc UserChannel phải khớp với client (lib/channel-store.ts) nhưng
// không import trực tiếp để tránh bundle "use client" vào server.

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

const DATA_FILE = path.join(process.cwd(), "data", "channels.json");

async function ensureFile() {
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, "[]", "utf-8");
  }
}

export async function readAll(): Promise<UserChannel[]> {
  await ensureFile();
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as UserChannel[];
  } catch {
    return [];
  }
}

export async function writeAll(list: UserChannel[]): Promise<void> {
  await ensureFile();
  await fs.writeFile(DATA_FILE, JSON.stringify(list, null, 2), "utf-8");
}

export async function addChannel(
  data: Omit<UserChannel, "id" | "createdAt" | "history">
): Promise<UserChannel> {
  const list = await readAll();
  const now = Date.now();
  const next: UserChannel = {
    ...data,
    id: `ch_${now.toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: now,
    history: [
      {
        ts: now,
        followers: Number(data.followers) || 0,
        posts: Number(data.posts) || 0,
        views: Number(data.views) || 0,
        likes: Number(data.likes) || 0,
        comments: Number(data.comments) || 0,
        shares: Number(data.shares) || 0,
      },
    ],
  };
  await writeAll([...list, next]);
  return next;
}

const MIN_SNAPSHOT_GAP_MS = 6 * 60 * 60 * 1000;

export async function updateChannel(
  id: string,
  patch: Partial<Omit<UserChannel, "id" | "createdAt" | "history">>
): Promise<UserChannel | null> {
  const list = await readAll();
  let result: UserChannel | null = null;
  const next = list.map((c) => {
    if (c.id !== id) return c;
    const merged = { ...c, ...patch };
    const last = c.history[c.history.length - 1];
    const gap = last ? Date.now() - last.ts : Infinity;
    const snap: HistorySnapshot = {
      ts: Date.now(),
      followers: Number(merged.followers) || 0,
      posts: Number(merged.posts) || 0,
      views: Number(merged.views) || 0,
      likes: Number(merged.likes) || 0,
      comments: Number(merged.comments) || 0,
      shares: Number(merged.shares) || 0,
    };
    let history = c.history;
    if (gap >= MIN_SNAPSHOT_GAP_MS) {
      history = [...c.history, snap];
    } else {
      history = [
        ...c.history.slice(0, -1),
        { ...snap, ts: last ? last.ts : Date.now() },
      ];
    }
    result = { ...merged, history };
    return result;
  });
  if (result) await writeAll(next);
  return result;
}

export async function removeChannel(id: string): Promise<boolean> {
  const list = await readAll();
  const next = list.filter((c) => c.id !== id);
  if (next.length === list.length) return false;
  await writeAll(next);
  return true;
}

export async function replaceAll(list: UserChannel[]): Promise<void> {
  // Dùng cho import/migrate từ localStorage
  await writeAll(list);
}
