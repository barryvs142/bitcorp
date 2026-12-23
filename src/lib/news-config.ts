export type NewsSource = { name: string; url: string; search?: boolean; matchTitle?: string; pathPrefix?: string; englishBusinessWire?: boolean };
export type NewsTopic = {
  id: string;
  label: string;
  query: string;
  sources: NewsSource[];
  official?: { label: string; url: string };
};

export function newsSearchUrl(query: string, rss = false) {
  const base = new URL(rss ? "https://news.google.com/rss/search" : "https://news.google.com/search");
  base.search = new URLSearchParams({ q: query, hl: "en-US", gl: "US", ceid: "US:en" }).toString();
  return base.toString();
}

const search = (query: string, matchTitle?: string): NewsSource => ({ name: "Google News", url: newsSearchUrl(query, true), search: true, matchTitle });

function topic(id: string, label: string, query: string, sources: NewsSource[] = [], official?: NewsTopic["official"], matchTitle?: string): NewsTopic {
  return { id, label, query, sources: [search(query, matchTitle), ...sources], official };
}

export const industryTopics = [
  topic("fintech", "FinTech", '(fintech OR "financial technology" OR "digital payments" OR "payment technology" OR "digital banking") when:14d', [
    { name: "Finextra", url: "https://www.finextra.com/rss/headlines.aspx" },
  ]),
  topic("medtech", "MedTech", '(medtech OR "medical technology" OR "medical devices" OR "digital health") when:14d', [
    { name: "MedTech Intelligence", url: "https://medtechintelligence.com/feed/" },
    { name: "Business Wire · Medical Devices", url: "https://feed.businesswire.com/rss/home/?rss=G1QFDERJXkJeGFNWXQ==", englishBusinessWire: true },
  ]),
  topic("ict", "Info & Comms Tech", '("information technology" OR telecommunications OR broadband OR "wireless networks" OR "network infrastructure" OR "cloud computing") when:14d', [
    { name: "Light Reading", url: "https://www.lightreading.com/rss.xml" },
    { name: "Fierce Network", url: "https://www.fierce-network.com/rss.xml" },
  ]),
];

export const companyTopics = [
  topic("bitcorp", "BitCorp, Inc.", '"BitCorp Inc" OR "BitCorp, Inc." OR "bitcorpinc.com" OR ("BitCorp" "PointsKash")', [
    search('"BitCorp" "PointsKash"'),
    { name: "PointsKash · Company news", url: "https://pointskash.com/feed/", matchTitle: "\\bBitCorp\\b" },
  ], { label: "BitCorp website", url: "https://www.bitcorpinc.com/" }),
  topic("pointskash", "PointsKash", '"PointsKash" OR "KashPoint" OR "KashPoints"', [
    { name: "PointsKash · Company news", url: "https://pointskash.com/feed/" },
  ], { label: "PointsKash newsroom", url: "https://pointskash.com/news/" }),
  topic("signaconnect", "SignaConnect", '"SignaConnect" OR "signaconnect.com"', [], { label: "SignaConnect website", url: "https://signaconnect.com/" }),
  topic("champion", "Champion Health", '"CHAMP Plan" OR "CHAMP Healthcare Plan" OR "Champion Health, Inc." OR ("Champion Health" "ERISA") OR site:champplan.com', [
    { name: "Champion Health · Company news", url: "https://champplan.com/category/news/feed/", pathPrefix: "/news/" },
  ], { label: "Champion Health newsroom", url: "https://champplan.com/news/" }, "\\bCHAMP (?:healthcare )?plan\\b|\\bChampion Health\\b.*(?:ERISA|employee|benefit|healthcare|insurance|sponsor|legal|law|CLO)|(?:ERISA|employee|benefit|healthcare|insurance|sponsor|legal|law|CLO).*\\bChampion Health\\b"),
];

export const allTopics = [...industryTopics, ...companyTopics];

export type NewsArticle = {
  title: string;
  url: string;
  publisher: string;
  publishedAt: string | null;
};

export type NewsGroup = {
  id: string;
  articles: NewsArticle[];
  sourcesAvailable: number;
  sourcesTotal: number;
};

export type NewsResponse = {
  checkedAt: string;
  groups: NewsGroup[];
};

export function headlineKey(title: string) {
  return title.toLowerCase().normalize("NFKC").replace(/^press release[:\s–—-]*/, "").replace(/[^\p{L}\p{N}]/gu, "");
}
