import type { MetadataRoute } from "next";

// Required for `output: "export"` (static hosting on Cloudflare Pages)
export const dynamic = "force-static";

const SITE_URL = "https://wordforge.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static tool pages (highest priority)
  const toolPages = [
    { path: "/unscramble", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/word-finder", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/anagram-solver", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/wordle-helper", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/scrabble-score", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/word-counter", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/jumble-solver", priority: 0.9, changeFreq: "weekly" as const },
  ];

  // Blog articles
  const blogPages = [
    { path: "/blog", priority: 0.8, changeFreq: "weekly" as const },
    { path: "/blog/how-to-unscramble-words", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/blog/highest-scoring-scrabble-words", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/blog/wordle-strategy", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/blog/two-letter-scrabble-words", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/blog/words-with-friends-tips", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/blog/scrabble-strategy-guide", priority: 0.7, changeFreq: "monthly" as const },
  ];

  // Legal/info pages (lower priority but still indexable for AdSense compliance)
  const legalPages = [
    { path: "/about", priority: 0.6, changeFreq: "monthly" as const },
    { path: "/contact", priority: 0.6, changeFreq: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFreq: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFreq: "yearly" as const },
    { path: "/dmca", priority: 0.3, changeFreq: "yearly" as const },
  ];

  const allPages = [
    { path: "/", priority: 1.0, changeFreq: "weekly" as const },
    ...toolPages,
    ...blogPages,
    ...legalPages,
  ];

  return allPages.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: now,
    changeFrequency: p.changeFreq,
    priority: p.priority,
  }));
}
