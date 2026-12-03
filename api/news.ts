export const config = { runtime: "edge" };

interface NewsItem {
  title: string;
  link: string;
  pubDate: string;
  thumbnail: string;
  source: string;
}

const FEEDS = [
  { url: "https://www.antaranews.com/rss/terkini.xml", name: "Antara News" },
  { url: "https://www.cnnindonesia.com/nasional/rss", name: "CNN Indonesia" },
];

function stripCdata(val: string): string {
  return val
    .replace(/^<!\[CDATA\[/, "")
    .replace(/\]\]>$/, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseRssItems(xml: string, sourceName: string): NewsItem[] {
  const items: NewsItem[] = [];
  for (const raw of (xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? []).slice(0, 6)) {
    const pick = (re: RegExp) => stripCdata(raw.match(re)?.[1] ?? "");
    const title = pick(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const enclosure = raw.match(/<(?:enclosure|media:content)\b[^>]*url=["']([^"']+)["']/i)?.[1];
    const inlineImg = raw.match(/<img\b[^>]*src=["']([^"']+)["']/i)?.[1];
    if (title) {
      items.push({
        title,
        link: pick(/<link\b[^>]*>([\s\S]*?)<\/link>/i),
        pubDate: pick(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i),
        thumbnail: (enclosure ?? inlineImg ?? "").trim(),
        source: sourceName,
      });
    }
  }
  return items;
}

export default async function handler() {
  for (const feed of FEEDS) {
    try {
      const resp = await fetch(feed.url, {
        signal: AbortSignal.timeout(4500),
        headers: { "User-Agent": "REYDEV-TOOLS/3.0" },
      });
      if (!resp.ok) continue;
      const items = parseRssItems(await resp.text(), feed.name).slice(0, 4);
      if (items.length > 0) {
        return Response.json(
          { ok: true, source: feed.name, items },
          { headers: { "Cache-Control": "public, max-age=300" } },
        );
      }
    } catch {
      // try next feed
    }
  }
  return Response.json(
    {
      ok: false,
      error: "Gagal memuat berita terkini. Periksa koneksi internet Anda.",
      items: [],
    },
    { status: 502 },
  );
}
