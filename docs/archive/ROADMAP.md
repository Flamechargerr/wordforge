# WordForge — Roadmap & Future Improvements

20 future features, AI integrations, and engagement/revenue levers to take
WordForge from launch to category leader.

---

## Tier 1: High-Impact, Low-Effort (Ship in Month 1–2)

### 1. Word of the Day
Show a daily featured word with its definition, Scrabble score, etymology,
and an example sentence. Drives daily return visits and gives Google fresh
content to crawl.

### 2. Recent Searches (Anonymous)
Show a live feed of recent anonymous searches ("156 people searched
'unscramble listen' today"). Creates social proof and FOMO. Stored
client-side only (last 10 searches per browser).

### 3. Browser Extension (Chrome/Firefox)
A lightweight extension that adds a "Unscramble with WordForge" button to
any text selection on any webpage. Useful for online Scrabble/WWF players.
Distributes WordForge beyond the website.

### 4. PWA (Progressive Web App)
Add a service worker + manifest so users can "Add to Home Screen" on mobile.
Enables true offline support (the dictionary is already cached client-side).
Notification API could push "Word of the Day".

### 5. Keyboard Shortcuts
- `/` focuses the unscrambler input
- `Cmd/Ctrl+K` opens a command palette to jump between tools
- `Esc` clears the current search
- Arrow keys navigate results

### 6. Share Results
"Share" button on results that copies a formatted summary to clipboard:
"Found 156 words from LISTEN on @wordforge — best: TINSEL (6 pts)"

---

## Tier 2: SEO & Content Expansion (Month 2–3)

### 7. Programmatic SEO Pages
Generate 1,200+ static pages:
- `/unscramble/[word]` — for top 1,000 searched words
- `/words-starting-with/[letter]` — 26 pages
- `/letter-words/[n]/[letter]` — 26×7 = 182 pages
- `/words-ending-with/[suffix]` — 30 pages
- `/anagrams/[word]` — for top 500 words

Each page has unique content, FAQs, and internal links.

### 8. Blog (15+ Articles)
Publish strategy guides:
- "How to Unscramble Words: A Complete Strategy Guide"
- "The 10 Highest-Scoring Scrabble Words You Should Know"
- "Wordle Strategy: The Best Starting Words and Why"
- "Two-Letter Scrabble Words: The Complete List"
- "Words With Friends vs Scrabble: What's the Difference?"
- "How to Solve Anagram Puzzles: Tips and Techniques"
- "Q Without U Words for Scrabble"
- "Vowel-Heavy Words for Scrabble and WWF"
- "Bingo Stems: The 6-Letter Combos That Win Games"
- "Wordle Hard Mode Strategy"

### 9. Multi-Language Support
Add `/es/`, `/fr/`, `/de/` versions targeting non-English word games:
- Spanish Scrabble (FISE)
- French Scrabble (ODS)
- German Scrabble (Duden)
Each language has its own dictionary and 200+ pSEO pages.

### 10. Multiple Dictionaries
Let users switch between:
- Scrabble TWL (Tournament Word List, US)
- Scrabble CSW (Collins Scrabble Words, International)
- SOWPODS (older international list)
- ENABLE (Words With Friends)
- OSPD (Official Scrabble Players Dictionary)

---

## Tier 3: AI-Powered Features (Month 3–6)

### 11. AI Word Definitions
On any word tile click, show a tooltip with an AI-generated definition,
etymology, and example sentence. Powered by a small LLM call (cached).
Differentiates from competitors who only show the word + score.

### 12. AI Strategy Coach
For Scrabble/WWF: after the user enters their rack + board state, an AI
suggests the optimal play with reasoning ("Play QUIXOTRY on the triple
word score for 82 points — it uses your Q and X efficiently").

### 13. AI Wordle Solver
Beyond the current frequency-based ranking, use an LLM to suggest guesses
that consider common English word patterns (e.g., avoiding obscure words
that are unlikely to be Wordle answers).

### 14. Smart Anagram Generator
Given any phrase (not just a single word), generate multi-word anagrams:
"Clint Eastwood" → "Old West Action". Useful for puzzles and naming.

### 15. Vocabulary Builder
Track words the user has looked up, then quiz them on those words later
(spaced repetition). Email or push notification daily with a new word
to learn.

---

## Tier 4: Engagement & Retention (Month 6+)

### 16. User Accounts (Optional, Premium)
Allow users to create accounts to:
- Save favorite words
- Track search history
- Build custom word lists
- Sync across devices
Premium tier ($3/month) for these features.

### 17. Daily Challenges
- "Unscramble this 7-letter word in under 10 seconds"
- "Find 5 words worth 20+ points from these letters"
- "Solve today's Wordle in 3 guesses"
Leaderboard for top performers. Drives daily engagement.

### 18. Multiplayer Word Games
Real-time head-to-head word unscrambling races using WebSockets. Two
players see the same letters, first to find 10 valid words wins.

### 19. Custom Word Lists
Users create and share word lists ("My Scrabble practice list",
"5-letter words with Q"). Lists are public and indexable for SEO.

### 20. API Access
Offer a free API (`/api/solve?letters=listen`) with rate limiting.
Premium API ($10/month) for higher limits. Useful for developers building
word-game apps, bots, or browser extensions.

---

## Revenue Optimization Levers

### AdSense Revenue Increase
- **Above-the-fold ad**: highest CPM placement, but keep it non-intrusive
- **Sticky sidebar ad** on desktop: visible while scrolling through results
- **Interstitial ad** between tool uses (limit to 1 per session to avoid churn)
- **Native ads** in the blog section (look like content, higher CTR)
- Target US audience explicitly (5–10× higher CPM than other regions)

### Premium Tier ($3/month)
- Ad-free experience
- Advanced filters (regex, letter position constraints)
- Unlimited search history
- Custom word lists with cloud sync
- Priority support
- Early access to new features

### Affiliate Revenue
- Amazon affiliate links to Scrabble boards, dictionaries, word-game books
- "Best Scrabble sets" comparison page
- "Top 10 word game apps" review page

### Direct Sponsorships
Once you have 50K+ monthly visitors, word-game publishers (Scrabble GO,
Wordscapes, Wordle alternatives) may sponsor content or tool placement.

---

## Engagement Levers

### Streaks
Track consecutive days the user visits. Show a flame icon next to their
streak count. Resets if they miss a day. (Duolingo-style.)

### Achievements
Badges for milestones: "First search", "Found 100 words", "Solved Wordle
in 3 guesses", "30-day streak". Displayed in profile.

### Social Sharing
"Share your Wordle solve" generates a shareable image (no spoiler text).
Drives viral growth via Twitter/WhatsApp.

### Email Newsletter
"Weekly Word Tips" email with:
- Word of the week + its strategic value in Scrabble
- New blog articles
- Wordle strategy insights
Builds an owned audience not dependent on Google.

---

## SEO Improvement Levers

### Internal Linking
Every blog article links to:
- The homepage tool
- 2–3 other related blog articles
- 1–2 pSEO pages (`/unscramble/[word]`)

Every pSEO page links to:
- The homepage tool
- 1 related blog article
- 2 neighboring pSEO pages (`/unscramble/[adjacent-word]`)

### Content Refresh
Update top-performing blog articles every 3 months with new examples,
updated screenshots, and current data. Google rewards freshness.

### Backlink Outreach
- Reach out to 5 word-game blogs per month for guest posts
- Offer to be quoted as a "word game expert" in journalist queries
  (HARO, Connectively)
- Create free tools that other sites embed (with backlink)

### Featured Snippets
Format FAQ answers as concise 40–60 word paragraphs (Google's preferred
snippet length). Currently some answers are longer — consider splitting
into "TL;DR" + detailed explanation.

### Schema Markup Expansion
- Add `HowTo` schema to the "How to Use WordForge" section
- Add `Article` schema to blog posts
- Add `BreadcrumbList` schema to all pages
- Add `SoftwareApplication` schema with ratings

---

## Retention Levers

### Onboarding
First-time visitors see a 3-step tooltip tour:
1. "Type your letters here"
2. "Click any word to copy it"
3. "Try the Wordle Helper for live hints"

### Personalization
Remember the user's last 5 searches. Show "Recent searches" chips above
the input for one-click re-running.

### Notifications
- Browser push: "Your Word of the Day is ready"
- Email: "You haven't visited in 3 days — here's what you missed"
- In-app: "New feature: Try the Anagram Solver!"

### Performance
Keep LCP under 1.5s and INP under 100ms forever. Speed is a ranking
factor AND a retention factor. Users abandon slow sites within 3 seconds.

---

## Priority Order (Recommended Implementation Sequence)

**Month 1–2 (Launch + Stabilize):**
1. PWA support (#4) — easy, big UX win
2. Keyboard shortcuts (#5) — easy, power users love it
3. Word of the Day (#1) — drives return visits
4. Blog articles (#8) — SEO foundation

**Month 3–4 (SEO Explosion):**
5. Programmatic SEO pages (#7) — biggest traffic lever
6. Multiple dictionaries (#10) — appeals to international Scrabble players
7. Multi-language (#9) — Spanish/French/German markets

**Month 5–6 (AI Differentiation):**
8. AI Word Definitions (#11) — unique vs competitors
9. AI Wordle Solver (#13) — better than frequency-only ranking
10. Smart Anagram Generator (#14) — viral potential

**Month 7–12 (Engagement + Revenue):**
11. User accounts (#16) + Premium tier
12. Daily Challenges (#17)
13. API access (#20)
14. Browser extension (#3)

**Year 2+:**
15. Multiplayer games (#18)
16. Vocabulary builder (#15)
17. AI Strategy Coach (#12)
18. Custom word lists (#19)

---

## North Star Metric

**Weekly Active Solvers (WAS)** — number of unique users who run at least
one search per week.

Everything in this roadmap should be evaluated against: "Does this increase
WAS?" If not, deprioritize.

Target trajectory:
- Month 3: 100 WAS
- Month 6: 1,000 WAS
- Month 12: 10,000 WAS
- Month 24: 50,000 WAS
