import { NextResponse } from "next/server";

// Proxy ảnh để tránh hotlinking / CORS issues từ IG CDN.
// Client gọi /api/proxy-image?u={encoded_url}, server fetch và stream về.
// Chấp nhận: bất kỳ URL https:// nào (chỉ dùng cho avatar).

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const target = searchParams.get("u");
  if (!target) return new NextResponse("Missing u", { status: 400 });
  let parsed: URL;
  try {
    parsed = new URL(target);
  } catch {
    return new NextResponse("Invalid URL", { status: 400 });
  }
  if (parsed.protocol !== "https:")
    return new NextResponse("Only https allowed", { status: 400 });

  try {
    const res = await fetch(parsed.toString(), {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36",
        Accept: "image/webp,image/apng,image/*,*/*;q=0.8",
        Referer: "https://www.instagram.com/",
      },
      cache: "force-cache",
    });
    if (!res.ok || !res.body) {
      return new NextResponse(`Upstream ${res.status}`, { status: 502 });
    }
    const contentType = res.headers.get("content-type") ?? "image/jpeg";
    return new NextResponse(res.body, {
      status: 200,
      headers: {
        "content-type": contentType,
        "cache-control": "public, max-age=86400, s-maxage=86400",
      },
    });
  } catch (e) {
    return new NextResponse(`Proxy error: ${(e as Error).message}`, {
      status: 502,
    });
  }
}
