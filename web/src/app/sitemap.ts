import { tools } from "@/lib/wordforge/tools";
import { catalog } from "@/lib/wordforge/catalog";
import type { MetadataRoute } from "next";
import {
  POPULAR_UNSCRAMBLE_WORDS,
} from "@/lib/wordforge/build-dictionary";
import { getPublishedDefinitionWords } from "@/lib/wordforge/definitions";

const SITE_URL = "https://wordforge.in";

// Required for `output: "export"` (static hosting on Cloudflare Pages)
export const dynamic = "force-static";

const LENGTHS = [2, 3, 4, 5, 6, 7, 8];
const LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
const SUFFIXES = [
  "ing", "ed", "ly", "er", "est", "tion", "sion", "ness", "ment", "able",
  "ible", "ous", "ious", "al", "ial", "ic", "ive", "ful", "less", "y",
  "ize", "ise", "ify", "ate", "ity", "ist", "ism", "ant", "ent", "ure",
];

export default function sitemap(): MetadataRoute.Sitemap {

  const entries: MetadataRoute.Sitemap = [];

  // Homepage
  entries.push({
    url: `${SITE_URL}/`,
    changeFrequency: "weekly",
    priority: 1.0,
  });

  // Tool pages
  const toolPages = [
    "/tools", ...tools.map(([slug]) => "/tools/" + slug),
    "/word-ladder", "/word-games", "/worksheets", "/classroom",
    "/adventures", "/store", "/word-search-generator", "/crossword-generator",
    ...catalog.map(p => `/store/${p.slug}`),
    "/unscramble", "/word-finder", "/anagram-solver", "/wordle-helper",
    "/scrabble-score", "/practice", "/word-counter", "/jumble-solver", "/crossword-solver",
  ];
  for (const path of toolPages) {
    entries.push({
      url: `${SITE_URL}${path}`,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  // Blog
  entries.push({
    url: `${SITE_URL}/blog`,
    changeFrequency: "weekly",
    priority: 0.8,
  });
  const blogPosts = [
    "/blog/rack-workshop",
    "/blog/how-to-unscramble-words",
    "/blog/highest-scoring-scrabble-words",
    "/blog/wordle-strategy", "/blog/q-words-without-u",
    "/blog/two-letter-scrabble-words",
    "/blog/words-with-friends-tips",
    "/blog/scrabble-strategy-guide",
  ];
  for (const path of blogPosts) {
    entries.push({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // pSEO: /unscramble/[word] — top popular unscramble queries
  for (const word of POPULAR_UNSCRAMBLE_WORDS) {
    entries.push({
      url: `${SITE_URL}/unscramble/${word}`,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // pSEO: /words-starting-with/[letter] — 26 pages
  for (const letter of LETTERS) {
    entries.push({
      url: `${SITE_URL}/words-starting-with/${letter}`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // pSEO: /letter-words/[n]/[letter] — 7 × 26 = 182 pages
  for (const n of LENGTHS) {
    for (const letter of LETTERS) {
      entries.push({
        url: `${SITE_URL}/letter-words/${n}/${letter}`,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  // pSEO: /words-ending-with/[suffix] — 30 pages
  for (const suffix of SUFFIXES) {
    entries.push({
      url: `${SITE_URL}/words-ending-with/${suffix}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  // Legal pages
  const legalPages = [
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.5 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
    { path: "/dmca", priority: 0.3 },
    { path: "/words", priority: 0.8 }, // Dictionary index
    { path: "/best-scrabble-sets", priority: 0.7 }, // Affiliate revenue page
    { path: "/affiliate-disclosure", priority: 0.3 }, // FTC required
  ];
  for (const { path, priority } of legalPages) {
    entries.push({
      url: `${SITE_URL}${path}`,
      changeFrequency: "yearly",
      priority,
    });
  }

  // pSEO: /words/[word] — 11,000 word definition pages
  for (const word of getPublishedDefinitionWords()) {
    entries.push({
      url: `${SITE_URL}/words/${word}`,
      changeFrequency: "yearly",
      priority: 0.5,
    });
  }

  const unique = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of entries) {
    const url = entry.url.replace(/\/?$/, "/");
    unique.set(url, { ...entry, url });
  }
  return [...unique.values()];
}
