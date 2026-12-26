#!/usr/bin/env bash
# Shared local and Cloudflare Pages release gate.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."

case "$(node --version)" in
  v24.*) ;;
  *) echo "WordForge releases require Node.js 24." >&2; exit 1 ;;
esac

npm run lint
npm run build:export

required=(
  index.html unscramble/index.html word-finder/index.html
  anagram-solver/index.html wordle-helper/index.html scrabble-score/index.html
  word-counter/index.html jumble-solver/index.html blog/index.html
  about/index.html contact/index.html privacy/index.html terms/index.html dmca/index.html
  practice/index.html store/index.html word-ladder/index.html
  robots.txt ads.txt _headers favicon.svg data/word-index.json sitemap.xml
)
missing=0
for file in "${required[@]}"; do
  if [[ ! -f "out/$file" || ! -s "out/$file" ]]; then
    echo "Required export file is missing or empty: out/$file" >&2
    missing=1
  fi
done
(( missing == 0 )) || exit 1

# Count NUL-separated paths so an unusual filename cannot inflate the count.
file_count=$(find out -type f -print0 | tr -cd "\000" | wc -c)
if (( file_count > 20000 )); then
  echo "$file_count export files exceed the Cloudflare Pages Free limit of 20,000." >&2
  exit 1
fi

npm run check:export
echo "WordForge release checks passed ($((file_count)) export files)."
