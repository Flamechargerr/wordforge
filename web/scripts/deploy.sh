#!/usr/bin/env bash
#
# WordForge — One-command deploy to Cloudflare Pages
#
# This script:
#   1. Verifies you have the required tools (Node.js, npm)
#   2. Installs the Wrangler CLI (Cloudflare's deploy tool)
#   3. Builds the static site (generates ./out directory)
#   4. Deploys to Cloudflare Pages
#
# Before running this for the FIRST time, you need to:
#   1. Create a free Cloudflare account at https://dash.cloudflare.com/sign-up
#   2. Run `npx wrangler login` once (opens browser to authenticate)
#
# After that, just run this script every time you want to deploy updates.
#
set -e
cd "$(dirname "${BASH_SOURCE[0]}")/../.."

echo "🚀 WordForge Deploy Script"
echo "=========================="
echo ""

# Step 1: Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is not installed."
  echo "   Install it from https://nodejs.org/ (LTS version recommended)"
  exit 1
fi
echo "✅ Node.js $(node --version) found"

# Step 2: Check npm
if ! command -v npm &> /dev/null; then
  echo "❌ npm is not installed."
  exit 1
fi
echo "✅ npm $(npm --version) found"
echo ""

# Step 3: Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
  echo "✅ Dependencies installed"
  echo ""
fi

# Step 4: Install Wrangler CLI if not present
if ! command -v wrangler &> /dev/null && ! npx wrangler --version &> /dev/null 2>&1; then
  echo "📦 Installing Wrangler CLI (Cloudflare's deploy tool)..."
  npm install -g wrangler
  echo "✅ Wrangler installed"
  echo ""
fi

# Step 5: Check if logged in to Cloudflare
echo "🔐 Checking Cloudflare authentication..."
if ! npx wrangler whoami &> /dev/null 2>&1; then
  echo ""
  echo "❌ You are not logged in to Cloudflare."
  echo ""
  echo "   Run this command first:"
  echo "   npx wrangler login"
  echo ""
  echo "   Your browser will open — sign in with your Cloudflare account."
  echo "   Then run this deploy script again."
  exit 1
fi
echo "✅ Logged in to Cloudflare"
echo ""

# Step 6: Build the static site
echo "🔨 Building static site (this takes ~30 seconds)..."
npm run build
echo "✅ Build complete — ./out directory ready"
echo ""

# Step 7: Deploy
echo "🚀 Deploying to Cloudflare Pages..."
echo ""
npx wrangler pages deploy out --project-name wordforge
echo ""
echo "=========================="
echo "🎉 DEPLOYED!"
echo ""
echo "Your site is now live at:"
echo "  https://wordforge.pages.dev"
echo ""
echo "NEXT STEPS:"
echo "  1. Connect your custom domain (wordforge.in) in the Cloudflare dashboard:"
echo "     Workers & Pages → wordforge → Custom Domains → Set up"
echo ""
echo "  2. Submit your sitemap to Google Search Console:"
echo "     https://search.google.com/search-console"
echo "     Add wordforge.in → verify → submit sitemap.xml"
echo ""
echo "  3. ⚠️ CRITICAL: Set geographic target to US (because of .in domain):"
echo "     Search Console → Settings → International Targeting → Country → Unlisted"
echo ""
echo "  4. Submit to Bing Webmaster Tools:"
echo "     https://www.bing.com/webmasters"
echo ""
echo "=========================="
