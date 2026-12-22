"use client";

import { useEffect } from "react";

async function register() {
  const firstVisit = !navigator.serviceWorker.controller;
  await navigator.serviceWorker.register("/sw.js");
  if (!firstVisit || !["/", "/unscramble/", "/practice/"].includes(location.pathname)) return;
  await navigator.serviceWorker.ready;

  // The first HTML and chunks arrived before the worker could handle fetches.
  // Reuse local HTTP cache entries and ignore all third-party resources.
  const assets = new Set<string>();
  for (const node of document.querySelectorAll('script[src], link[rel="stylesheet"], link[as="font"]')) {
    const path = node.getAttribute("src") ?? node.getAttribute("href");
    if (path?.startsWith("/_next/static/")) assets.add(path);
  }
  const cache = await caches.open("wordforge-v5");
  await Promise.all([...assets].map(async path => {
    if (!await cache.match(path)) await cache.add(new Request(path, { cache: "force-cache" }));
  }));
  // Save only the clean canonical path, without the query or challenge hash.
  const page = await fetch(location.pathname, { cache: "force-cache" });
  if (page.status === 200 && !page.redirected) await cache.put(location.pathname, page);
}

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      // Private browsing and disabled storage must not prevent online play.
      register().catch(() => {});
    }
  }, []);
  return null;
}
