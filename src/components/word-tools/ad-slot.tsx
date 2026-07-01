import { cn } from "@/lib/utils";

interface AdSlotProps {
  slot: string;
  format?: "auto" | "horizontal" | "vertical" | "rectangle";
  className?: string;
  label?: string;
}

/**
 * AdSense ad slot placeholder.
 *
 * - Renders an empty labeled container when ADSENSE_CLIENT is the placeholder
 *   value (so the site is "AdSense-ready" but not yet monetized).
 * - Once the publisher ID is set in layout.tsx and ads.txt is in /public,
 *   this component activates and pushes a real ad request.
 *
 * Placement best practices (per AdSense policy + Core Web Vitals):
 * - One ad above the fold (after hero)
 * - One ad mid-content (between major sections)
 * - One ad below the fold (before footer)
 * - Never more than 3 ad units per page on content sites
 * - Each ad has min-height to prevent CLS
 */
export function AdSlot({
  slot,
  format = "auto",
  className,
  label = "Advertisement",
}: AdSlotProps) {
  const ADSENSE_CLIENT = "ca-pub-0000000000000000";
  const isActive = ADSENSE_CLIENT !== "ca-pub-0000000000000000";

  const minHeight = {
    auto: 120,
    horizontal: 90,
    vertical: 600,
    rectangle: 250,
  }[format];

  if (!isActive) {
    // Reserved space — prevents layout shift when ads turn on later
    return (
      <div
        className={cn(
          "my-6 flex items-center justify-center rounded-xl border border-dashed border-border/60 bg-muted/30",
          className
        )}
        style={{ minHeight }}
        aria-hidden="true"
        data-ad-slot={slot}
        data-ad-format={format}
      >
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60">
          {label} — reserved
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn("my-6 flex items-center justify-center", className)}
      style={{ minHeight }}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
