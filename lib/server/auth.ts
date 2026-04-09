// Kiểm tra API key từ request header. Lấy API_KEY từ env var.
// Nếu env var chưa set → coi như chưa bật auth (dev mode).

export function checkApiKey(req: Request): {
  ok: boolean;
  error?: string;
} {
  const expected = process.env.API_KEY;
  if (!expected) {
    // Không set → skip auth (dev mode), nhưng log cảnh báo
    if (process.env.NODE_ENV === "production") {
      return { ok: false, error: "API_KEY not configured on server" };
    }
    return { ok: true };
  }
  const got =
    req.headers.get("x-api-key") ??
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!got) return { ok: false, error: "Missing x-api-key header" };
  if (got !== expected) return { ok: false, error: "Invalid API key" };
  return { ok: true };
}

// CORS headers cho Vercel frontend gọi về local server qua tunnel.
// Cho phép tất cả origin vì tunnel URL sẽ được Vercel gọi.
// Bảo mật thật sự nằm ở API_KEY.
export const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-api-key, Authorization",
  "Access-Control-Max-Age": "86400",
};

export function corsResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...CORS_HEADERS,
    },
  });
}

export function corsPreflight(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
