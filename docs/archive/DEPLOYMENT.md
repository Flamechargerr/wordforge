# WordForge — Deploy to Cloudflare Pages (Step-by-Step)

This guide walks you through deploying WordForge to Cloudflare Pages for **free**.
Total time: ~30 minutes. Total cost: ₹0 (hosting) + ₹99 (your wordforge.in domain).

---

## What You Need Before Starting

1. ✅ The WordForge code (you have this)
2. ✅ Your `wordforge.in` domain (₹99 from GoDaddy)
3. ⬜ A free Cloudflare account — create one at https://dash.cloudflare.com/sign-up
4. ⬜ Git installed on your computer — https://git-scm.com/downloads
5. ⬜ A GitHub account (free) — https://github.com/signup

---

## STEP 1: Push Your Code to GitHub (5 minutes)

Cloudflare Pages can auto-deploy from GitHub every time you push code. This is the
recommended method.

1. **Create a new GitHub repository:**
   - Go to https://github.com/new
   - Name it `wordforge`
   - Set it to **Private** or **Public** (your choice)
   - **Do NOT** initialize with README/license (you already have files)
   - Click **Create repository**

2. **Push your code to GitHub.** Open a terminal in your project folder and run:
   ```bash
   # Initialize git (if not already done)
   git init

   # Add all files
   git add .

   # Create your first commit
   git commit -m "Initial commit: WordForge word unscrambler"

   # Set the main branch
   git branch -M main

   # Add your GitHub repository as the remote (replace YOUR-USERNAME)
   git remote add origin https://github.com/YOUR-USERNAME/wordforge.git

   # Push to GitHub
   git push -u origin main
   ```

   If GitHub asks for credentials, use a Personal Access Token:
   - Go to https://github.com/settings/tokens
   - Generate new token (classic) → check "repo" scope → copy token
   - Use the token as your password when pushing

---

## STEP 2: Connect Cloudflare Pages to GitHub (5 minutes)

1. **Log in to Cloudflare:** https://dash.cloudflare.com

2. **Create a Pages project:**
   - Left sidebar → **Workers & Pages**
   - Click **Create** → **Pages** tab → **Connect to Git**

3. **Authorize Cloudflare to access GitHub:**
   - Click **Connect to Git**
   - Select your GitHub account
   - Click **Install & Authorize** for the `wordforge` repository

4. **Select your repository:**
   - Click on `wordforge`

5. **Configure the build:**
   - **Project name:** `wordforge` (this becomes your free URL: `wordforge.pages.dev`)
   - **Production branch:** `main`
   - **Framework preset:** Next.js
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variables (advanced):**
     - Add `NODE_VERSION` = `20` (required!)

6. **Click "Save and Deploy"**

7. **Wait 3–5 minutes** for the first build to complete. You'll see live logs.

8. **Your site is now live** at `https://wordforge.pages.dev` 🎉

---

## STEP 3: Connect Your `wordforge.in` Domain (10 minutes)

1. **Add the domain to Cloudflare:**
   - Cloudflare dashboard → **Add a Site** (top right)
   - Enter `wordforge.in`
   - Select the **Free plan**
   - Cloudflare will scan your existing DNS records — review and delete any you don't need
   - Cloudflare will give you **2 nameservers** (e.g., `elsa.ns.cloudflare.com` and `fred.ns.cloudflare.com`)

2. **Update nameservers at GoDaddy:**
   - Log in to GoDaddy → https://dcc.godaddy.com/manage/dns
   - Click on `wordforge.in`
   - Find **Nameservers** → click **Change**
   - Select **Custom** (not GoDaddy default)
   - Enter the 2 Cloudflare nameservers from step 1
   - Save

3. **Wait for propagation (10–30 minutes).** Cloudflare will email you when the domain is active. You can check status at https://dash.cloudflare.com → your domain → **Overview** tab.

4. **Connect the domain to your Pages project:**
   - Cloudflare dashboard → **Workers & Pages** → `wordforge` project
   - **Custom Domains** tab → **Set up a custom domain**
   - Enter `wordforge.in`
   - Click **Continue** → **Activate Domain**
   - Repeat for `www.wordforge.in`

5. **Wait 10–15 minutes** for HTTPS certificate to provision. Your site will be live at:
   - https://wordforge.in ← your production URL
   - https://www.wordforge.in ← redirects to above
   - https://wordforge.pages.dev ← staging URL (keep for testing)

---

## STEP 4: Fix the pages.dev Duplicate Content Issue (2 minutes)

