import type { Channel, Post, PostStatus } from "@/lib/types";
import { formatNumber, platformMeta } from "@/lib/utils";

const statusStyles: Record<PostStatus, string> = {
  published: "bg-emerald-100 text-emerald-800",
  scheduled: "bg-amber-100 text-amber-800",
  draft: "bg-slate-200 text-slate-700",
  failed: "bg-red-100 text-red-700",
};

const statusLabel: Record<PostStatus, string> = {
  published: "Đã đăng",
  scheduled: "Lên lịch",
  draft: "Bản nháp",
  failed: "Thất bại",
};

interface PostsTableProps {
  posts: Post[];
  channels: Channel[];
}

export function PostsTable({ posts, channels }: PostsTableProps) {
  const channelMap = new Map(channels.map((c) => [c.id, c]));

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-left text-xs font-semibold text-slate-500 uppercase">
            <th className="py-3 px-2">Tiêu đề</th>
            <th className="py-3 px-2">Kênh</th>
            <th className="py-3 px-2">Trạng thái</th>
            <th className="py-3 px-2 text-right">Tương tác</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => {
            const totalEngagement =
              post.metrics.likes + post.metrics.comments + post.metrics.shares;
            const channel = channelMap.get(post.channelId);
            const meta = platformMeta[post.platform];
            return (
              <tr
                key={post.id}
                className="border-t border-slate-100 text-sm hover:bg-slate-50/50"
              >
                <td className="py-3.5 px-2 font-medium text-slate-900 max-w-xs truncate">
                  {post.title}
                </td>
                <td className="py-3.5 px-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-6 h-6 rounded-md flex items-center justify-center text-white text-[11px] font-bold shrink-0 ${meta.bg}`}
                    >
                      {meta.symbol}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm text-slate-800 truncate">
                        {channel?.name ?? meta.label}
                      </div>
                      {channel && (
                        <div className="text-[11px] text-slate-400 truncate">
                          {channel.handle}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-2">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      statusStyles[post.status]
                    }`}
                  >
                    {statusLabel[post.status]}
                  </span>
                </td>
                <td className="py-3.5 px-2 text-right text-slate-700">
                  {totalEngagement > 0 ? formatNumber(totalEngagement) : "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
