import { franc } from "franc-min";
import { allTopics, headlineKey, type NewsArticle, type NewsGroup, type NewsResponse, type NewsSource } from "./news-config";

const MAX_FEED_BYTES = 2_000_000;
const MAX_RESULTS = 16;
const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”" };

function decode(value: string) {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, key: string) => {
    if (key[0] !== "#") return entities[key.toLowerCase()] ?? whole;
    const n = key[1].toLowerCase() === "x" ? Number.parseInt(key.slice(2), 16) : Number.parseInt(key.slice(1), 10);
    return Number.isFinite(n) && n > 0 && n <= 0x10ffff && (n < 0xd800 || n > 0xdfff) ? String.fromCodePoint(n) : whole;
  });
}

function field(xml: string, name: string) {
  return xml.match(new RegExp("<" + name + "(?:\\s[^>]*?)?>([\\s\\S]*?)</" + name + "\\s*>", "i"))?.[1] ?? "";
}

function plain(value: string) {
  return decode(value).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function validLink(raw: string, base: string) {
  try {
    const url = new URL(decode(raw).trim(), base);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (url.username || url.password) return null;
    return url.href;
  } catch { return null; }
}

function cleanDate(raw: string): string | null {
  const timestamp = Date.parse(plain(raw));
  return Number.isFinite(timestamp) && timestamp <= Date.now() + 5 * 60_000 ? new Date(timestamp).toISOString() : null;
}

// Parse only the public RSS headline items; no descriptions, images, article
// bodies or executable markup are passed to the client.
export function parseNewsFeed(xml: string, source: NewsSource): NewsArticle[] {
  if (!/<(?:rss|rdf:RDF)\b/i.test(xml) || !/<channel\b/i.test(xml)) throw new Error("Not an RSS feed");
  const articles: NewsArticle[] = [];
  for (const match of xml.matchAll(/<item(?:\s[^>]*?)?>([\s\S]*?)<\/item\s*>/gi)) {
    const body = match[1];
    const rawLink = field(body, "link");
    if (!rawLink) continue;
    const url = validLink(rawLink, source.url);
    if (!url) continue;
    const path = new URL(url).pathname;
    if (source.pathPrefix && !path.startsWith(source.pathPrefix)) continue;
    let title = plain(field(body, "title"));
    const publisher = source.search ? plain(field(body, "source")) || "Google News" : source.name;
    const suffix = " - " + publisher;
    if (source.search && title.toLowerCase().endsWith(suffix.toLowerCase())) title = title.slice(0, -suffix.length);
    if (!title || (source.matchTitle && !new RegExp(source.matchTitle, "i").test(title))) continue;
    if (source.englishOnly) {
      const itemLanguage = plain(field(body, "language") || field(body, "dc:language")).toLowerCase();
      const attributeLanguage = match[0].match(/^<item\b[^>]*\bxml:lang=["']([^"']+)["']/i)?.[1]?.toLowerCase();
      if ([itemLanguage, attributeLanguage].some((language) => language && !/^en(?:g|[-_][a-z0-9-]+)?$/.test(language))) continue;
      // Classify the actual headline (not just the RSS edition or publisher).
      // Ambiguous or non-English classifications are intentionally omitted.
      if (franc(title, { minLength: 8 }) !== "eng") continue;
    }
    const rawDate = field(body, "pubDate") || field(body, "dc:date");
    const date = cleanDate(rawDate);
    if (Number.isFinite(Date.parse(plain(rawDate))) && date === null) continue;
    articles.push({ title: title.slice(0, 400), url, publisher: publisher.slice(0, 100), publishedAt: date });
    if (articles.length >= 100) break;
  }
  return articles;
}

export function articleKey(article: NewsArticle) {
  return headlineKey(article.title);
}

export function mergeArticles(articles: NewsArticle[], limit = MAX_RESULTS) {
  const sorted = [...articles].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  const titles = new Set<string>();
  const urls = new Set<string>();
  return sorted.filter((article) => {
    const key = articleKey(article);
    if (titles.has(key) || urls.has(article.url)) return false;
    titles.add(key);
    urls.add(article.url);
    return true;
  }).slice(0, limit);
}

async function getSource(source: NewsSource) {
  const response = await fetch(source.url, {
    signal: AbortSignal.timeout(7500),
    cache: "no-store",
    headers: { "Accept-Language": "en-US,en;q=0.9", Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.1", "User-Agent": "BitCorp News Watch/1.0 (+https://www.bitcorpinc.com/news)" },
  });
  if (!response.ok || !response.body) throw new Error("Feed unavailable");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let xml = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_FEED_BYTES) throw new Error("Feed too large");
      xml += decoder.decode(value, { stream: true });
    }
    xml += decoder.decode();
  } finally { await reader.cancel().catch(() => {}); }
  return parseNewsFeed(xml, source);
}

export async function fetchAllNews(): Promise<NewsResponse> {
  const groups = await Promise.all(allTopics.map(async (topic): Promise<NewsGroup> => {
    const results = await Promise.allSettled(topic.sources.map(getSource));
    const successful = results.filter((result): result is PromiseFulfilledResult<NewsArticle[]> => result.status === "fulfilled");
    return { id: topic.id, articles: mergeArticles(successful.flatMap((r) => r.value)), sourcesAvailable: successful.length, sourcesTotal: results.length };
  }));
  return { checkedAt: new Date().toISOString(), groups };
}
