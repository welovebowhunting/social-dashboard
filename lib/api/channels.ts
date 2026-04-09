import { mockChannels } from "../mock-data";
import type { Channel } from "../types";

// Dữ liệu được đọc trực tiếp từ lib/mock-data.ts.
// Bạn chỉ cần mở file đó và sửa số liệu của từng kênh.
export async function getChannels(): Promise<Channel[]> {
  return mockChannels;
}

export async function getChannelById(id: string): Promise<Channel | null> {
  const channels = await getChannels();
  return channels.find((c) => c.id === id) ?? null;
}
