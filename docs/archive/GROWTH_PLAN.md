# WordForge — Growth Plan

A 90-day roadmap to take WordForge from launch to first AdSense revenue,
following the CompileFuture micro-tool strategy.

---

## Phase 1: 30-Day Launch (Weeks 1–4)

### Week 1 — Foundation & Launch
- [ ] **Day 1–2**: Deploy to Cloudflare Pages (see DEPLOYMENT.md)
- [ ] **Day 3**: Buy `.com` domain with "word" or "unscramble" in the name
  - Use Instant Domain Search (https://instantdomainsearch.com)
  - Avoid hyphens; prefer `.com` over `.io`/`.app` for SEO
- [ ] **Day 4**: Connect custom domain + configure `_headers` for noindex on pages.dev
- [ ] **Day 5**: Submit to Google Search Console + Bing Webmaster Tools
- [ ] **Day 6**: Verify sitemap.xml is reachable + request indexing on homepage
- [ ] **Day 7**: Set up Google Analytics 4 (GA4) and verify events firing

### Week 2 — Initial Content Push
- [ ] Write and publish 3 blog articles (see strategy below)
- [ ] Add internal links from blog articles back to the homepage tool
- [ ] Create a "Word of the Day" section (optional, drives daily return visits)
- [ ] Submit the site to niche directories:
  - https://www.producthunt.com (launch post)
  - https://alternativeto.net
  - Word-game subreddits wiki pages

### Week 3 — Social & Community
- [ ] Post on Reddit (see Reddit Strategy below)
- [ ] Answer 10 Quora questions about word games (see Quora Strategy)
- [ ] Share on Twitter/X with screenshots of the solver in action
- [ ] Pin to Pinterest (see Pinterest Strategy)

### Week 4 — Measurement & Iteration
- [ ] Check Google Search Console for first impressions (likely 0–50)
- [ ] Check GA4 for traffic sources
- [ ] Fix any Lighthouse issues (target 95+ on all metrics)
- [ ] A/B test the hero copy ("Word Unscrambler" vs "Unscramble Words")
- [ ] Add 2 more blog articles
- [ ] Apply for AdSense IF traffic is 10+ daily users (otherwise wait)

---

## Phase 2: 90-Day SEO Sprint (Weeks 5–12)

### Month 2 — Long-Tail Content
Goal: Build topical authority around word-game keywords.

**Blog articles to publish (2 per week):**
1. "How to Unscramble Words: A Complete Strategy Guide"
2. "The 10 Highest-Scoring Scrabble Words You Should Know"
3. "Wordle Strategy: The Best Starting Words and Why"
4. "Two-Letter Scrabble Words: The Complete List"
5. "Words With Friends vs Scrabble: What's the Difference?"
6. "How to Solve Anagram Puzzles: Tips and Techniques"
7. "The Ultimate Scrabble Cheat Sheet: Q Without U Words"
8. "Vowel-Heavy Words for Scrabble and WWF"

**Each article should:**
- Be 1,500–2,500 words
- Include internal links to the relevant tool
- Have a unique meta description
- Include 3–5 FAQ entries with JSON-LD schema
- Have 2–3 internal links to other articles

### Month 3 — Programmatic SEO
Build pSEO pages (the next iteration of WordForge):
- `/unscramble/[word]` — 1,000 pages for top searched words
- `/words-starting-with/[letter]` — 26 pages
- `/letter-words/[n]/[letter]` — 26×7 = 182 pages
- `/words-ending-with/[suffix]` — 30 pages

This creates 1,200+ indexable pages with unique content, dramatically
expanding the keyword surface area.

### Backlink Strategy
- Reach out to 20 word-game blogs for guest posts
- Submit to 10 "best free tools" listicles
- Create a free embeddable widget (e.g., "Word of the Day" for other sites
  to embed, with a backlink to WordForge)
- Answer on Stack Exchange (Board Games, English Language) when relevant

---

## Phase 3: Channel-Specific Strategies

### Reddit Strategy
**Subreddits to engage with (do NOT spam — contribute first):**
- r/scrabble (185K members)
- r/wordle (45K members)
- r/wordswithfriends (35K members)
- r/crossword (90K members)
- r/EnglishLearning (500K members)
- r/logophilia (word lovers, 80K members)

**Approach:**
1. Spend 2 weeks upvoting, commenting, and answering questions WITHOUT
   mentioning WordForge.
2. After building karma, post: "I built a free word unscrambler that's
   faster than the alternatives — would love feedback" with a screenshot.
3. Answer questions like "what words can I make from these letters?" by
   linking to WordForge results pages.
4. NEVER post the same link more than once per subreddit per month.

### Quora Strategy
**Search for questions like:**
- "What words can you make from the letters...?"
- "How do I unscramble words?"
- "What's the best Scrabble word finder?"
- "How to win at Words With Friends?"
- "What are some good Wordle starting words?"

**Answer format:**
1. Write a genuinely helpful 200–400 word answer.
2. Mention WordForge as "a free tool I built" near the end.
3. Link to the relevant section (`/#unscrambler`, `/#wordle`, etc.).
4. Aim for 5–10 answers per week. Quora answers rank on Google and bring
   long-tail traffic for years.

### Twitter / X Strategy
- Share a "Word of the Day" with its Scrabble score
- Post screenshots of impressive Wordle solves using the helper
- Thread: "I built 5 word tools in one — here's how each works" (1 tool per tweet)
- Engage with Scrabble/Wordle influencer accounts
- Use hashtags: #Scrabble #Wordle #WordsWithFriends #WordGames

### Pinterest Strategy
Pinterest drives surprising traffic for word-game content. Create pins:
- "Free Word Unscrambler — Try It Now" (with a screenshot)
- "Wordle Starting Words That Actually Work" (infographic)
- "Two-Letter Scrabble Words Cheat Sheet" (visual list)
- "Highest-Scoring Scrabble Words" (visual list)

Use Canva to create 1000×1500px pins. Pin to relevant boards. Pinterest
has a 6-month payoff window but compounds.

### YouTube Shorts Strategy
- 30-second screen recordings of the solver in action
- "Watch me unscramble LISTEN into 156 words in 0.1 seconds"
- "Best Wordle starting word, ranked by data"
- "QUIZ = 22 points. Can you beat that with 4 letters?"
- Post 2–3 shorts per week. Link to WordForge in description + pinned comment.

---

## Phase 4: AdSense Revenue Optimization (Month 4+)

Once AdSense is approved:

### Ad Placement Optimization
- 1 ad above the fold (after hero, before tools) — highest CPM
- 1 ad mid-content (in the SEO content section)
- 1 ad above the footer
- Never more than 3 ad units per page (per AdSense best practices)
- Use "Auto Ads" initially, then manually optimize after 30 days of data

### US Traffic Targeting
- US CPM is 5–10× higher than India CPM
- **CRITICAL for .in domain**: Set Google Search Console → Settings → International Targeting → Country to "Unlisted" or "United States". Without this, Google geolocates .in domains to India and you lose US traffic.
- All content should use US English ("color" not "colour", "neighbor" not "neighbour")
- Reference US Scrabble tournaments (NSC, NASPA)
- Time social posts for US time zones (EST morning, PST evening)
- Also set Bing Webmaster → Site Settings → Country/Region to "United States" or "All Countries"

### RPM Tracking
- Track Revenue Per Mille (RPM) per page in AdSense
- Pages with RPM > $5: promote more, internal-link from other pages
- Pages with RPM < $1: rewrite or de-emphasize
- Target: $8–15 RPM for US word-game traffic

---

## Phase 5: Scale (Year 2)

### Build More Tools
Per the CompileFuture strategy: build one micro-tool per month. After 12
months, you have 12 live tools. Even if only 1–2 go viral, that's passive
income.

Suggested next tools (word-game niche):
1. **Crossword Solver** — pattern + clue search
2. **Anagram Generator** — create anagrams from any text
3. **Scrabble Dictionary** — searchable TWL/CSW word list
4. **Word Counter** — count words, characters, sentences
5. **Rhyme Finder** — find rhyming words for poetry/songwriting
6. **Synonym Finder** — find synonyms and antonyms
7. **Word Length Calculator** — count letters in any text

Each tool gets its own domain OR lives on a subpage of WordForge.
Cross-link them aggressively.

### Premium Tier (Optional, Year 2+)
Once you have 50K+ monthly visitors:
- Free: basic tools with ads
- Premium ($3/month): ad-free, advanced filters, history, dark mode persistence
- Realistic conversion: 0.5–1% of users → $1,500–$3,000/month on 50K users

---

## Key Metrics to Track

| Metric | Target (3 months) | Target (6 months) | Target (12 months) |
|--------|-------------------|-------------------|---------------------|
| Daily visitors | 50 | 500 | 2,000+ |
| Google ranking for "word unscrambler" | Top 50 | Top 20 | Top 10 |
| Indexed pages | 10 | 200 | 1,200+ |
| AdSense revenue | $0 (no traffic) | $50–$200/month | $500–$2,000/month |
| Backlinks | 5 | 30 | 100+ |
| Domain Authority | 5 | 15 | 25+ |

---

## Reality Check

The CompileFuture author claims ₹4 lakh/month (~$4,800/month) after 2 years
of building one tool per month. This is achievable but not guaranteed.

**Realistic expectations:**
- Months 1–3: Near-zero traffic. This is normal. Google is crawling.
- Months 4–6: First meaningful traffic (10–100 daily users) if SEO is solid.
- Months 6–12: Traffic climbs if you keep publishing content.
- Year 2: Compounding effect. Best tools grow exponentially.

**The bottleneck is patience, not skill.** Most people quit in month 3 when
traffic is zero. The ones who win are the ones who keep building.
