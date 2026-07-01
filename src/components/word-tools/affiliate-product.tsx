import { useState, useEffect } from "react";
import Link from "next/link";
import { ExternalLink, Star } from "lucide-react";

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  rating: number;
  image?: string;
  affiliateUrl: string;
  badge?: string;
}

export function ProductCard({
  name,
  description,
  price,
  rating,
  image,
  affiliateUrl,
  badge,
}: ProductCardProps) {
  const [isIndia, setIsIndia] = useState(false);

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && (tz.includes("Kolkata") || tz.includes("India") || tz.includes("Calcutta"))) {
        setIsIndia(true);
      }
    } catch (e) {
      if (navigator.language && navigator.language.includes("in")) {
        setIsIndia(true);
      }
    }
  }, []);

  // Dynamically rewrite URL for Indian visitors
  let displayUrl = affiliateUrl;
  if (isIndia) {
    displayUrl = displayUrl
      .replace("amazon.com", "amazon.in")
      .replace("tag=wordforge-20", "tag=wordforge-21");
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-sm transition-all flex flex-col">
      {badge && (
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full px-2 py-0.5 mb-3 self-start">
          {badge}
        </span>
      )}
      {image && (
        <div className="mb-3 rounded-lg overflow-hidden bg-muted aspect-video flex items-center justify-center">
          <img src={image} alt={name} className="max-h-full max-w-full object-contain" loading="lazy" />
        </div>
      )}
      <h3 className="font-bold text-base mb-1.5">{name}</h3>
      <div className="flex items-center gap-1 mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-3.5 w-3.5 ${
              i < Math.floor(rating)
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground/30"
            }`}
          />
        ))}
        <span className="text-xs text-muted-foreground ml-1">{rating.toFixed(1)}</span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3 flex-1">{description}</p>
      <div className="flex items-center justify-between gap-3 mt-auto">
        <span className="font-bold text-lg text-foreground">{price}</span>
        <Link
          href={displayUrl}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          View on Amazon <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

/**
 * Affiliate disclosure banner — FTC-required, shown above affiliate content.
 */
export function AffiliateDisclosure() {
  return (
    <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-muted-foreground mb-6">
      <strong className="text-foreground">Affiliate Disclosure:</strong> As an Amazon
      Associate, we earn from qualifying purchases. This means if you click a product link
      and make a purchase, we may receive a small commission at no extra cost to you. This
      helps keep WordForge free. We only recommend products we genuinely believe are useful.
      {" "}
      <Link href="/affiliate-disclosure" className="text-primary hover:underline">
        Learn more →
      </Link>
    </div>
  );
}
