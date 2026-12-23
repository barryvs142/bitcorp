"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Newspaper, RefreshCw, Radio } from "lucide-react";
import { industryTopics, companyTopics, newsSearchUrl, headlineKey, type NewsResponse, type NewsTopic, type NewsArticle } from "@/lib/news-config";

const REFRESH_MS = 5 * 60 * 1000;

function formatDate(value: string | null) {
  if (!value) return "Date not provided";
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/New_York" });
}

type TaggedArticle = NewsArticle & { topics: string[] };
function collect(data: NewsResponse | null, topics: NewsTopic[], chosen: string): TaggedArticle[] {
  const selectedTopics = chosen === "all" ? topics : topics.filter((t) => t.id === chosen);
  const seen = new Map<string, TaggedArticle>();
  for (const topic of selectedTopics) {
    const articles = data?.groups.find((group) => group.id === topic.id)?.articles ?? [];
    for (const article of articles) {
      const key = headlineKey(article.title);
      const existing = seen.get(key);
      if (existing) {
        if (!existing.topics.includes(topic.label)) existing.topics.push(topic.label);
      } else seen.set(key, { ...article, topics: [topic.label] });
    }
  }
  return [...seen.values()].sort((a,b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

function NewsPanel({ title, description, topics, data, loading, compact, company }: {
  title: string;
  description: string;
  topics: NewsTopic[];
  data: NewsResponse | null;
  loading: boolean;
  compact: boolean;
  company: boolean;
}) {
  const [selected, setSelected] = useState("all");
  const topic = topics.find((t) => t.id === selected);
  const relevant = topic ? [topic] : topics;
  const groups = data?.groups.filter((group) => relevant.some((t) => t.id === group.id)) ?? [];
  const unavailable = groups.filter((group) => group.sourcesAvailable === 0);
  const incomplete = groups.some((group) => group.sourcesAvailable < group.sourcesTotal);
  const articles = useMemo(() => collect(data, topics, selected), [data, topics, selected]);
  const visible = articles.slice(0, compact ? 4 : 16);
  const empty = unavailable.length === relevant.length || !data ? "News feed temporarily unavailable." : "No matching headlines currently found.";
  return (
    <div className="min-w-0 flex flex-col rounded-2xl bg-white border border-border shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-border">
        <div className="flex items-center gap-2 text-[var(--color-gold-ink)]">
          {company ? <Radio className="size-5" aria-hidden="true" /> : <Newspaper className="size-5" aria-hidden="true" />}
          <h3 className="text-xl lg:text-2xl xl:text-[1.75rem] lg:leading-tight font-bold text-[var(--color-charcoal)]">{title}</h3>
        </div>
        <p className="mt-2 text-sm text-[var(--color-body-text)] leading-relaxed lg:min-h-10">{description}</p>
        <div role="group" aria-label={company ? "Filter company news" : "Filter industry news"} className="flex flex-wrap gap-1.5 mt-5">
          {[{ id: "all", label: "All" }, ...topics].map((item) => (
            <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)} className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border focus-visible:outline-2 focus-visible:outline-[var(--color-gold-ink)] ${selected === item.id ? "border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-charcoal)]" : "border-border bg-white text-[var(--color-body-text)] hover:border-[var(--color-gold)]"}`}>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1">
        {loading && !data ? <div role="status" className="p-6 text-sm text-[var(--color-body-text)]">Loading latest headlines…</div> : visible.length ? (
          <ul className="divide-y divide-border">
            {visible.map((article) => (
              <li key={article.url + article.title}>
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="group block p-5 sm:px-6 sm:py-4 hover:bg-[var(--color-surface)] transition-colors">
                  <div className="flex flex-wrap gap-x-2 gap-y-1 items-center text-xs text-[var(--color-body-text)]">
                    {selected === "all" && <span className="font-semibold text-[var(--color-gold-ink)]">{article.topics.join(" · ")}</span>}
                    <span>{article.publisher}</span>
                    <span aria-hidden="true">·</span><span>{formatDate(article.publishedAt)}</span>
                  </div>
                  <div className="mt-2 flex justify-between items-start gap-3">
                    <p className="font-semibold leading-snug text-[var(--color-charcoal)] group-hover:text-[var(--color-gold-ink)] break-words">{article.title}</p>
                    <ArrowUpRight className="size-4 shrink-0 mt-0.5 text-[var(--color-gold-ink)]" aria-hidden="true" />
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : <div role="status" className="p-6 text-sm text-[var(--color-body-text)]">{empty} {topic ? "Check the source links below for more." : "Select a category to check its sources."}</div>}
      </div>
      <div className="mt-auto p-5 sm:p-6 border-t border-border bg-[var(--color-surface)] text-xs text-[var(--color-body-text)]">
        {incomplete && <p className="mb-3">{unavailable.length ? `Unable to check: ${unavailable.map((group) => topics.find((t) => t.id === group.id)?.label).join(", ")}. ` : ""}Some sources are temporarily unavailable.</p>}
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {relevant.map((t) => (
            <a key={t.id} href={newsSearchUrl(t.query)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[var(--color-gold-ink)] hover:underline">{topic ? "Search latest news" : t.label + " news"}<ArrowUpRight className="size-3" aria-hidden="true" /></a>
          ))}
          {topic?.official && <a href={topic.official.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[var(--color-gold-ink)] hover:underline">{topic.official.label}<ArrowUpRight className="size-3" aria-hidden="true" /></a>}
        </div>
      </div>
    </div>
  );
}

export function NewsWatch({ compact = false }: { compact?: boolean }) {
  const [data, setData] = useState<NewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const refresh = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    try {
      const res = await fetch("/api/news?v=2", { signal });
      if (!res.ok) throw new Error("News request failed");
      const response = await res.json() as NewsResponse;
      if (!response.groups || !response.checkedAt) throw new Error("Invalid news response");
      if (signal?.aborted) return;
      setData(response);
      setError(false);
    } catch (err) {
      if (signal?.aborted || (err instanceof Error && err.name === "AbortError")) return;
      setError(true);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    void refresh(controller.signal);
    const interval = window.setInterval(() => { if (document.visibilityState === "visible") void refresh(controller.signal); }, REFRESH_MS);
    return () => { controller.abort(); window.clearInterval(interval); };
  }, [refresh]);

  return (
    <section id="news" aria-labelledby="news-heading" className="bg-[var(--color-surface)] py-12 sm:py-16 lg:py-20 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
          <div>
            <p className="font-semibold tracking-wide uppercase text-xs text-[var(--color-gold-ink)] mb-2">Market intelligence</p>
            <h2 id="news-heading" className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] lg:leading-tight font-bold tracking-tight text-[var(--color-charcoal)]">{compact ? "News & insights" : "Latest headlines"}</h2>
            <p className="mt-3 max-w-xl text-[var(--color-body-text)] leading-relaxed">Follow the latest technology headlines and coverage of BitCorp and our accelerator clients.</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap sm:justify-end">
            <button type="button" onClick={() => void refresh()} disabled={loading} aria-label="Refresh news" className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm font-medium hover:border-[var(--color-gold)] disabled:opacity-60"><RefreshCw className={`size-4 ${loading ? "motion-safe:animate-spin" : ""}`} aria-hidden="true" />{loading ? "Checking…" : "Refresh"}</button>
            {compact && <Link href="/news" className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] px-4 py-2 text-sm font-semibold text-[var(--color-charcoal)]">View all news <ArrowRight className="size-4" aria-hidden="true" /></Link>}
          </div>
        </div>
        <p role="status" className="mb-4 text-xs text-[var(--color-body-text)]">
          {error ? "Unable to refresh right now. " : ""}
          {data ? `Last checked ${new Date(data.checkedAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/New_York" })} ET · ` : ""}
          Automatically checks for headlines while this page is open. Timing depends on publishers and indexing.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <NewsPanel title="Industry news" description="Financial technology, medical technology and information & communications technology." topics={industryTopics} data={data} loading={loading} compact={compact} company={false} />
          <NewsPanel title="Company news watch" description="News and press releases mentioning BitCorp, Inc., PointsKash, SignaConnect or Champion Health (CHAMP Plan)." topics={companyTopics} data={data} loading={loading} compact={compact} company />
        </div>
        <p className="mt-5 text-xs text-[var(--color-body-text)] leading-relaxed">Headlines from public RSS feeds and indexed news searches. Articles open at their source or news index; coverage may not be exhaustive. Third-party headlines do not imply BitCorp endorsement.</p>
      </div>
    </section>
  );
}
