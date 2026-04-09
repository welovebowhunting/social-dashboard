import { mockPosts } from "../mock-data";
import type { Post } from "../types";

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

export async function getPosts(): Promise<Post[]> {
  if (USE_MOCK) return mockPosts;
  // TODO: gọi API thật để lấy posts từ tất cả các kênh.
  return mockPosts;
}

export async function getRecentPosts(limit = 5): Promise<Post[]> {
  const posts = await getPosts();
  return posts.slice(0, limit);
}

export async function createPost(input: Omit<Post, "id" | "metrics">): Promise<Post> {
  // TODO: thay bằng POST request tới backend.
  const newPost: Post = {
    ...input,
    id: `p_${Date.now()}`,
    metrics: { likes: 0, comments: 0, shares: 0, reach: 0 },
  };
  return newPost;
}
