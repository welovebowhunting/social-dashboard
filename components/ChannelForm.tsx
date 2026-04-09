"use client";

import { useEffect, useState } from "react";
import type { Platform } from "@/lib/types";
import type { UserChannel } from "@/lib/channel-store";

interface ChannelFormProps {
  open: boolean;
  initial?: UserChannel | null;
  onClose: () => void;
  onSubmit: (data: Omit<UserChannel, "id" | "createdAt" | "history">) => void;
}

const platformOptions: { value: Platform; label: string }[] = [
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
];

export function ChannelForm({
  open,
  initial,
  onClose,
  onSubmit,
}: ChannelFormProps) {
  const [platform, setPlatform] = useState<Platform>("facebook");
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [niche, setNiche] = useState("");
  const [followers, setFollowers] = useState("");
  const [posts, setPosts] = useState("");
  const [views, setViews] = useState("");
  const [likes, setLikes] = useState("");
  const [comments, setComments] = useState("");
  const [shares, setShares] = useState("");
  const [avatar, setAvatar] = useState<string>("");

  // URL import state
  const [importUrl, setImportUrl] = useState("");
  const [importing, setImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importWarnings, setImportWarnings] = useState<string[]>([]);
  const [importSuccess, setImportSuccess] = useState(false);

  const handleImport = async () => {
    if (!importUrl.trim()) return;
    setImporting(true);
    setImportError(null);
    setImportWarnings([]);
    setImportSuccess(false);
    try {
      const res = await fetch("/api/import-channel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: importUrl.trim() }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Import thất bại");
      const d = json.data;
      setPlatform(d.platform);
      setName(d.name ?? "");
      setHandle(d.handle ?? "");
      setFollowers(String(d.followers ?? 0));
      setPosts(String(d.posts ?? 0));
      setViews(String(d.views ?? 0));
      setLikes(String(d.likes ?? 0));
      setComments(String(d.comments ?? 0));
      setShares(String(d.shares ?? 0));
      setAvatar(d.avatar ?? "");
      setImportWarnings(d.warnings ?? []);
      setImportSuccess(true);
    } catch (e) {
      setImportError((e as Error).message);
    } finally {
      setImporting(false);
    }
  };

  useEffect(() => {
    if (initial) {
      setPlatform(initial.platform);
      setName(initial.name);
      setHandle(initial.handle);
      setNiche(initial.niche);
      setFollowers(String(initial.followers));
      setPosts(String(initial.posts));
      setViews(String(initial.views));
      setLikes(String(initial.likes));
      setComments(String(initial.comments ?? 0));
      setShares(String(initial.shares ?? 0));
      setAvatar(initial.avatar ?? "");
    } else if (open) {
      setPlatform("facebook");
      setName("");
      setHandle("");
      setNiche("");
      setFollowers("");
      setPosts("");
      setViews("");
      setLikes("");
      setComments("");
      setShares("");
      setAvatar("");
      setImportUrl("");
      setImportError(null);
      setImportWarnings([]);
      setImportSuccess(false);
    }
  }, [initial, open]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !niche.trim()) return;
    onSubmit({
      platform,
      name: name.trim(),
      handle: handle.trim() || `@${name.trim().toLowerCase().replace(/\s+/g, "")}`,
      niche: niche.trim(),
      followers: Number(followers) || 0,
      posts: Number(posts) || 0,
      views: Number(views) || 0,
      likes: Number(likes) || 0,
      comments: Number(comments) || 0,
      shares: Number(shares) || 0,
      avatar: avatar || undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-auto">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white">
          <h3 className="text-lg font-bold text-slate-900">
            {initial ? "Sửa kênh" : "Thêm kênh mới"}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 text-xl"
            aria-label="Đóng"
          >
            ×
          </button>
        </div>

        <form onSubmit={submit} className="p-6 space-y-4">
          {/* URL Import */}
          {!initial && (
            <div className="bg-indigo-50/60 border border-indigo-100 rounded-xl p-4 -mt-2">
              <div className="text-xs font-semibold text-indigo-900 mb-2">
                ⚡ Import nhanh từ URL
              </div>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={importUrl}
                  onChange={(e) => setImportUrl(e.target.value)}
                  placeholder="Dán URL kênh (youtube.com/@…, tiktok.com/@…, instagram.com/…, facebook.com/…)"
                  className="input flex-1"
                  disabled={importing}
                />
                <button
                  type="button"
                  onClick={handleImport}
                  disabled={importing || !importUrl.trim()}
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {importing ? "Đang lấy..." : "Import"}
                </button>
              </div>
              {importError && (
                <div className="mt-2 text-xs text-red-600">
                  ✕ {importError}
                </div>
              )}
              {importSuccess && importWarnings.length === 0 && (
                <div className="mt-2 text-xs text-emerald-700">
                  ✓ Đã lấy dữ liệu — bạn có thể điều chỉnh bên dưới nếu cần
                </div>
              )}
              {importWarnings.length > 0 && (
                <div className="mt-2 text-xs text-amber-700 space-y-0.5">
                  {importWarnings.map((w, i) => (
                    <div key={i}>⚠ {w}</div>
                  ))}
                </div>
              )}
            </div>
          )}

          <Field label="Nền tảng">
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value as Platform)}
              className="input"
            >
              {platformOptions.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Tên kênh *">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Brand Main Page"
              className="input"
              required
            />
          </Field>

          <Field label="Username / Handle">
            <input
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@yourbrand"
              className="input"
            />
          </Field>

          <Field label="Niche / Chủ đề *">
            <input
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="VD: Thời trang, Lifestyle, Review..."
              className="input"
              required
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Followers">
              <input
                type="number"
                min={0}
                value={followers}
                onChange={(e) => setFollowers(e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Bài đăng">
              <input
                type="number"
                min={0}
                value={posts}
                onChange={(e) => setPosts(e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Views">
              <input
                type="number"
                min={0}
                value={views}
                onChange={(e) => setViews(e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Likes">
              <input
                type="number"
                min={0}
                value={likes}
                onChange={(e) => setLikes(e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Comments">
              <input
                type="number"
                min={0}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Shares">
              <input
                type="number"
                min={0}
                value={shares}
                onChange={(e) => setShares(e.target.value)}
                className="input"
              />
            </Field>
          </div>

          <div className="flex gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50"
            >
              Huỷ
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700"
            >
              {initial ? "Lưu thay đổi" : "Thêm kênh"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-600 mb-1.5 block">
        {label}
      </span>
      {children}
    </label>
  );
}
