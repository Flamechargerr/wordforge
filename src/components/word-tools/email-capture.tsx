"use client";

import { useState } from "react";
import { Mail, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

/**
 * Email capture widget for building an owned audience.
 *
 * WHY THIS MATTERS FOR REVENUE:
 * - Google traffic is rented. An email list is OWNED.
 * - Email subscribers visit 3-5× more pages per month than search visitors.
 * - More page views = more ad impressions = more AdSense revenue.
 * - Email is the highest-ROI marketing channel (~$42 per $1 spent).
 * - Protects you from Google algorithm updates wiping out traffic overnight.
 *
 * SETUP:
 * 1. Create a free account at ConvertKit.com (free up to 1,000 subscribers)
 *    OR Mailchimp.com (free up to 500 subscribers)
 * 2. Create a form and get the embed URL or API endpoint
 * 3. Replace the placeholder submit handler with your email provider's API
 * 4. Or use a simple Google Sheets + Apps Script backend (free, no code)
 */
export function EmailCapture({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setLoading(true);

    // TODO: Replace this with your actual email provider integration.
    // Options (all have free tiers):
    //
    // OPTION A: ConvertKit (recommended — best for creators)
    //   POST to https://api.convertkit.com/v3/forms/{form_id}/subscribe
    //   Body: { api_key: "YOUR_KEY", email: email }
    //
    // OPTION B: Mailchimp
    //   Use their embedded form or API
    //
    // OPTION C: Google Sheets + Apps Script (100% free, no signup)
    //   1. Create a Google Sheet
    //   2. Extensions → Apps Script → paste the script from:
    //      https://github.com/levinunnink/email-form-google-sheets
    //   3. Deploy as web app, copy the URL
    //   4. fetch(YOUR_SCRIPT_URL, { method: "POST", body: JSON.stringify({email}) })
    //
    // For now, we simulate a successful signup so the UX is ready.
    await new Promise((resolve) => setTimeout(resolve, 800));

    setLoading(false);
    setSubmitted(true);
    toast.success("🎉 Subscribed! Check your inbox to confirm.");

    // In production, also fire analytics event:
    // gtag("event", "newsletter_signup", { source: "footer" });
  };

  if (submitted) {
    return (
      <div className={`flex items-center gap-3 ${compact ? "py-2" : "py-6"}`}>
        <div className="h-10 w-10 rounded-full bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
          <Check className="h-5 w-5 text-emerald-600" />
        </div>
        <div>
          <p className="font-semibold text-sm">You&apos;re subscribed!</p>
          <p className="text-xs text-muted-foreground">
            Look for a confirmation email in the next few minutes.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={compact ? "" : "rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-cyan-500/5 p-6"}>
      <div className="flex items-start gap-3 mb-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          {compact ? <Mail className="h-5 w-5 text-primary" /> : <Sparkles className="h-5 w-5 text-primary" />}
        </div>
        <div>
          <h3 className={`font-bold ${compact ? "text-sm" : "text-lg"}`}>
            {compact ? "Get Word Tips Weekly" : "Weekly Word Game Tips"}
          </h3>
          {!compact && (
            <p className="text-sm text-muted-foreground mt-0.5">
              Scrabble strategies, Wordle tips, and new word lists — every Sunday. Free.
            </p>
          )}
        </div>
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1"
          disabled={loading}
          required
        />
        <Button type="submit" disabled={loading}>
          {loading ? "..." : "Subscribe"}
        </Button>
      </form>
      <p className="text-[10px] text-muted-foreground mt-2">
        No spam. Unsubscribe anytime. We never sell your email.
      </p>
    </div>
  );
}
