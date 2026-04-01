import { ExternalLink, ThumbsUp, ThumbsDown, Minus } from "lucide-react";
import { Source } from "../types";

interface Props {
  data: Record<string, any>;
}

function getDomain(url: string): string | null {
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

function normalizeUrls(item: any): string[] {
  if (Array.isArray(item.urls)) return item.urls.filter(Boolean);
  if (item.url) return [item.url];
  return [];
}

function buildFaviconMap(sources: Source[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const s of sources) {
    if (!s.favicon) continue;
    const domain = getDomain(s.url);
    if (domain && !map.has(domain)) {
      map.set(domain, s.favicon);
    }
  }
  return map;
}

const SENTIMENT_CONFIG = {
  positive: {
    icon: ThumbsUp,
    bg: "bg-emerald-500/15",
    border: "border-emerald-400/40",
    text: "text-emerald-400",
    dot: "bg-emerald-400",
    label: "Positive",
  },
  negative: {
    icon: ThumbsDown,
    bg: "bg-red-500/15",
    border: "border-red-400/40",
    text: "text-red-400",
    dot: "bg-red-400",
    label: "Negative",
  },
  neutral: {
    icon: Minus,
    bg: "bg-ink-500/15",
    border: "border-ink-500/40",
    text: "text-ink-400",
    dot: "bg-ink-500",
    label: "Neutral",
  },
} as const;

function SentimentBadge({ sentiment }: { sentiment: string }) {
  const key = sentiment?.toLowerCase() as keyof typeof SENTIMENT_CONFIG;
  const config = SENTIMENT_CONFIG[key] || SENTIMENT_CONFIG.neutral;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider border ${config.bg} ${config.border} ${config.text}`}
    >
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
}

function OverallSentimentBadge({ sentiment }: { sentiment: string }) {
  const lower = sentiment?.toLowerCase() || "";
  let key: keyof typeof SENTIMENT_CONFIG = "neutral";
  if (lower.includes("positive")) key = "positive";
  else if (lower.includes("negative")) key = "negative";
  else if (lower.includes("mixed")) key = "neutral";

  const config = SENTIMENT_CONFIG[key];

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border ${config.bg} ${config.border}`}
    >
      <div className={`w-2 h-2 rounded-full ${config.dot}`} />
      <span className={`text-sm font-medium ${config.text}`}>{sentiment}</span>
    </div>
  );
}

function ThemeField({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="p-3 rounded-lg glass-subtle">
      <p className="text-[11px] text-ink-500 uppercase tracking-wider font-medium mb-1">
        {label}
      </p>
      <p className="text-sm text-ink-200 leading-relaxed">{value}</p>
    </div>
  );
}

export default function PublicSentiment({ data }: Props) {
  const apiSources: Source[] = Array.isArray(data._sources) ? data._sources : [];
  const faviconMap = buildFaviconMap(apiSources);

  let articles: any[] = [];
  try {
    const raw = data.sentiment_articles;
    articles = typeof raw === "string" ? JSON.parse(raw) : Array.isArray(raw) ? raw : [];
  } catch {
    articles = [];
  }

  const positive = articles.filter((a: any) => a.sentiment?.toLowerCase() === "positive");
  const negative = articles.filter((a: any) => a.sentiment?.toLowerCase() === "negative");
  const neutral = articles.filter(
    (a: any) => !["positive", "negative"].includes(a.sentiment?.toLowerCase()),
  );

  return (
    <div className="space-y-5">
      {/* Summary + overall sentiment */}
      {(data.summary || data.overall_sentiment) && (
        <div className="space-y-3">
          {data.overall_sentiment && (
            <OverallSentimentBadge sentiment={data.overall_sentiment} />
          )}
          {data.summary && (
            <p className="text-sm text-ink-300 leading-relaxed border-l-2 border-accent-400 pl-3">
              {data.summary}
            </p>
          )}
        </div>
      )}

      {/* Sentiment distribution bar */}
      {articles.length > 0 && (
        <div className="p-3 rounded-lg glass-subtle">
          <p className="text-[11px] text-ink-500 uppercase tracking-wider font-medium mb-2">
            Article Sentiment Breakdown
          </p>
          <div className="flex gap-4 text-xs text-ink-300 mb-2">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {positive.length} Positive
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              {negative.length} Negative
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-ink-500" />
              {neutral.length} Neutral
            </span>
          </div>
          <div className="flex h-2 rounded-full overflow-hidden bg-ink-800/50">
            {positive.length > 0 && (
              <div
                className="bg-emerald-400/80 transition-all"
                style={{ width: `${(positive.length / articles.length) * 100}%` }}
              />
            )}
            {neutral.length > 0 && (
              <div
                className="bg-ink-500/60 transition-all"
                style={{ width: `${(neutral.length / articles.length) * 100}%` }}
              />
            )}
            {negative.length > 0 && (
              <div
                className="bg-red-400/80 transition-all"
                style={{ width: `${(negative.length / articles.length) * 100}%` }}
              />
            )}
          </div>
        </div>
      )}

      {/* Theme breakdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <ThemeField label="Positive Themes" value={data.positive_themes} />
        <ThemeField label="Negative Themes" value={data.negative_themes} />
        <ThemeField label="Customer Sentiment" value={data.customer_sentiment} />
        <ThemeField label="Employee Sentiment" value={data.employee_sentiment} />
        <ThemeField label="Media Coverage" value={data.media_coverage} />
      </div>

      {/* Individual articles */}
      {articles.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] text-ink-500 uppercase tracking-wider font-medium">
            Notable Articles & Mentions
          </p>
          {articles.map((article: any, i: number) => {
            const urls = normalizeUrls(article);
            const seen = new Set<string>();

            return (
              <div key={i} className="p-3 rounded-lg glass-subtle">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm text-ink-100 font-medium flex-1">
                    {article.headline}
                  </span>
                  <SentimentBadge sentiment={article.sentiment} />
                </div>
                {article.summary && (
                  <p className="text-xs text-ink-400 mt-1.5 leading-relaxed">
                    {article.summary}
                  </p>
                )}
                {urls.length > 0 && (
                  <div className="mt-2 flex items-center gap-2">
                    {urls.map((url, j) => {
                      const domain = getDomain(url);
                      if (!domain || seen.has(domain)) return null;
                      seen.add(domain);
                      const apiFavicon = faviconMap.get(domain);

                      return (
                        <a
                          key={j}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={domain}
                          className="opacity-60 hover:opacity-100 transition-opacity"
                        >
                          {apiFavicon ? (
                            <img
                              src={apiFavicon}
                              alt={domain}
                              className="w-4 h-4 rounded-sm"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = "none";
                              }}
                            />
                          ) : (
                            <ExternalLink className="w-3.5 h-3.5 text-ink-500" />
                          )}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {articles.length === 0 && !data.summary && (
        <div className="flex items-center gap-2 text-sm text-ink-400">
          <div className="w-1.5 h-1.5 rounded-full bg-ink-500" />
          No public sentiment data available
        </div>
      )}
    </div>
  );
}
