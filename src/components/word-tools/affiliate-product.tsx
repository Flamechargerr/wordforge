import { ExternalLink } from "lucide-react";

interface ProductCardProps {
  name: string;
  description: string;
  image?: string;
  affiliateUrl: string;
  badge?: string;
}

export function ProductCard({
  name,
  description,
  image,
  affiliateUrl,
  badge,
}: ProductCardProps) {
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
      <h2 className="font-bold text-base mb-1.5">{name}</h2>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3 flex-1">{description}</p>
      <div className="flex items-center justify-between gap-3 mt-auto">
        <a
          href={affiliateUrl}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          aria-label={`Search Amazon India for ${name}`}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          Search Amazon India <ExternalLink className="h-3.5 w-3.5" />
        </a>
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
      <a href="/affiliate-disclosure/" className="text-primary hover:underline">
        Learn more →
      </a>
    </div>
  );
}
