"use client";

import { useMemo, useState } from "react";
import type { Platform } from "@/lib/types";
import { formatNumber, platformMeta } from "@/lib/utils";
import {
  useUserChannels,
  type UserChannel,
  getDelta30d,
  type MetricKey,
} from "@/lib/channel-store";
import { ChannelForm } from "./ChannelForm";

// Các platform không expose shares công khai — hiển thị "—" thay vì 0
const PLATFORMS_NO_SHARES: Platform[] = ["instagram", "youtube", "facebook"];

function DeltaBadge({
  channel,
  metric,
}: {
  channel: UserChannel;
  metric: MetricKey;
}) {
  const delta = getDelta30d(channel, metric);
  if (!delta) {
    return (
      <span className="text-[10px] text-slate-400" title="Chưa đủ dữ liệu lịch sử">
        —
      </span>
    );
  }
  const pct = delta.pct;
  if (Math.abs(pct) < 0.05) {
    return (
      <span className="text-[10px] text-slate-400" title="Không đổi">
        0%
      </span>
    );
  }
  const up = pct > 0;
  return (
    <span
      className={`text-[10px] font-semibold ${
        up ? "text-emerald-600" : "text-red-600"
      }`}
      title={`So với ${new Date(
        Date.now() - 30 * 24 * 60 * 60 * 1000
      ).toLocaleDateString("vi-VN")} (30 ngày)`}
    >
      {up ? "▲" : "▼"} {Math.abs(pct).toFixed(1)}%
    </span>
  );
}

function StatValue({ channel, metric }: { channel: UserChannel; metric: MetricKey }) {
  // Với shares trên IG/YT/FB: hiển thị "—"
  if (metric === "shares" && PLATFORMS_NO_SHARES.includes(channel.platform)) {
    return <span className="text-sm font-semibold text-slate-400">—</span>;
  }
  return (
    <span className="text-sm font-semibold text-slate-900">
      {formatNumber(channel[metric])}
    </span>
  );
}

const platformOrder: Platform[] = [
  "facebook",
  "instagram",
  "youtube",
  "tiktok",
];

// SVG icons cho mỗi platform
function PlatformIcon({ platform }: { platform: Platform }) {
  const common = "w-8 h-8";
  switch (platform) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005.8 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1.84-.1z" />
        </svg>
      );
    default:
      return null;
  }
}

const platformColor: Record<Platform, string> = {
  facebook: "#1877f2",
  instagram: "#dc2743",
  youtube: "#ff0000",
  tiktok: "#0f172a",
  twitter: "#1d9bf0",
  linkedin: "#0a66c2",
};

function ChannelAvatar({ channel }: { channel: UserChannel }) {
  const meta = platformMeta[channel.platform];
  const [failed, setFailed] = useState(false);
  const proxied = channel.avatar
    ? `/api/proxy-image?u=${encodeURIComponent(channel.avatar)}`
    : "";

  if (proxied && !failed) {
    return (
      <div className="relative w-12 h-12 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={proxied}
          alt={channel.name}
          className="w-12 h-12 rounded-xl object-cover border border-slate-200"
          onError={() => setFailed(true)}
        />
        {/* Badge platform ở góc dưới phải */}
        <div
          className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold border-2 border-white ${meta.bg}`}
        >
          {meta.symbol}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0 ${meta.bg}`}
    >
      {meta.symbol}
    </div>
  );
}

// Reconstruct URL từ platform + handle để refresh
function buildProfileUrl(c: UserChannel): string | null {
  const h = c.handle.replace(/^@/, "");
  if (!h) return null;
  switch (c.platform) {
    case "instagram":
      return `https://www.instagram.com/${h}`;
    case "youtube":
      return `https://www.youtube.com/@${h}`;
    case "tiktok":
      return `https://www.tiktok.com/@${h}`;
    case "facebook":
      return `https://www.facebook.com/${h}`;
    default:
      return null;
  }
}

