import { removeChannel, updateChannel } from "@/lib/server/channel-db";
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

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const auth = checkApiKey(req);
  if (!auth.ok) return corsResponse({ error: auth.error }, 401);
  try {
    const patch = await req.json();
    const updated = await updateChannel(params.id, patch);
    if (!updated) return corsResponse({ error: "Not found" }, 404);
    return corsResponse({ data: updated });
  } catch (e) {
    return corsResponse({ error: (e as Error).message }, 400);
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const auth = checkApiKey(req);
  if (!auth.ok) return corsResponse({ error: auth.error }, 401);
  const ok = await removeChannel(params.id);
  if (!ok) return corsResponse({ error: "Not found" }, 404);
  return corsResponse({ data: { id: params.id } });
}
