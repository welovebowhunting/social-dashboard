import { NextResponse } from "next/server";
import { scrapeChannelByUrl } from "@/lib/scrapers";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { url?: string };
    const url = body.url?.trim();
    if (!url) {
      return NextResponse.json({ error: "Thiếu URL" }, { status: 400 });
    }
    const data = await scrapeChannelByUrl(url);
    return NextResponse.json({ data });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 400 }
    );
  }
}