function ChannelDetailCard({
  channel,
  onEdit,
  onDelete,
  onRefresh,
}: {
  channel: UserChannel;
  onEdit: () => void;
  onDelete: () => void;
  onRefresh: (c: UserChannel) => Promise<void>;
}) {
  const [refreshing, setRefreshing] = useState(false);
  const handleRefresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    try {
      await onRefresh(channel);
    } finally {
      setRefreshing(false);
    }
  };
  return (
    <div className="card p-5 hover:border-slate-300 hover:-translate-y-0.5 transition-all relative group">
      <div className="flex items-start gap-3 mb-4">
        <ChannelAvatar channel={channel} />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-slate-900 truncate">
            {channel.name}
          </div>
          <div className="text-xs text-slate-500 truncate">
            {channel.handle}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="w-7 h-7 rounded-lg hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 text-sm disabled:opacity-50"
            title="Làm mới chỉ số"
          >
            {refreshing ? "⟳" : "↻"}
          </button>
          <button
            onClick={onEdit}
            className="w-7 h-7 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
            title="Sửa"
          >
            ✎
          </button>
          <button
            onClick={onDelete}
            className="w-7 h-7 rounded-lg hover:bg-red-50 text-slate-500 hover:text-red-600 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
            title="Xoá"
          >
            🗑
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
        <StatCell channel={channel} metric="followers" label="Followers" />
        <StatCell channel={channel} metric="views" label="Views" />
        <StatCell channel={channel} metric="likes" label="Likes" />
        <StatCell channel={channel} metric="comments" label="Comments" />
        <StatCell channel={channel} metric="shares" label="Shares" />
        <StatCell channel={channel} metric="posts" label="Bài đăng" />
      </div>
    </div>
  );
}

function StatCell({
  channel,
  metric,
  label,
}: {
  channel: UserChannel;
  metric: MetricKey;
  label: string;
}) {
  const showDelta =
    !(metric === "shares" && PLATFORMS_NO_SHARES.includes(channel.platform));
  return (
    <div>
      <div className="text-[11px] text-slate-500">{label}</div>
      <div className="flex items-baseline gap-1.5">
        <StatValue channel={channel} metric={metric} />
        {showDelta && <DeltaBadge channel={channel} metric={metric} />}
      </div>
    </div>
  );
}

