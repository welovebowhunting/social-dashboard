import type { Platform } from "../types";
import { extractOgMeta, parseCount } from "./parse-count";

export interface ScrapedChannel {
  platform: Platform;
  name: string;
  handle: string;
  avatar: string;
  followers: number;
  posts: number;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  warnings: string[];
}

const UA_BROWSER =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36";
// Meta platforms (IG, FB) trả đầy đủ og tags khi UA là facebookexternalhit
const UA_FB_BOT = "facebookexternalhit/1.1";

async function fetchHtml(url: string, ua = UA_BROWSER): Promise<string> {
  const res = await fetch(url, {
    headers: {
      "User-Agent": ua,
      "Accept-Language": "en-US,en;q=0.9",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} khi fetch ${url}`);
  return res.text();
}

// =================== DETECT PLATFORM ===================
export function detectPlatform(url: string): Platform | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    if (host.includes("facebook.com") || host.includes("fb.com"))
      return "facebook";
    if (host.includes("instagram.com")) return "instagram";
    if (host.includes("youtube.com") || host.includes("youtu.be"))
      return "youtube";
    if (host.includes("tiktok.com")) return "tiktok";
    return null;
  } catch {
    return null;
  }
}

// =================== YOUTUBE ===================
async function scrapeYouTube(url: string): Promise<ScrapedChannel> {
  const warnings: string[] = [];
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    throw new Error("URL không hợp lệ");
  }

  // Nếu là video URL, convert về channel qua oEmbed
  const path = u.pathname;
  let channelUrl = url;
  if (!/^\/(@|channel\/|c\/|user\/)/i.test(path)) {
    try {
      const oembed = await fetch(
        `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`
      );
      if (oembed.ok) {
        const j = (await oembed.json()) as { author_url: string };
        channelUrl = j.author_url;
      }
    } catch {
      warnings.push("Không parse được video URL qua oEmbed");
    }
  }

  // Ép YouTube trả HTML tiếng Anh và fetch trang /about để có total views
  // Chuẩn hoá channelUrl bỏ query
  const baseUrl = channelUrl.replace(/\?.*$/, "").replace(/\/$/, "");
  const aboutUrl = `${baseUrl}/about?hl=en&gl=US&persist_hl=1`;
  const html = await fetchHtml(aboutUrl);
  const og = extractOgMeta(html);

  // Parse subscriber count: tìm tất cả "N subscribers" và lấy MAX (đó là channel-level)
  let followers = 0;
  const subsRegex = /"content":"([\d.,]+\s*[KMB]?)\s*subscribers?"/gi;
  for (const m of html.matchAll(subsRegex)) {
    const n = parseCount(m[1]);
    if (n > followers) followers = n;
  }
  // Fallback: accessibility label "476 million subscribers"
  if (followers === 0) {
    const altRegex = /"accessibilityLabel":"([^"]*?subscribers?)"/gi;
    for (const m of html.matchAll(altRegex)) {
      const text = m[1];
      const numMatch = text.match(/([\d.,]+)\s*(thousand|million|billion|[KMB])?/i);
      if (numMatch) {
        const num = parseFloat(numMatch[1].replace(/,/g, ""));
        const unit = (numMatch[2] ?? "").toLowerCase();
        let val = num;
        if (unit.startsWith("thousand") || unit === "k") val *= 1_000;
        else if (unit.startsWith("million") || unit === "m") val *= 1_000_000;
        else if (unit.startsWith("billion") || unit === "b") val *= 1_000_000_000;
        if (val > followers) followers = Math.round(val);
      }
    }
  }

  // Trang /about chứa aboutChannelViewModel với subscriberCountText + viewCountText + videoCountText
  // Ưu tiên parse từ đây (chính xác hơn)
  const aboutBlockMatch = html.match(/"aboutChannelViewModel":\{[^]*?"canonicalChannelUrl"/);
  if (aboutBlockMatch) {
    const block = aboutBlockMatch[0];
    const subsM = block.match(/"subscriberCountText":"([^"]+)"/);
    if (subsM) {
      const v = parseCount(subsM[1].replace(/subscribers?/i, "").trim());
      if (v > followers) followers = v;
    }
  }

  // Tổng views của channel (chỉ có ở /about)
  let totalViews = 0;
  const viewsM = html.match(/"viewCountText":"([\d,.]+)\s*views?"/);
  if (viewsM) totalViews = parseCount(viewsM[1]);

  // Video count
  let videoCount = 0;
  const videoCountM = html.match(/"videoCountText":"([\d,.]+)\s*videos?"/);
  if (videoCountM) videoCount = parseCount(videoCountM[1]);
  if (videoCount === 0) {
    const videoRegex = /"content":"([\d.,]+)\s*videos?"/i;
    const vmatch = html.match(videoRegex);
    if (vmatch) videoCount = parseCount(vmatch[1]);
  }

  // Handle từ URL
  const handleMatch =
    channelUrl.match(/\/@([A-Za-z0-9._-]+)/) ??
    channelUrl.match(/\/channel\/([A-Za-z0-9_-]+)/);
  const handle = handleMatch ? `@${handleMatch[1].replace(/^@/, "")}` : "";

  // Tên kênh: ưu tiên từ og:title / pageTitle / channelMetadataRenderer.title
  let name = og.title || "YouTube Channel";
  const metaTitleMatch = html.match(/"channelMetadataRenderer":\{"title":"([^"]+)"/);
  if (metaTitleMatch) name = metaTitleMatch[1];

  if (followers === 0) warnings.push("Không đọc được số subscribers");

  return {
    platform: "youtube",
    name,
    handle,
    avatar: og.image,
    followers,
    posts: videoCount,
    views: totalViews,
    likes: 0,
    comments: 0,
    shares: 0,
    warnings,
  };
}

// =================== INSTAGRAM ===================
// Dùng endpoint nội bộ web_profile_info để lấy full data (không cần OAuth).
// Trả về follower count chính xác + metadata của 12 post gần nhất (likes, comments, views).
async function scrapeInstagram(url: string): Promise<ScrapedChannel> {
  const warnings: string[] = [];
  const u = new URL(url);
  const segments = u.pathname.split("/").filter(Boolean);
  const username = segments[0] ?? "";
  if (!username) throw new Error("URL Instagram không hợp lệ (thiếu username)");

  // Gọi hidden REST endpoint. Header x-ig-app-id bắt buộc.
  const apiUrl = `https://i.instagram.com/api/v1/users/web_profile_info/?username=${encodeURIComponent(
    username
  )}`;

  let user: Record<string, unknown> | null = null;
  try {
    const res = await fetch(apiUrl, {
      headers: {
        "User-Agent": UA_BROWSER,
        "x-ig-app-id": "936619743392459",
        Accept: "*/*",
        "Accept-Language": "en-US,en;q=0.9",
        // Các header dưới đây bắt buộc — Node/undici mặc định không gửi đủ,
        // và IG sẽ trả "Sec Fetch Policy violation" nếu thiếu
        "sec-fetch-site": "same-origin",
        "sec-fetch-mode": "cors",
        "sec-fetch-dest": "empty",
        Referer: "https://www.instagram.com/",
        Origin: "https://www.instagram.com",
      },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as {
      data?: { user?: Record<string, unknown> };
    };
    user = json?.data?.user ?? null;
  } catch (e) {
    warnings.push(
      `IG endpoint lỗi (${(e as Error).message}) — dùng fallback og:description. Bạn có thể cần nhập tay.`
    );
  }

  let followers = 0;
  let posts = 0;
  let totalViews = 0;
  let totalLikes = 0;
  let totalComments = 0;
  let recentCount = 0;
  let name = username;
  let avatar = "";

  if (user) {
    type Edge = { count?: number };
    type Media = {
      is_video?: boolean;
      video_view_count?: number;
      video_play_count?: number;
      edge_media_preview_like?: Edge;
      edge_liked_by?: Edge;
      edge_media_to_comment?: Edge;
    };
    type Timeline = {
      count?: number;
      edges?: Array<{ node: Media }>;
    };

    followers = Number((user.edge_followed_by as Edge | undefined)?.count ?? 0);
    const timeline = user.edge_owner_to_timeline_media as Timeline | undefined;
    posts = Number(timeline?.count ?? 0);
    name = String(user.full_name ?? username) || username;
    avatar = String(user.profile_pic_url ?? "");

    const edges = timeline?.edges ?? [];
    recentCount = edges.length;
    for (const edge of edges) {
      const node = edge.node;
      const likeCount =
        node.edge_media_preview_like?.count ?? node.edge_liked_by?.count ?? 0;
      totalLikes += Number(likeCount) || 0;
      totalComments += Number(node.edge_media_to_comment?.count ?? 0);
      // video_view_count chỉ có ở video/reel
      const v =
        node.video_view_count ?? node.video_play_count ?? 0;
      totalViews += Number(v) || 0;
    }

    if (recentCount > 0) {
      warnings.push(
        `Likes/Comments/Views là tổng của ${recentCount} post gần nhất (IG không expose tổng toàn profile). Shares không có dữ liệu công khai.`
      );
    }
  } else {
    // Fallback: parse og:description từ trang profile với UA facebookexternalhit
    try {
      const html = await fetchHtml(
        `https://www.instagram.com/${username}/`,
        UA_FB_BOT
      );
      const og = extractOgMeta(html);
      const desc = og.description ?? "";
      const m = desc.match(
        /([\d.,]+\s*[KMB]?)\s*Followers?,\s*([\d.,]+\s*[KMB]?)\s*Following,?\s*([\d.,]+\s*[KMB]?)\s*Posts?/i
      );
      if (m) {
        followers = parseCount(m[1]);
        posts = parseCount(m[3]);
      }
      const nameMatch = og.title.match(/^(.+?)\s*\(@/);
      if (nameMatch) name = nameMatch[1].trim();
      avatar = og.image;
    } catch {
      /* ignore */
    }
  }

  return {
    platform: "instagram",
    name,
    handle: `@${username}`,
    avatar,
    followers,
    posts,
    views: totalViews,
    likes: totalLikes,
    comments: totalComments,
    shares: 0,
    warnings,
  };
}

