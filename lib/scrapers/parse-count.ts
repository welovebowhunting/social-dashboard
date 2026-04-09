// Parse số liệu dạng "15.2K", "1.3M", "12,345" → number
export function parseCount(raw: string | number | null | undefined): number {
  if (raw == null) return 0;
  if (typeof raw === "number") return raw;
  const s = String(raw).trim().replace(/,/g, "").replace(/\s+/g, "");
  const m = s.match(/^([\d.]+)\s*([kmbKMB])?/);
  if (!m) return 0;
  const num = parseFloat(m[1]);
  if (Number.isNaN(num)) return 0;
  const suffix = (m[2] ?? "").toLowerCase();
  if (suffix === "k") return Math.round(num * 1_000);
  if (suffix === "m") return Math.round(num * 1_000_000);
  if (suffix === "b") return Math.round(num * 1_000_000_000);
  return Math.round(num);
}

// Extract og:* meta tag
export function extractOgMeta(html: string) {
  const get = (prop: string) => {
    const re = new RegExp(
      `<meta[^>]*property=["']${prop}["'][^>]*content=["']([^"']*)["']`,
      "i"
    );
    const m = html.match(re);
    if (m) return m[1];
    const re2 = new RegExp(
      `<meta[^>]*content=["']([^"']*)["'][^>]*property=["']${prop}["']`,
      "i"
    );
    const m2 = html.match(re2);
    return m2 ? m2[1] : "";
  };
  return {
    title: decodeHtml(get("og:title")),
    description: decodeHtml(get("og:description")),
    image: get("og:image"),
    url: get("og:url"),
    siteName: decodeHtml(get("og:site_name")),
  };
}

function decodeHtml(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2022;/gi, "•")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}
