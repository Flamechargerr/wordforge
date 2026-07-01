"use client";

import { useEffect } from "react";

/**
 * Registers the service worker for offline support.
 * Only runs in production (not in dev mode).
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      process.env.NODE_ENV === "production"
    ) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => {
          // SW registered — site now works offline after first visit
        })
        .catch(() => {
          // SW registration failed — site still works online, just no offline support
        });
    }
  }, []);

  return null;
}
