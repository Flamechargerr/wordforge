"use client";

import { Twitter, Facebook, Linkedin, Link2, Check, Share2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ShareButtonsProps {
  title: string;
  url?: string;
  description?: string;
}

/**
 * Social sharing buttons — viral growth driver.
 *
 * WHY THIS MATTERS FOR REVENUE:
 * - Each share = free traffic (no Google dependency)
 * - Social traffic has 2-3× lower bounce rate than search traffic
 * - Pinterest pins drive traffic for YEARS (long shelf life)
 * - Reddit posts can spike traffic 10-100× for 24 hours
 *
 * Sharing generates backlinks indirectly — people who see your tool
 * may link to it from their own blogs, which boosts Google rankings.
 */
export function ShareButtons({ title, url, description }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  // Default to current page URL
  const shareUrl = url ?? (typeof window !== "undefined" ? window.location.href : "");
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedDesc = encodeURIComponent(description ?? title);

  const links = [
    {
      name: "Twitter/X",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      color: "hover:bg-sky-500/10 hover:text-sky-600 hover:border-sky-500/30",
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`,
      color: "hover:bg-blue-500/10 hover:text-blue-600 hover:border-blue-500/30",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      color: "hover:bg-blue-600/10 hover:text-blue-700 hover:border-blue-600/30",
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link");
    }
  };

  const nativeShare = async () => {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title, text: description, url: shareUrl });
      } catch {
        // User cancelled — no action needed
      }
    } else {
      copyLink();
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground mr-1 flex items-center gap-1">
        <Share2 className="h-3.5 w-3.5" />
        Share:
      </span>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${link.name}`}
          className={`h-8 w-8 rounded-md border border-border bg-card flex items-center justify-center transition-colors ${link.color}`}
        >
          <link.icon className="h-4 w-4" />
        </a>
      ))}
      <button
        onClick={copyLink}
        aria-label="Copy link"
        className="h-8 w-8 rounded-md border border-border bg-card flex items-center justify-center hover:bg-accent transition-colors"
      >
        {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Link2 className="h-4 w-4" />}
      </button>
      <button
        onClick={nativeShare}
        aria-label="Share via device"
        className="md:hidden h-8 px-2 rounded-md border border-border bg-card flex items-center justify-center hover:bg-accent transition-colors text-xs font-medium"
      >
        Share
      </button>
    </div>
  );
}