Your site is now accessible from BOTH `wordforge.in` AND `wordforge.pages.dev`.
Google penalizes duplicate content. The `public/_headers` file in your code
already handles this, but let's verify it's working:

1. Open https://wordforge.pages.dev in Chrome
2. Right-click → **Inspect** → **Network** tab
3. Reload the page
4. Click on the first request (the HTML document)
5. Check the **Response Headers** for `X-Robots-Tag: noindex, nofollow`

   - ✅ If you see `X-Robots-Tag: noindex, nofollow` → you're done
   - ❌ If you don't see it → make sure `_headers` is in your `public/` folder and rebuild

6. Repeat for https://wordforge.in — you should NOT see the `X-Robots-Tag` header here.

---

## STEP 5: Submit to Google Search Console (5 minutes)

1. Go to https://search.google.com/search-console
2. Sign in with your Google account
3. Click **Add property** → **Domain** → enter `wordforge.in`
4. Google gives you a **TXT record** to add to your DNS
5. Go to Cloudflare dashboard → your domain → **DNS** → **Records** → **Add record**
   - **Type:** TXT
   - **Name:** `@`
   - **Content:** (paste the Google verification code)
   - **Save**
6. Back in Search Console, click **Verify** (may take 5–10 minutes)
7. **Submit your sitemap:**
   - Left sidebar → **Sitemaps**
   - Enter `sitemap.xml`
   - Click **Submit**

### ⚠️ CRITICAL: Set Geographic Target (because of .in domain)

Since `wordforge.in` uses a country-code TLD (`.in` = India), Google will default
to showing your site primarily in `google.co.in` (India). This means lower US
traffic and 5–10× lower AdSense CPM. To override this:

1. In Google Search Console → **Settings** (left sidebar, bottom)
2. **International Targeting** → **Country** tab
3. Set the country to **"Unlisted"** (removes India geolocation) OR
   **"United States"** (explicitly targets US for higher AdSense CPM)
4. Click **Save**

**This step is non-negotiable for .in domains.** Without it, your site will rank
well in India but poorly in the US — directly hurting your revenue.

8. **Request indexing for your homepage:**
   - Left sidebar → **URL Inspection**
   - Enter `https://wordforge.in`
   - Click **Request Indexing**
   - Repeat for each of your main pages: `/unscramble`, `/word-finder`, `/blog`, etc.

---

## STEP 6: Submit to Bing Webmaster Tools (3 minutes)

Bing powers DuckDuckGo, Yahoo, and several AI search engines — worth the 3 minutes.

1. Go to https://www.bing.com/webmasters
2. Sign in with your Google account → **Import from Google Search Console**
3. Select `wordforge.in` → import
4. Submit your sitemap: `https://wordforge.in/sitemap.xml`
5. **Also set geographic target**: Settings → Site Settings → Country/Region →
   set to **"United States"** or **"All Countries"**

---

## STEP 7: Set Up Google Analytics (5 minutes)

1. Go to https://analytics.google.com
2. Create a new property:
   - **Account name:** WordForge
   - **Property name:** WordForge
   - **Reporting time zone:** United States (or your choice)
   - **Currency:** USD
3. **Create a data stream:** Web → enter `https://wordforge.in`
4. Copy your **Measurement ID** (looks like `G-XXXXXXXXXX`)
5. Edit `src/app/layout.tsx` in your code:
   ```typescript
   const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; // ← paste your real ID here
   ```
6. Commit and push to GitHub:
   ```bash
   git add src/app/layout.tsx
   git commit -m "Add Google Analytics tracking ID"
   git push
   ```
7. Cloudflare Pages auto-rebuilds and deploys in ~2 minutes
8. Verify in Google Analytics → **Realtime** → you should see 1 user (yourself)

---

## STEP 8: Wait for Traffic (4–6 months)

This is the hardest part. Google takes 4–6 months to rank a new domain. During
this time:

- **Month 1–2:** Google is crawling. You'll see 0–10 daily visitors. Normal.
- **Month 3–4:** Rankings start to appear for long-tail keywords. 10–50 daily visitors.
- **Month 5–6:** Traffic climbs if your SEO and content are solid. 50–200 daily visitors.
- **Month 6+:** Apply for AdSense once you have 10+ daily users consistently.

### What to do while waiting

Follow the **GROWTH_PLAN.md**:
- Publish 2 blog articles per week
- Answer 5 Quora questions per week about word games (link to your tools)
- Post on Reddit (r/scrabble, r/wordle, r/wordswithfriends) — contribute first, mention your tool sparingly
- Share Wordle solves and Scrabble wins on Twitter/X

