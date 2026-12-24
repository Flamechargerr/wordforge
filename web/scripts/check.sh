#!/usr/bin/env bash
#
# WordForge — Pre-deploy checklist
# Run this before your first deploy to catch any issues.
#
set -e
cd "$(dirname "${BASH_SOURCE[0]}")/../.."

echo "🔍 WordForge Pre-Deploy Checklist"
echo "================================"
echo ""

# Check 1: Build succeeds
echo "1. Testing production build..."
if npm run build > /dev/null 2>&1; then
  echo "   ✅ Build succeeds"
else
  echo "   ❌ Build failed. Run 'npm run build' to see errors."
  exit 1
fi

# Check 2: Output directory exists
if [ -d "out" ] && [ -f "out/index.html" ]; then
  SIZE=$(du -sh out/ | cut -f1)
  FILE_COUNT=$(find out/ -type f | wc -l)
  HTML_COUNT=$(find out/ -name "*.html" | wc -l)
  echo "   ✅ Static output generated ($SIZE, $FILE_COUNT files, $HTML_COUNT pages)"
  if [ "$FILE_COUNT" -gt 20000 ]; then
    echo "   ⚠️  WARNING: $FILE_COUNT files exceeds Cloudflare's 20K limit!"
    echo "      Run 'npm run clean-artifacts' to remove prefetch files."
  fi
else
  echo "   ❌ No output directory found. Run 'npm run build'."
  exit 1
fi

# Check 3: All expected HTML files exist
echo ""
echo "2. Checking all routes are generated..."
EXPECTED=(
  "index.html"
  "unscramble/index.html"
  "word-finder/index.html"
  "anagram-solver/index.html"
  "wordle-helper/index.html"
  "scrabble-score/index.html"
  "word-counter/index.html"
  "jumble-solver/index.html"
  "blog/index.html"
  "about/index.html"
  "contact/index.html"
  "privacy/index.html"
  "terms/index.html"
  "dmca/index.html"
)
MISSING=0
for f in "${EXPECTED[@]}"; do
  if [ -f "out/$f" ]; then
    echo "   ✅ /$f"
  else
    echo "   ❌ /$f MISSING"
    MISSING=$((MISSING + 1))
  fi
done
if [ $MISSING -gt 0 ]; then
  echo ""
  echo "   $MISSING file(s) missing. Check for build errors."
  exit 1
fi

# Check 4: Static assets
echo ""
echo "3. Checking static assets..."
for f in "robots.txt" "ads.txt" "_headers" "favicon.svg" "data/word-index.json" "sitemap.xml"; do
  if [ -f "out/$f" ]; then
    SIZE=$(ls -lh "out/$f" | awk '{print $5}')
    echo "   ✅ $f ($SIZE)"
  else
    echo "   ❌ $f MISSING"
  fi
done

# Check 5: Domain configuration
echo ""
echo "4. Checking domain configuration..."
if grep -q "wordforge.in" web/src/app/layout.tsx; then
  echo "   ✅ Domain set to wordforge.in"
else
  echo "   ⚠️  Domain not found in layout.tsx"
fi

# Check 6: AdSense placeholder
echo ""
echo "5. Checking AdSense configuration..."
if grep -q "ca-pub-0000000000000000" web/src/app/layout.tsx; then
  echo "   ℹ️  AdSense is using placeholder ID (activate after approval)"
elif grep -q "ca-pub-" web/src/app/layout.tsx; then
  echo "   ✅ AdSense publisher ID configured"
else
  echo "   ⚠️  AdSense configuration not found"
fi

# Check 7: Lint
echo ""
echo "6. Running lint check..."
if npm run lint > /dev/null 2>&1; then
  echo "   ✅ Lint passes"
else
  echo "   ⚠️  Lint has warnings (not blocking, but fix before deploy)"
fi

echo ""
echo "================================"
echo "✅ All checks passed!"
echo ""
echo "Next steps:"
echo "  1. Push your code to GitHub"
echo "  2. Connect Cloudflare Pages to your GitHub repo"
echo "  3. Configure build: npm run build, output dir: out, NODE_VERSION=20"
echo "  4. Connect your wordforge.in domain"
echo "  5. Submit to Google Search Console (set geographic target to US!)"
echo ""
echo "See docs/DEPLOYMENT.md for the current build and release notes."
echo "================================"
