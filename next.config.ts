import type { NextConfig } from "next";

/**
 * Next.js configuration for Cloudflare Pages deployment.
 *
 * `output: "export"` generates a fully static site in the `out/` directory.
 * This is required for Cloudflare Pages free tier (static hosting only).
 *
 * The build output (`out/`) contains:
 * - Static HTML for every route (homepage, /unscramble, /blog/*, legal pages)
 * - Pre-rendered JSON for the dictionary index
 * - Client-side JavaScript bundles for the interactive tools
 * - All static assets (favicon, robots.txt, ads.txt, _headers)
 *
 * Cloudflare Pages serves these files from its global CDN — no Node.js server
 * needed, which means: free hosting, instant cache invalidation, and perfect
 * Core Web Vitals (static HTML loads in <100ms).
 */
const nextConfig: NextConfig = {
  output: "export",
  // Generate directory-style URLs (unscramble/index.html instead of unscramble.html)
  // This works better with Cloudflare Pages' default routing.
  trailingSlash: true,
  // Disable image optimization (Cloudflare Pages doesn't support the
  // Next.js image optimizer; we use SVG favicons only).
  images: {
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