export function ChannelsExplorer() {
  const { channels, ready, addChannel, updateChannel, removeChannel } =
    useUserChannels();
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(
    null
  );
  const [selectedNiche, setSelectedNiche] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<UserChannel | null>(null);

  // Gom theo platform
  const platformGroups = useMemo(() => {
    return platformOrder
      .map((p) => {
        const items = channels.filter((c) => c.platform === p);
        const nicheMap = new Map<string, UserChannel[]>();
        items.forEach((c) => {
          const list = nicheMap.get(c.niche) ?? [];
          list.push(c);
          nicheMap.set(c.niche, list);
        });
        const niches = Array.from(nicheMap.entries()).map(([niche, arr]) => ({
          niche,
          items: arr,
          followers: arr.reduce((s, c) => s + c.followers, 0),
          views: arr.reduce((s, c) => s + c.views, 0),
          likes: arr.reduce((s, c) => s + c.likes, 0),
          comments: arr.reduce((s, c) => s + c.comments, 0),
          shares: arr.reduce((s, c) => s + c.shares, 0),
          postCount: arr.reduce((s, c) => s + c.posts, 0),
        }));

        return {
          platform: p,
          items,
          niches,
          followers: items.reduce((s, c) => s + c.followers, 0),
          views: items.reduce((s, c) => s + c.views, 0),
          likes: items.reduce((s, c) => s + c.likes, 0),
          comments: items.reduce((s, c) => s + c.comments, 0),
          shares: items.reduce((s, c) => s + c.shares, 0),
          postCount: items.reduce((s, c) => s + c.posts, 0),
        };
      });
  }, [channels]);

  const activePlatform = selectedPlatform
    ? platformGroups.find((g) => g.platform === selectedPlatform) ?? null
    : null;

  const activeNiche =
    activePlatform && selectedNiche
      ? activePlatform.niches.find((n) => n.niche === selectedNiche) ?? null
      : null;

  const totals = activeNiche
    ? {
        followers: activeNiche.followers,
        views: activeNiche.views,
        likes: activeNiche.likes,
        comments: activeNiche.comments,
        shares: activeNiche.shares,
        posts: activeNiche.postCount,
      }
    : activePlatform
      ? {
          followers: activePlatform.followers,
          views: activePlatform.views,
          likes: activePlatform.likes,
          comments: activePlatform.comments,
          shares: activePlatform.shares,
          posts: activePlatform.postCount,
        }
      : {
          followers: channels.reduce((s, c) => s + c.followers, 0),
          views: channels.reduce((s, c) => s + c.views, 0),
          likes: channels.reduce((s, c) => s + c.likes, 0),
          comments: channels.reduce((s, c) => s + c.comments, 0),
          shares: channels.reduce((s, c) => s + c.shares, 0),
          posts: channels.reduce((s, c) => s + c.posts, 0),
        };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (c: UserChannel) => {
    setEditing(c);
    setFormOpen(true);
  };

  const handleSubmit = (
    data: Omit<UserChannel, "id" | "createdAt" | "history">
  ) => {
    if (editing) {
      updateChannel(editing.id, data);
    } else {
      addChannel(data);
    }
  };

  const handleDelete = (c: UserChannel) => {
    if (confirm(`Xoá kênh "${c.name}"? Hành động này không thể hoàn tác.`)) {
      removeChannel(c.id);
    }
  };

  const handleRefresh = async (c: UserChannel) => {
    const url = buildProfileUrl(c);
    if (!url) {
      alert(
        `Không thể tái tạo URL từ platform "${c.platform}" + handle "${c.handle}". Hãy sửa tay.`
      );
      return;
    }
    try {
      const res = await fetch("/api/import-channel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Refresh thất bại");
      const d = json.data;
      updateChannel(c.id, {
        followers: Number(d.followers) || 0,
        posts: Number(d.posts) || 0,
        views: Number(d.views) || 0,
        likes: Number(d.likes) || 0,
        comments: Number(d.comments) || 0,
        shares: Number(d.shares) || 0,
        avatar: d.avatar || c.avatar,
        name: d.name || c.name,
      });
    } catch (e) {
      alert(`Lỗi refresh: ${(e as Error).message}`);
    }
  };

  // ===== Điều hướng Back / Prev / Next =====
  // Chỉ platform có items mới nằm trong chuỗi duyệt
  const navigablePlatforms = platformGroups.filter((g) => g.items.length > 0);

  const goBack = () => {
    if (selectedNiche) setSelectedNiche(null);
    else if (selectedPlatform) setSelectedPlatform(null);
  };

  const goSibling = (dir: -1 | 1) => {
    // Level 2: chuyển niche trong cùng platform
    if (activePlatform && selectedNiche) {
      const niches = activePlatform.niches;
      const idx = niches.findIndex((n) => n.niche === selectedNiche);
      if (idx === -1) return;
      const nextIdx = (idx + dir + niches.length) % niches.length;
      setSelectedNiche(niches[nextIdx].niche);
      return;
    }
    // Level 1: chuyển platform (chỉ trong số platform có data)
    if (selectedPlatform) {
      const idx = navigablePlatforms.findIndex(
        (g) => g.platform === selectedPlatform
      );
      if (idx === -1) return;
      const nextIdx =
        (idx + dir + navigablePlatforms.length) % navigablePlatforms.length;
      setSelectedPlatform(navigablePlatforms[nextIdx].platform);
      setSelectedNiche(null);
    }
  };

  const canNavigate =
    (activePlatform && selectedNiche
      ? activePlatform.niches.length
      : selectedPlatform
        ? navigablePlatforms.length
        : 0) > 1;

  const siblingLabel = (() => {
    if (activePlatform && selectedNiche) {
      const niches = activePlatform.niches;
      const idx = niches.findIndex((n) => n.niche === selectedNiche);
      return `Niche ${idx + 1}/${niches.length}`;
    }
    if (selectedPlatform) {
      const idx = navigablePlatforms.findIndex(
        (g) => g.platform === selectedPlatform
      );
      return `Nền tảng ${idx + 1}/${navigablePlatforms.length}`;
    }
    return "";
  })();

  if (!ready) {
    return <div className="text-sm text-slate-500">Đang tải...</div>;
  }

  return (
    <div>
      {/* Nav bar: Back / Breadcrumb / Prev-Next / Add */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-2 text-sm">
          {/* Nút Back */}
          {(selectedPlatform || selectedNiche) && (
            <button
              onClick={goBack}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 font-medium transition-colors"
              title="Quay lại một cấp"
            >
              <span className="text-base leading-none">←</span>
              <span>Quay lại</span>
            </button>
          )}

          {/* Breadcrumb */}
          {selectedPlatform || selectedNiche ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedPlatform(null);
                  setSelectedNiche(null);
                }}
                className="text-slate-500 hover:text-slate-900 transition-colors"
              >
                Tất cả nền tảng
              </button>
              {selectedPlatform && (
                <>
                  <span className="text-slate-300">/</span>
                  <button
                    onClick={() => setSelectedNiche(null)}
                    className="text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    {platformMeta[selectedPlatform].label}
                  </button>
                </>
              )}
              {selectedNiche && (
                <>
                  <span className="text-slate-300">/</span>
                  <span className="font-semibold text-slate-900">
                    {selectedNiche}
                  </span>
                </>
              )}
            </div>
          ) : (
            <span className="text-slate-500">
              {channels.length > 0
                ? `${channels.length} kênh đang theo dõi`
                : "Chưa có kênh nào"}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Prev / Next sibling */}
          {canNavigate && (
            <div className="flex items-center gap-1 mr-1">
              <button
                onClick={() => goSibling(-1)}
                className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 flex items-center justify-center font-medium"
                title="Trước"
              >
                ←
              </button>
              <span className="text-[11px] text-slate-500 px-1 min-w-[70px] text-center">
                {siblingLabel}
              </span>
              <button
                onClick={() => goSibling(1)}
                className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 flex items-center justify-center font-medium"
                title="Tiếp"
              >
                →
              </button>
            </div>
          )}

          <button
            onClick={openAdd}
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
          >
            + Thêm kênh
          </button>
        </div>
      </div>

      {/* Thanh thông số tổng */}
      <div className="card p-5 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <TotalStat
            label="Tổng followers"
            value={formatNumber(totals.followers)}
            icon="👥"
            color="#4f46e5"
          />
          <TotalStat
            label="Tổng views"
            value={formatNumber(totals.views)}
            icon="👁"
            color="#8b5cf6"
          />
          <TotalStat
            label="Tổng likes"
            value={formatNumber(totals.likes)}
            icon="♥"
            color="#ef4444"
          />
          <TotalStat
            label="Tổng comments"
            value={formatNumber(totals.comments)}
            icon="💬"
            color="#0ea5e9"
          />
          <TotalStat
            label="Tổng shares"
            value={formatNumber(totals.shares)}
            icon="↗"
            color="#f59e0b"
          />
          <TotalStat
            label="Tổng bài đăng"
            value={formatNumber(totals.posts)}
            icon="📝"
            color="#10b981"
          />
        </div>
      </div>

      {/* Empty state */}
      {channels.length === 0 && (
        <div className="card p-12 text-center">
          <div className="text-4xl mb-3">📊</div>
          <div className="text-lg font-semibold text-slate-900 mb-1">
            Chưa có kênh nào
          </div>
          <div className="text-sm text-slate-500 mb-5">
            Bắt đầu theo dõi bằng cách thêm kênh social media đầu tiên của bạn
          </div>
          <button
            onClick={openAdd}
            className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
          >
            + Thêm kênh đầu tiên
          </button>
        </div>
      )}

      {/* Level 0 — danh sách 4 platform (luôn hiển thị cả 4 kể cả khi chưa có kênh) */}
      {channels.length > 0 && !selectedPlatform && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {platformGroups.map((g) => {
            const color = platformColor[g.platform];
            const hasData = g.items.length > 0;
            return (
              <button
                key={g.platform}
                onClick={() => hasData && setSelectedPlatform(g.platform)}
                disabled={!hasData}
                className={`card p-6 text-left transition-all group ${
                  hasData
                    ? "hover:-translate-y-1 hover:shadow-lg cursor-pointer"
                    : "opacity-50 cursor-not-allowed"
                }`}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform"
                  style={{ background: color }}
                >
                  <PlatformIcon platform={g.platform} />
                </div>
                <div className="text-lg font-bold text-slate-900 mb-1">
                  {platformMeta[g.platform].label}
                </div>
                <div className="text-xs text-slate-500 mb-4">
                  {g.items.length} kênh · {g.niches.length} niche
                </div>
                <div className="space-y-1.5 pt-3 border-t border-slate-100">
                  <MiniRow
                    label="Followers"
                    value={formatNumber(g.followers)}
                  />
                  <MiniRow label="Views" value={formatNumber(g.views)} />
                  <MiniRow
                    label="Bài đăng"
                    value={formatNumber(g.postCount)}
                  />
                </div>
                {hasData && (
                  <div className="mt-4 text-xs font-medium text-indigo-600 group-hover:text-indigo-700">
                    Xem chi tiết →
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Level 1 — danh sách niche của platform */}
      {activePlatform && !selectedNiche && (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
              style={{ background: platformColor[activePlatform.platform] }}
            >
              <PlatformIcon platform={activePlatform.platform} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {platformMeta[activePlatform.platform].label}
              </h2>
              <div className="text-xs text-slate-500">
                Chọn niche để xem các kênh bên trong
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activePlatform.niches.map((n) => (
              <button
                key={n.niche}
                onClick={() => setSelectedNiche(n.niche)}
                className="card p-5 text-left hover:-translate-y-1 hover:shadow-lg transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="text-base font-semibold text-slate-900">
                    {n.niche}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 px-2 py-0.5 bg-slate-100 rounded-full">
                    {n.items.length} kênh
                  </span>
                </div>
                <div className="space-y-1.5 pt-3 border-t border-slate-100">
                  <MiniRow
                    label="Followers"
                    value={formatNumber(n.followers)}
                  />
                  <MiniRow label="Views" value={formatNumber(n.views)} />
                  <MiniRow label="Likes" value={formatNumber(n.likes)} />
                  <MiniRow
                    label="Comments"
                    value={formatNumber(n.comments)}
                  />
                  <MiniRow label="Shares" value={formatNumber(n.shares)} />
                  <MiniRow
                    label="Bài đăng"
                    value={formatNumber(n.postCount)}
                  />
                </div>
                <div className="mt-4 text-xs font-medium text-indigo-600 group-hover:text-indigo-700">
                  Xem kênh →
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Level 2 — danh sách channel của niche */}
      {activePlatform && activeNiche && (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
              style={{ background: platformColor[activePlatform.platform] }}
            >
              <PlatformIcon platform={activePlatform.platform} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {activeNiche.niche}
              </h2>
              <div className="text-xs text-slate-500">
                {platformMeta[activePlatform.platform].label} ·{" "}
                {activeNiche.items.length} kênh
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activeNiche.items.map((c) => (
              <ChannelDetailCard
                key={c.id}
                channel={c}
                onEdit={() => openEdit(c)}
                onDelete={() => handleDelete(c)}
                onRefresh={handleRefresh}
              />
            ))}
          </div>
        </div>
      )}

      <ChannelForm
        open={formOpen}
        initial={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

function TotalStat({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: string;
  icon: string;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-lg shrink-0"
        style={{ background: `${color}18`, color }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-[11px] text-slate-500">{label}</div>
        <div className="text-xl font-bold text-slate-900 truncate">{value}</div>
      </div>
    </div>
  );
}

function MiniRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-800">{value}</span>
    </div>
  );
}
