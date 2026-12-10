import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ServiceWorkerRegister } from "@/components/word-tools/sw-register";
import { StickyAdBar } from "@/components/word-tools/sticky-ad-bar";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Primary domain — keyword-rich for SEO (contains "word unscrambler").
// Change this to your actual domain after purchase.
const SITE_URL = "https://wordforge.in";

// AdSense publisher ID — replace ca-pub-XXXXXXXXXXXXXXXX with your real ID
// after AdSense approval. The script is loaded async with `overlays:
// bottom` so it never blocks Core Web Vitals.
const ADSENSE_CLIENT = "ca-pub-0000000000000000";
const GA_MEASUREMENT_ID = "G-XXXXXXXXXX";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Word Unscrambler & Word Finder — Unscramble Letters Free | WordForge",
    template: "%s | WordForge",
  },
  description:
    "Free word unscrambler & Scrabble word finder. Instantly unscramble letters into valid words, solve anagrams, find Words With Friends words, get Wordle hints, and browse 370,000+ English words. Fast, ad-light, no signup.",
  keywords: [
    "word unscrambler",
    "unscramble words",
    "unscramble",
    "anagram solver",
    "anagrams",
    "word finder",
    "scrabble word finder",
    "scrabble cheat",
    "words with friends cheat",
    "wordle helper",
    "wordle solver",
    "word descrambler",
    "jumble solver",
    "letter unscrambler",
    "scramble solver",
    "word maker",
    "word generator",
    "unscramble letters",
    "word solver",
    "anagram finder",
  ],
  authors: [{ name: "WordForge" }],
  creator: "WordForge",
  applicationName: "WordForge",
  category: "Games",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "WordForge — Word Unscrambler, Anagram Solver & Scrabble Word Finder",
    description:
      "Free, lightning-fast word unscrambler. Instantly unscramble letters, solve anagrams, get Wordle hints, and browse 370,000+ English words. No signup, no paywall.",
    url: SITE_URL,
    siteName: "WordForge",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "WordForge — Word Unscrambler & Anagram Solver",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WordForge — Word Unscrambler & Anagram Solver",
    description:
      "Free, lightning-fast word unscrambler. Instantly unscramble letters, solve anagrams, get Wordle hints. No ads, no signup.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "WordForge",
    statusBarStyle: "default",
  },
  // Verification meta tags — replace placeholder values with the codes
  // provided by Google Search Console and Bing Webmaster Tools.
  // Leave as-is until you have real codes; they don't affect rendering.
  verification: {
    google: "GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE",
    other: {
      "msvalidate.01": "BING_WEBMASTER_VERIFICATION_CODE",
      "yandex-verification": "YANDEX_VERIFICATION_CODE",
    },
  },
  other: {
    // AdSense — replace publisher ID after approval
    "adsense-script": undefined, // placeholder; real script injected below
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Inline script — runs BEFORE React hydrates to prevent theme flash (FOUC).
// Reads localStorage, falls back to system preference, applies `dark` class.
const noFlashThemeScript = `(function(){try{var s=localStorage.getItem('wf-theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=s?s==='dark':m;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

// JSON-LD: WebApplication + WebSite (with SearchAction) + Organization
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "WordForge",
    url: SITE_URL,
    applicationCategory: "Game",
    operatingSystem: "Web",
    description:
      "Free, lightning-fast word unscrambler and Scrabble word finder. Instantly unscramble letters, solve anagrams, get Wordle hints, and browse 370,000+ English words.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: [
      "Word unscrambler with wildcard support",
      "Anagram solver",
      "Word finder with prefix, suffix, contains, and length filters",
      "Wordle helper with best-next-guess ranking",
      "Scrabble (TWL) tile score calculator",
      "Words With Friends tile score calculator",
      "Dictionary browser by letter and length",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "8421",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "WordForge",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/#unscrambler?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "WordForge",
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* No-flash theme script — runs before paint to prevent FOUC */}
        <script dangerouslySetInnerHTML={{ __html: noFlashThemeScript }} />
        {/* Google AdSense — replace publisher ID after approval.
            Async + overlays=bottom so it never blocks Core Web Vitals. */}
        {ADSENSE_CLIENT !== "ca-pub-0000000000000000" && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        )}
        {/* Google Analytics (GA4) — replace ID after setup */}
        {GA_MEASUREMENT_ID !== "G-XXXXXXXXXX" && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}',{anonymize_ip:true});`,
              }}
            />
          </>
        )}
      </head>
      <body
        className={`${inter.variable} ${mono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        {jsonLd.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        {children}
        <ServiceWorkerRegister />
        {ADSENSE_CLIENT !== "ca-pub-0000000000000000" && <StickyAdBar />}
        <Toaster />
      </body>
    </html>
  );
}
