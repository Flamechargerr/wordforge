// Run with "node scripts/check-export.mjs" after npm run build.
// This checks Next's emitted static markup without sending network requests.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { strict as assert } from "node:assert";

const origin = "https://wordforge.in";
const client = "ca-pub-9900832138938231";
const read = path => readFileSync("out/" + path, "utf8");
const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const sitemap = new Set(urls);
assert.equal(sitemap.size, urls.length, "Duplicate sitemap addresses");
assert.equal(read("ads.txt").trim(), "google.com, pub-9900832138938231, DIRECT, f08c47fec0942fa0");
const pages = new Set();
const inbound = new Set();
const titles = new Set();
const fragments = new Map();
const anchors = new Set();
const issues = new Set();
for (const file of readdirSync("out", { recursive: true })) {
  const normalized = file.replaceAll("\\", "/");
  if (!/(^|\/)index\.html$/.test(normalized) || /^(404|_not-found)\//.test(normalized)) continue;
  const path = "/" + normalized.slice(0, -"index.html".length);
  const html = read(file);
  const check = (test, message) => {
    if (!test) issues.add(path + " " + message);
  };
  pages.add(path);
  check(sitemap.has(origin + path), "missing in sitemap");
  check(html.includes('<link rel="canonical" href="' + origin + path + '"'), "canonical");
  check((html.match(/<h1[ >]/g) || []).length === 1, "heading");
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  check(title && !titles.has(title), "missing or repeated title");
  titles.add(title);
  check(html.includes('<meta name="description" content="'), "description");
  check(html.includes(`<meta property="og:url" content="${origin + path}"`), "social URL");
  for (const tag of ['property="og:image"', 'name="twitter:image"']) {
    const src = html.match(new RegExp('<meta ' + tag + ' content="([^"]+)"'))?.[1];
    check(src?.startsWith(origin + "/") && existsSync("out" + src.slice(origin.length)), "social artwork " + tag);
  }
  check(!/ (?:src|href)="http:\/\//.test(html), "insecure resource");
  check(!html.includes("AggregateRating") && !html.includes("data-ad-slot="), "rating or manual ad");
  if (path === "/adventures/") {
    check(!/adsbygoogle|googlesyndication|google-analytics|googletagmanager/.test(html), "child page tracker");
  } else {
  check(html.includes('<meta name="google-adsense-account" content="' + client + '"'), "account");
  const ads = html.match(/<script [^>]*adsbygoogle\.js[^>]*>/g) || [];
  check(ads.length === 1 && ads[0].includes("async") && ads[0].includes("client=" + client) &&
    ads[0].includes('crossorigin="anonymous"'), "AdSense loader");
  }
  const rackPage = /^\/unscramble\/[a-z]+\/$/.test(path);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const schema = JSON.parse(json);
    if (rackPage && schema["@type"] === "BreadcrumbList") {
      check(schema.itemListElement.map(item => item.item).join("|") ===
        [origin + "/", origin + "/unscramble/", origin + path].join("|"), "unscrambler breadcrumb URLs");
    }
  }
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) anchors.add(path + "#" + id);
  for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const url = new URL(href, origin + path);
    if (url.origin !== origin) continue;
    if (rackPage && /^\/(?:unscramble(?:\/[a-z]+)?|word-finder|wordle-helper)$/.test(url.pathname)) {
      check(false, "unscrambler link requires a redirect " + href);
    }
    if (url.pathname.includes(".")) {
      check(existsSync("out" + url.pathname), "missing file " + href);
      continue;
    }
    const target = url.pathname.replace(/\/?$/, "/");
    if (target !== path) inbound.add(target);
    if (url.hash && !(target === "/unscramble/" && /^#letters=[a-z]+$/.test(url.hash))) {
      fragments.set(target + url.hash, path);
    }
  }
}
for (const target of inbound) if (!pages.has(target)) issues.add("Broken link " + target);
for (const path of pages) if (!inbound.has(path)) issues.add("Orphan " + path);
for (const [target, from] of fragments) if (!anchors.has(target)) issues.add(from + " missing anchor " + target);
assert.equal(pages.size, sitemap.size);
console.log({ pages: pages.size, titles: titles.size, destinations: inbound.size, issues: issues.size });
if (issues.size) {
  console.error([...issues].slice(0, 15));
  process.exitCode = 1;
}