---

## STEP 9: Apply for Google AdSense (Month 6+)

**Do NOT apply before you have 10+ daily users consistently.** Applying with zero
traffic = automatic rejection.

1. Go to https://adsense.google.com/start/
2. Sign in with your Google account
3. Add your site: `wordforge.in`
4. Google gives you an AdSense code snippet — but you already have it in your
   `layout.tsx`. Just replace the placeholder publisher ID:
   ```typescript
   const ADSENSE_CLIENT = "ca-pub-XXXXXXXXXXXXXXXX"; // ← your real ID from AdSense
   ```
5. Update `public/ads.txt` with the same publisher ID:
   ```
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```
6. Commit and push to GitHub
7. Back in AdSense, click **Request Review**
8. Wait 3–14 days for review

### If approved:
- Turn on **Auto Ads** in the AdSense dashboard
- AdSense will automatically place ads in the reserved `AdSlot` containers
- Revenue appears in your dashboard, updated daily

### If rejected:
- Read the rejection reason carefully
- Common issues: not enough content, missing legal pages (you have all 5 — good), policy violations
- Fix the issues, wait 2 weeks, reapply
- Most sites get approved on the 2nd or 3rd attempt

---

## How to Deploy Updates

Every time you change code and push to GitHub:

```bash
git add .
git commit -m "Description of your change"
git push
```

Cloudflare Pages auto-detects the push, rebuilds, and deploys in ~2 minutes.
Live in seconds. No manual steps needed.

---

## Alternative: Manual Deploy with Wrangler CLI

If you prefer not to use GitHub integration, you can deploy directly from your
computer:

```bash
# One-time setup: install Wrangler and log in
npm install -g wrangler
wrangler login   # opens browser to authenticate with Cloudflare

# Deploy (run this every time you want to push updates)
npm run deploy
```

This runs `next build` and uploads the `out/` directory to Cloudflare Pages.

---

## Troubleshooting

### Build fails on Cloudflare
- Check that `NODE_VERSION=20` is set in Environment Variables
- Check the build logs for specific errors
- Common fix: delete `node_modules` and `package-lock.json`, run `npm install`, push again

### Domain not connecting
- Verify nameservers are updated at GoDaddy (can take up to 24 hours)
- Check https://dnschecker.org for `wordforge.in` — should show Cloudflare nameservers
- Make sure DNS records exist for `@` (root) and `www`

### Site loads but tools don't work
- The dictionary file (`/data/word-index.json`, 8.6MB) may be slow on first load
- Check browser console (F12) for errors
- Verify the file exists at https://wordforge.in/data/word-index.json

### AdSense ads not showing
- Verify `ads.txt` is reachable at https://wordforge.in/ads.txt
- Verify publisher ID in `layout.tsx` matches `ads.txt`
- Wait 24–48 hours after AdSense approval for ads to start serving

### Sitemap not indexing
- Manually submit it in Google Search Console → Sitemaps
- Use URL Inspection on individual pages → Request Indexing

---

## Cost Summary

| Item | Cost |
|------|------|
| Domain `wordforge.in` (Year 1) | ₹99 |
| Domain renewal (Year 2+) | ₹899/year |
| Cloudflare Pages (free tier) | ₹0 (up to 100K requests/day) |
| Google Analytics | ₹0 |
| Google Search Console | ₹0 |
| Bing Webmaster Tools | ₹0 |
| Google AdSense | ₹0 (they pay YOU) |
| **Total Year 1 cost** | **₹99** |

If you hit 100K daily pageviews, upgrade to Cloudflare Pro ($20/month) —
that's a great problem to have.

---

## Quick Reference: File Locations

| What | Where |
|------|-------|
| Domain configuration | `src/app/layout.tsx` → `SITE_URL` |
| AdSense publisher ID | `src/app/layout.tsx` → `ADSENSE_CLIENT` |
| Google Analytics ID | `src/app/layout.tsx` → `GA_MEASUREMENT_ID` |
| Search Console verification | `src/app/layout.tsx` → `metadata.verification` |
| Sitemap configuration | `src/app/sitemap.ts` |
| robots.txt | `public/robots.txt` |
| ads.txt | `public/ads.txt` |
| Cloudflare _headers | `public/_headers` |
| Build output (for deploy) | `out/` directory (generated by `npm run build`) |
| Deploy script | `deploy.sh` (run with `./deploy.sh`) |