// =================== TIKTOK ===================
async function scrapeTikTok(url: string): Promise<ScrapedChannel> {
  const warnings: string[] = [];
  const u = new URL(url);
  const segments = u.pathname.split("/").filter(Boolean);
  const usernameSeg = segments.find((s) => s.startsWith("@"));
  if (!usernameSeg) throw new Error("URL TikTok phải dạng tiktok.com/@username");
  const username = usernameSeg.slice(1);
  const profileUrl = `https://www.tiktok.com/@${username}`;

  const html = await fetchHtml(profileUrl);
  const og = extractOgMeta(html);

  // TikTok nhúng JSON trong <script id="__UNIVERSAL_DATA_FOR_REHYDRATION__">
  const sigMatch = html.match(
    /<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>(.*?)<\/script>/s
  );
  let followers = 0;
  let likes = 0;
  let videoCount = 0;
  let totalPlayCount = 0;
  let commentsSum = 0;
  let sharesSum = 0;
  let name = username;
  if (sigMatch) {
    try {
      const json = JSON.parse(sigMatch[1]);
      const userInfo =
        json?.__DEFAULT_SCOPE__?.["webapp.user-detail"]?.userInfo;
      if (userInfo) {
        // statsV2 là string (tránh int32 overflow của stats cũ)
        const s2 = userInfo.statsV2 ?? {};
        const s1 = userInfo.stats ?? {};
        followers = Number(s2.followerCount ?? s1.followerCount ?? 0);
        likes = Number(s2.heartCount ?? s1.heartCount ?? 0);
        videoCount = Number(s2.videoCount ?? s1.videoCount ?? 0);
        if (likes < 0) likes = 0;
        name = userInfo.user?.nickname ?? username;
      }
      // Cộng playCount + commentCount từ danh sách video post gần đây
      const postList =
        json?.__DEFAULT_SCOPE__?.["webapp.user-post"]?.itemList ?? [];
      for (const item of postList) {
        const st = item?.statsV2 ?? item?.stats ?? {};
        totalPlayCount += Number(st.playCount ?? 0);
        commentsSum += Number(st.commentCount ?? 0);
        sharesSum += Number(st.shareCount ?? 0);
      }
    } catch {
      warnings.push("Không parse được JSON của TikTok");
    }
  }

  if (totalPlayCount === 0) {
    warnings.push(
      "TikTok không expose tổng views profile công khai — bạn có thể nhập tay nếu cần"
    );
  }

  if (followers === 0) {
    // Fallback: thử parse từ og:description
    const m = og.description.match(/([\d.,]+\s*[KMB]?)\s*Followers?/i);
    if (m) followers = parseCount(m[1]);
  }

  if (followers === 0) {
    warnings.push("Không đọc được số followers. Thử dán URL trực tiếp từ trình duyệt đã đăng nhập.");
  }

  return {
    platform: "tiktok",
    name,
    handle: `@${username}`,
    avatar: og.image,
    followers,
    posts: videoCount,
    views: totalPlayCount,
    likes,
    comments: commentsSum,
    shares: sharesSum,
    warnings,
  };
}

