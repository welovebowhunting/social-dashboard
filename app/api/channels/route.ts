import { addChannel, readAll, replaceAll } from "@/lib/server/channel-db";
import {
  checkApiKey,
  corsPreflight,
  corsResponse,
} from "@/lib/server/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function OPTIONS() {
  return corsPreflight();
}

export async function GET(req: Request) {
  const auth = checkApiKey(req);
  if (!auth.ok) return corsResponse({ error: auth.error }, 401);
  const list = await readAll();
  return corsResponse({ data: list });
}

export async function POST(req: Request) {
  const auth = checkApiKey(req);
  if (!auth.ok) return corsResponse({ error: auth.error }, 401);
  try {
    const body = await req.json();
    // Mode "replace" dùng cho migrate/import
    if (body?.mode === "replace" && Array.isArray(body.data)) {
      await replaceAll(body.data);
      const list = await readAll();
      return corsResponse({ data: list });
    }
    // Mode mặc định: thêm 1 channel
    const created = await addChannel(body);
    return corsResponse({ data: created }, 201);
  } catch (e) {
    return corsResponse({ error: (e as Error).message }, 400);
  }
}