// =================== FACEBOOK ===================
async function scrapeFacebook(url: string): Promise<ScrapedChannel> {
  const warnings: string[] = [];
  const html = await fetchHtml(url, UA_FB_BOT).catch(() => "");
  const og = extractOgMeta(html);

  // Facebook chặn scrape rất mạnh. og tags may vẫn còn.
  let name = og.title || "Facebook Page";
  // Trả về thông tin tối thiểu, stats = 0, user nhập sau
  const u = new URL(url);
  const segments = u.pathname.split("/").filter(Boolean);
  const handleCandidate = segments[0] ?? "";
  const handle = handleCandidate.startsWith("@")
    ? handleCandidate
    : `@${handleCandidate}`;

  warnings.push(
    "Facebook ẩn số liệu page sau login wall. Bạn sẽ cần tự nhập followers/likes."
  );

  return {
    platform: "facebook",
    name,
    handle,
    avatar: og.image,
    followers: 0,
    posts: 0,
    views: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    warnings,
  };
}

// =================== MAIN ===================
export async function scrapeChannelByUrl(
  rawUrl: string
): Promise<ScrapedChannel> {
  const url = rawUrl.trim();
  const platform = detectPlatform(url);
  if (!platform) {
    throw new Error(
      "Không nhận ra platform. Chỉ hỗ trợ Facebook, Instagram, YouTube, TikTok."
    );
  }
  switch (platform) {
    case "youtube":
      return scrapeYouTube(url);
    case "instagram":
      return scrapeInstagram(url);
    case "tiktok":
      return scrapeTikTok(url);
    case "facebook":
      return scrapeFacebook(url);
    default:
      throw new Error("Platform chưa được hỗ trợ");
  }
}
