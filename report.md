# Conduence SEO, AEO and GEO audit report

**Date:** 14 December 2026
**Scope:** `conduence.xyz` (this repo, commit `e965d65`) and `app.conduence.xyz` (separate repo, checked from outside only)
**Method:** I read the codebase and checked the live site with Googlebot and AI-crawler user agents. I also checked DNS records, ran Lighthouse 12 locally against production, and went through the Search Console "Why pages aren't indexed" screenshot.
**What this is:** a verification report. No code, DNS or hosting was changed. Every finding below lists the files, the root cause and the proposed fix.

---

## 1. Summary

The marketing site is in much better shape than both audits suggest. The SEOptimer report (11 Dec) describes an older build. Its old title, missing H2s, 22 crawlable words and "toship" typo are not what production serves today. The sitemap, robots.txt, canonicals, metadata, JSON-LD and llms.txt are all live and valid.

The real problems are these:

| # | Problem | Impact | Where it is fixed |
|---|---|---|---|
| 1 | **`app.conduence.xyz` is fully indexable.** It has no robots.txt. `/`, `/desk`, `/agents` and `/auth/login` are empty shells with 1 word of text, the same title ("Conduence") and the same description, and no canonical or noindex. | Probably causes most of the "Crawled – currently not indexed" and "Duplicate without user-selected canonical" rows, if Search Console uses a Domain property (the README says the domain was verified by DNS, so it does). | App repo |
| 2 | **Words run together in headings.** Line breaks are made with `<br/>` or block `<span>`s and no whitespace, so text extraction reads `Your edgeRunning onagents` (in the **H1**), `need toship`, `OS forAgents`, `the agentsNot against them`. | This is the real cause of the "toship" typo finding. The H1 and H2s read badly to crawlers and LLMs. | This repo, about 6 one-line edits |
| 3 | **Mobile performance is 66.** Total Blocking Time is 2,090 ms, about 70% hydration and framer-motion, about 30% Google Tag Manager plus **Google One Tap** (injected by GTM, 108 KB, errors with a 403 on every load). | Mobile ranking signal, INP. | GTM container + this repo |
| 4 | **The feature section is in the DOM twice.** The 7 features are rendered as mobile cards and again as the desktop carousel. The workflow SVG is also rendered twice (horizontal and vertical). | Duplicate text in the crawl, a larger DOM, more hydration work. | This repo |
| 5 | **Performance claims are unverified.** "850 ms", "1.3% divergence" and "70.5% lower cost" appear on the homepage, and no method is in this repo. The brief quotes "0.15% divergence", which does not match. | Trust and accuracy risk. AI engines quote numbers. | Product team |
| 6 | **The brief's positioning is ahead of the product.** "Perpetual futures" and "Unified MCP" are not supported by the code-checked content. Polymarket is the only venue today, and Hyperliquid appears only as a trigger source. | Putting these in titles or schema would be inaccurate. | Decision for the team |
| 7 | **7 of 10 Learn titles are over 60 characters.** They run 63–84 characters, so Google truncates them. | Lower click-through. | This repo |
| 8 | **`/docs` is a 153-word reading list** of 2 outbound links. The nav calls it "Docs", its H1 says "Docs", and its title says "Reading list". | Thin page with a mismatched intent. Likely "not indexed". | This repo |

---

## 2. The Search Console screenshot: "Why pages aren't indexed"

| Reason | Pages | Validation | Diagnosis | Action |
|---|---|---|---|---|
| **Page with redirect** | 3 | Failed | **Expected, not a bug.** Google lists URLs that redirect, and it indexes the target instead. "Validation failed" only means the URLs still redirect, which is correct. The live redirects are: `http://conduence.xyz/` → `https://conduence.xyz/` (308); `https://www.conduence.xyz/` → apex (301); `http://www.conduence.xyz/` → `https://www…` → apex (2 hops); `/learn/` → `/learn` and `/pricing/` → `/pricing` (308); `/login` → `app.conduence.xyz/auth/login` (307). | Click the row to see the 3 URLs. If they are any of the above, **ignore the row and do not validate again.** Only act if a URL in the **sitemap** redirects. None do today: all 15 sitemap URLs return 200. |
| **Duplicate without user-selected canonical** | 1 | Started | The URL has **no canonical tag** and Google picked another URL as canonical. Every marketing page here has a self-referencing canonical, so the URL is almost certainly **not** a marketing page. The most likely candidates: an `app.conduence.xyz` shell (`/`, `/desk` and `/agents` serve near-identical HTML with no canonical), or a text file (`/llms.txt`, `/llms-full.txt`, `/llm.txt`) that duplicates Learn content. | Click the row and inspect the URL. App URL → apply §6. `.txt` file → apply the `X-Robots-Tag: noindex` header in §5.6. |
| **Crawled – currently not indexed** | 13 | Started | The source is "Google systems": Google crawled the URLs and chose not to index them yet. Three causes stack up. **(a) Age:** the trend jumps at the far right, which matches commit `32fab1d` (Learn hub, 10 new URLs, content dated 2026-12-11). Pages 3 days old are often in this state. **(b) Authority:** domain strength 2 and 8 referring domains, so Google indexes cautiously. **(c) Thin or duplicate URLs:** app shells with 1 word, `/talk-to-founder` (99 words), `/docs` (153 words, all outbound), and `llms-full.txt` (35 KB repeating every Learn article). | 1. Noindex the app shells (§6). 2. Noindex the `.txt` files (§5.6). 3. Fix or merge `/docs` (§4.2). 4. Use URL Inspection → *Request indexing* for `/`, `/learn`, `/pricing`, `/learn/what-is-conduence` and `/learn/how-conduence-agents-trade` (about 10 requests a day). 5. Build backlinks (§10). 6. Wait 2–4 weeks before judging. |

**Sitemap "Couldn't fetch" (audit A2).** It could not be reproduced. The checks:

- `https://conduence.xyz/sitemap.xml` returns **200** with `Content-Type: application/xml` from Vercel (`X-Matched-Path: /sitemap.xml`). It is not caught by a frontend fallback.
- It returns 200 for Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended alike. No bot is blocked.
- The XML parses and uses the correct `sitemaps.org/schemas/sitemap/0.9` namespace. It lists 15 absolute HTTPS canonical URLs, none of which redirect, with real `lastmod` dates.
- `robots.txt` declares `Sitemap: https://conduence.xyz/sitemap.xml`.

"Couldn't fetch" is a known Search Console status for newly submitted sitemaps, and it often shows before the first read. **Action:** in Search Console → Sitemaps, remove any `www.` or `http://` variant and resubmit exactly `https://conduence.xyz/sitemap.xml`. Then check that "Last read" fills in. Do not add cache-busting query strings.

---

## 3. Audit findings verified against production

| ID | Reported | Status on 14 Dec | Notes |
|---|---|---|---|
| A1 | Duplicate DOM content | **Confirmed (partly)** | See §4.1. Features ×2 and diagram SVG ×2 are real. The duplicate nav links are mild: the mobile menu is `inert` and `aria-hidden` when closed. |
| A2 | Sitemap / indexing | **Sitemap OK. Indexing issues explained in §2** | |
| A3 | Thin app subdomain | **Confirmed** | See §6. |
| A4 | Diagram text leakage | **Partly fixed** | The SVGs are already `aria-hidden="true"` and an `sr-only` text version exists ([ConduenceProblemClient.tsx:530](src/components/landing/ConduenceProblemClient.tsx#L530)). The `<text>` labels are still in the HTML, twice. See §4.1. |
| A5 | "toship" typo | **Root cause found** | The source spelling is correct. Text extraction glues words together at line breaks. See §4.3. |
| B1 | Title 39 chars | **Stale, already fixed** | Live: `Conduence: AI Trading Agents for Prediction Markets` (51 chars). |
| B2 | Description 93 chars | **Stale, already fixed** | Live: 152 chars ([site.ts:35](src/lib/site.ts#L35)). |
| B3 | No H2–H6 | **Stale** | Live: 1 H1, 9 H2s, about 40 H3s. The structure is semantic, apart from the duplicate H3s in §4.1. |
| B4 | Keyword consistency | **Mostly fine** | Title, H1 sr-only prefix, hero kicker, How-it-works H2 and FAQ use "AI trading agents", "prediction market" and "Polymarket" naturally. Do not add the brief's "perpetual futures" or "unified MCP" terms (§8). |
| B5 | 22 words of text | **Stale** | The live initial HTML has about 1,780 words (some duplicated), all server-rendered. |
| B6 | GEO rendering 80% | **OK** | Every text section is in the initial HTML. Animations start from `initial={false}` so nothing is hidden before hydration. Organization schema, llms.txt and AI-crawler access are all confirmed. |
| B7 | Backlinks: 11 links, 8 domains | **Valid concern** | Off-page plan in §10. A backlink export is needed to judge link quality; none was available. |
| B8 | Mobile PageSpeed 64 | **Confirmed** | Lighthouse gives 66 on mobile and 92 on desktop. Causes in §7. |
| B9 | Images | **Mostly done** | Feature images are WebP with a 768w srcset, `loading="lazy"`, width and height set, and descriptive alt text. Remaining savings are under 30 KiB (logo crops, §7). |
| B10 | Render-blocking | **Minor** | 2 small Next.js CSS files only. Lighthouse estimates 0 ms of savings. |
| B11 | Inline styles | **Low priority** | 54 `style=""` attributes, almost all computed: framer-motion transforms, the progress bar width, the hero background URL and logo crop offsets. The logo crops are the only removable ones: crop the PNGs instead. |
| B12 | Social profiles | **Needs owner input** | The repo has Telegram, Discord, LinkedIn and GitHub ([site.ts:57-71](src/lib/site.ts#L57-L71)). It has no X, Instagram, YouTube or Facebook URL, so none should be added until the accounts are confirmed. |
| B13 | SPF missing | **Partly true** | See §9. Resend mail is authenticated already. The apex has no SPF, and the fix depends on who else sends mail. |
| B14 | Misc. | See §5.7 | LocalBusiness and Facebook Pixel: not applicable. |

---

## 4. Findings to fix in this repo

### 4.1 Duplicate crawlable content (A1, A4)

**Feature section**, in [Pillars.tsx](src/components/landing/Pillars.tsx):
- Mobile cards are always rendered, `md:hidden` ([Pillars.tsx:304-309](src/components/landing/Pillars.tsx#L304-L309)).
- The desktop panel is always rendered, `hidden md:flex` ([Pillars.tsx:312-348](src/components/landing/Pillars.tsx#L312-L348)).
- Result: each feature's H3, body text and `<img>` appear twice in the HTML (14 H3s and 14 images for 7 features).
- **Fix:** keep the mobile cards server-rendered as the single crawlable copy, and mount the desktop image and body panel only when `isDesktop` is true. That state already exists at [Pillars.tsx:149](src/components/landing/Pillars.tsx#L149). The desktop left-hand list (number and title buttons) can stay. Googlebot renders at a mobile viewport, so it sees one copy. The section is below the fold, so there is no layout-shift cost.

**Workflow diagram**, in [ConduenceProblemClient.tsx:552-553](src/components/landing/ConduenceProblemClient.tsx#L552-L553):
- `<RunDiagram orient="h">` and `<RunDiagram orient="v">` are both rendered, and CSS picks one.
- The SVG `<text>` nodes produce `01 Catalyst event hear 02 Thesis price flow read … Retail trader Profit $0`, twice.
- Accessibility is already correct (`aria-hidden` plus the sr-only summary), so this is a crawl-text issue only.
- **Fix:** render only the orientation that matches `matchMedia` after mount. Optionally render neither on the server, since the sr-only paragraph carries the meaning. The animation is unchanged.

**Nav** ([Nav.tsx](src/components/landing/Nav.tsx)): desktop and mobile link sets both exist. The mobile panel is `inert` and `aria-hidden` when closed, which is correct. **No change needed.**

### 4.2 `/docs` page

[src/app/docs/page.tsx](src/app/docs/page.tsx) is titled "Reading list…" with the H1 "Docs". It has 153 words and 2 external links, one of which is a Medium post described only as "Read Anjali Jha's article on Medium." Visitors and search engines expect "Docs" to mean product documentation, and the Learn hub is the real documentation. Choose one option:
- **A (recommended):** point the "Docs" nav item at `/learn`. Move the reading list to `/reading-list` with a 301 from `/docs`, give it a matching H1, and add a 1–2 sentence summary of why each piece matters.
- **B:** turn `/docs` into a docs index linking every Learn guide by task, and move the reading list as in option A.

### 4.3 Words glued together at line breaks (A5): the real "toship" bug

Tools that read `textContent` (SEOptimer, many scrapers and LLM ingestion pipelines) do not insert spaces at `<br/>` or block boundaries. Measured on production HTML:

| Rendered text | What extractors read | Source |
|---|---|---|
| H1 "Your edge / Running on / agents" | `Your edgeRunning onagents` | [Hero.tsx:45-50](src/components/landing/Hero.tsx#L45-L50) |
| H2 "Everything you need to / ship agents that trade" | `need toship agents` | [Pillars.tsx:237-240](src/components/landing/Pillars.tsx#L237-L240) |
| H2 "Trading OS for / Agents and Humans" | `Trading OS forAgents` | [Sections.tsx:38-40](src/components/landing/Sections.tsx#L38-L40) |
| H2 "Trade with the agents / Not against them" | `the agentsNot against` | [Sections.tsx:122-124](src/components/landing/Sections.tsx#L122-L124) |
| H2 "You don't lose to better traders / You lose…" | `tradersYou lose` | [SharedEdge.tsx:42-44](src/components/landing/SharedEdge.tsx#L42-L44) |

**Fix:** add `{" "}` before each `<br />` and between adjacent block `<span>`s. The visual result does not change. The `aria-label` on two of these headings already hides the problem from screen readers, but not from crawlers.

Other glued pairs, such as `worksHow`, `limitsAll` and `policyTerms`, come from separate block elements like links and labels. They are harmless.

### 4.4 Learn titles too long

The template adds ` | Conduence`, which is 12 characters. Rendered lengths:

| Chars | Rendered title |
|---|---|
| 84 | Conduence pricing: free credits, Conduence Points (CP) and pay as you go \| Conduence |
| 79 | Risk limits for AI trading agents: stops, exposure caps and capital \| Conduence |
| 78 | Triggers: the news, X, wallet and market events that wake an agent \| Conduence |
| 78 | Teach an AI trading agent your views: Shape, Brainstorm and memory \| Conduence |
| 77 | How to start with Conduence: guest mode, credits and agent access \| Conduence |
| 73 | How Conduence AI agents trade Polymarket, from event to order \| Conduence |
| 68 | Conduence glossary: prediction market and AI agent terms \| Conduence |
| 67 | Is Conduence safe? Wallet, custody and who signs orders \| Conduence |
| 63 | What is Conduence? AI trading agents for Polymarket \| Conduence |
| 46 | Paper vs live trading on Conduence \| Conduence ← brand repeated |

**Fix:** add an optional `seoTitle` field to `Article` in [types.ts](src/content/types.ts). Keep the long `title` as the H1 and use `seoTitle` (≤ 60 characters, rendered with `absoluteTitle: true` when it already contains "Conduence") in `generateMetadata` ([learn/[slug]/page.tsx:22](src/app/learn/[slug]/page.tsx#L22)). Two examples:
- "Conduence Pricing: Free Credits and Pay as You Go" (49)
- "Polymarket AI Agent Triggers: News, X, Wallets | Conduence" (58)

### 4.5 Smaller items

- `/talk-to-founder`: the title is 31 characters and the page has 99 words. That is fine for its purpose; expect it to stay unindexed. Optionally lengthen the title to "Talk to the Conduence founder about AI trading agents".
- Open Graph image: `og.jpg` is 1024×570. The recommended size is 1200×630 (1.91:1). Re-export when convenient.
- `twitter:site` and `twitter:creator` are absent. Add them once an official X handle is confirmed (B12).
- **`SoftwareApplication.offers`** has `price: "0"` ([page.tsx:51-58](src/app/page.tsx#L51-L58)). This is accurate only while sign-in credits ($20, plus $100 on approval) are actually granted. Confirm with the product team. If the beta closes to new sign-ins, remove `offers`.
- `sameAs` includes a Discord **invite** URL. Invite links can expire, so keep it only if the invite is permanent.

---

## 5. Technical SEO review

### 5.1 robots.txt: OK
[robots.ts](src/app/robots.ts) serves `User-Agent: * / Allow: / / Disallow: /api/ / Sitemap: …`. All search and AI crawlers are allowed by the wildcard, and live tests return 200 for each. Adding per-bot blocks is optional and adds nothing while every bot is allowed. Google-Extended only controls Gemini training and grounding; it does not affect Search indexing. No change is needed.

### 5.2 XML sitemap: OK
[sitemap.ts](src/app/sitemap.ts) builds its URLs from [pages.ts](src/content/pages.ts) and the Learn articles. There are 15 URLs, all canonical, with no redirects, no private routes and real `lastmod` dates. If `/docs` changes (§4.2), update `pages.ts`.

### 5.3 Canonicals and redirects: OK
- Apex is canonical. HTTP → HTTPS uses 308, and www → apex uses 301 (Vercel domain config).
- Trailing slashes are stripped with 308, which is consistent.
- Every page emits a self-referencing canonical through `pageMetadata()` ([site.ts:93](src/lib/site.ts#L93)).
- The homepage canonical is `https://conduence.xyz` with no slash, which matches the sitemap.
- One hop could be saved: `http://www` → `https://www` → apex takes 2 hops. In Vercel → Domains, confirm `www.conduence.xyz` is set to *Redirect to conduence.xyz (308)*. The HTTPS upgrade will still happen first. This is cosmetic.

### 5.4 Metadata: OK
Each page has a unique title, description, canonical, Open Graph and X card. The page also has `lang="en"`, `og:locale en_US`, a viewport tag, and `robots: index, follow, max-image-preview:large`. The 404 page returns status 404 with `noindex`.

### 5.5 Structured data: OK
- Every page: Organization and WebSite ([JsonLd.tsx](src/components/seo/JsonLd.tsx)).
- Home: WebPage, SoftwareApplication and FAQPage.
- `/learn`: CollectionPage.
- Learn articles: Article, BreadcrumbList and FAQPage.

It is all built from visible content, and no address is published, which is correct: the Bengaluru address is unverified. Note that Google limits FAQ rich results to government and health sites, so the FAQPage markup will not produce snippets. It is still valid, and Bing and LLMs use it. **Manual step:** run `https://conduence.xyz/` and one Learn URL through the Rich Results Test and validator.schema.org.

### 5.6 llms.txt and AI discoverability: good, one header to add
- [llms.ts](src/content/llms.ts) generates `/llms.txt` and `/llms-full.txt` from the same content as the pages. Key facts match the code-checked Learn content, and the unverified performance numbers are correctly left out.
- **Add** an `X-Robots-Tag: noindex` header for `/llms.txt`, `/llms-full.txt` and `/llm.txt`, using `headers()` in [next.config.ts](next.config.ts). This stops these plain-text duplicates of the Learn pages from competing in Google results or becoming the "Duplicate without user-selected canonical" URL. AI crawlers still read them, because noindex does not block fetching.

### 5.7 Other checks (B14)

| Check | Result |
|---|---|
| LocalBusiness schema | Not applicable. Conduence is a web SaaS with no verified public address. |
| Facebook Pixel | Not applicable. No Meta ads are running. |
| Open Graph / X cards | Present on every page (§4.5 for size and handle). |
| Favicon | SVG, light and dark PNGs, `favicon.ico` and a manifest are all present. |
| HTTP/2 | Yes (ALPN `h2`, Vercel). |
| Compression | Brotli on HTML and JS. |
| Browser caching | `/_next/static/*` uses `max-age=31536000, immutable`. `/images/*` and `/og.jpg` use `max-age=0, must-revalidate`, so they revalidate with a 304 on every visit. Optionally add `Cache-Control: public, max-age=604800, stale-while-revalidate=86400` for `/images/:path*` in `next.config.ts`. File names are not hashed, so do not use `immutable`. |
| Deprecated HTML | None found (`center`, `font`, `marquee` and similar). |
| Viewport | `width=device-width, initial-scale=1`. |

---

## 6. `app.conduence.xyz`: indexing and privacy (A3)

This is a separate repo; I checked it from outside only.

| URL | Status | Title | Robots | Canonical | Text |
|---|---|---|---|---|---|
| `/` | 200 | Conduence | **none (indexable)** | none | 1 word ("Checking your session…" loader) |
| `/desk` | 200 | Conduence | **none** | none | 1 word |
| `/agents` | 200 | Conduence | **none** | none | 1 word |
| `/auth/login` | 200 | Conduence | **none** | none | 1 word |
| `/privacy-policy` | 200 | Privacy Policy \| Conduence | none | none | 1,037 words |
| `/terms-of-service` | 200 | Terms of Service \| Conduence | none | none | 885 words |
| `/robots.txt` | **404** | | | | |
| `/sitemap.xml` | **404** | | | | |

No user data appears in the server HTML. The app renders a session check and loads data on the client, so nothing private is exposed. The issue is index quality, not a data leak.

**Fix, in the app repo** (Next.js, from the build output):

1. Root layout metadata: `robots: { index: false, follow: false }`. It also helps to send an `X-Robots-Tag: noindex, nofollow` header from middleware or `next.config` `headers()` for all routes.
2. Override with `robots: { index: true, follow: true }` and a self-canonical on `/privacy-policy` and `/terms-of-service` only. They are public and linked from the marketing footer.
3. Add `app/robots.ts`:
   ```
   User-Agent: *
   Allow: /
   Disallow: /api/
   ```
   **Do not** `Disallow: /` while the pages are still indexed. Google must be able to crawl a page to see its `noindex`.
4. Give each app route a distinct `<title>` for users' tabs, for example "Desk | Conduence" and "Agents | Conduence".
5. Keep authorization server-side on every `/api/*` route. robots rules are not access control.
6. After deploy, use Search Console → Removals → *Temporarily remove URLs* with prefix `https://app.conduence.xyz/` if the shells are already indexed. The prefix covers privacy and terms too, so either skip those or only remove `/desk`, `/agents` and `/auth/`.

The product's public story lives on `conduence.xyz/learn`, which is the right place for it. The app does not need its own landing pages.

---

## 7. Performance (B8–B10)

**Lab baseline.** Lighthouse 12.x CLI on local headless Chrome against production, 14 Dec 2026, one run per form factor. The mobile run uses the default simulated slow-4G connection and 4× CPU slowdown. The desktop run uses `--preset=desktop`. Expect ±5 points between runs. The PageSpeed Insights API quota was exhausted, so there is no Google-hosted run and no field (CrUX) data. The site is probably below CrUX's traffic threshold, so **INP cannot be measured yet**; TBT is the lab proxy.

| Metric | Mobile | Desktop | Target |
|---|---|---|---|
| Performance | **66** | 92 | 90+ / 95+ |
| Accessibility / Best practices / SEO | 100 / 96 / 100 | 100 / 96 / 100 | |
| FCP | 1.2 s | 0.5 s | |
| LCP | **3.0 s** (hero tagline `<p>`, 962 ms render delay) | 0.7 s (hero background) | < 2.5 s |
| TBT | **2,090 ms** | 220 ms | < 200 ms |
| CLS | 0 | 0 | < 0.1 |
| Speed Index | 2.5 s | 0.8 s | |
| Time to Interactive | 6.6 s | 1.5 s | |
| Main-thread work | 6.3 s | 1.6 s | |
| Page weight | 783 KiB | 855 KiB | |

**Where the main-thread time goes on mobile:**
- Document scripts (hydration): 2.35 s
- Next.js / framer-motion chunk `255-*.js`: 1.30 s
- GTM: 0.78 s
- `975-*.js`: 0.77 s
- Google One Tap (`accounts.google.com/gsi/client`): 0.28 s

Third parties: GTM is 186 KB with 648 ms of blocking time, and Google One Tap is 108 KB.

**Fixes, in order of impact:**

1. **Remove Google One Tap from the marketing site's GTM container (`GTM-W7F3NZTC`).** It is not in this repo's code. It loads 108 KB, and on every visit it logs `[GSI_LOGGER] FedCM get() rejects` and a **403** on `gsi/status`, which suggests the client ID does not allow this origin. It costs Best Practices points (errors in console) and main-thread time. Sign-in belongs in the app.
2. **Review the GTM container.** Keep only the GA4 tag. Consider `strategy="lazyOnload"` in [GoogleTagManager.tsx](src/components/seo/GoogleTagManager.tsx). The trade-off is that very short visits may go unrecorded.
3. **Make the Hero a server component.** [Hero.tsx](src/components/landing/Hero.tsx) uses `motion.h1` and `motion.p` with `initial={false}` and an animate target equal to the resting state, so the animation is invisible. Plain `<h1>` and `<p>` give the same visual result. That removes framer-motion and hydration from the LCP element and attacks the 962 ms render delay.
4. **Cut client JS on below-the-fold sections.** 18 of 26 landing components are `"use client"`, mostly for scroll-reveal fades. Two options:
   - (a) Use `LazyMotion` with `domAnimation` and `m.*` in place of `motion.*`. This shrinks the framer-motion bundle by roughly 60% with no visual change.
   - (b) Replace simple reveal fades with CSS transitions driven by the existing `useLandingReveal` IntersectionObserver.

   Keep the interactive pieces as client components: the diagram, the carousel and the three.js cube (already lazy-loaded with `import()`).
5. **Remove the duplicate DOM** (§4.1). That means 7 fewer article blocks and 1 fewer SVG tree to hydrate.
6. **Ship modern JS only.** Lighthouse flags 11.6 KiB of legacy polyfills in `255-*.js`. Add a `browserslist` to `package.json`, for example `"browserslist": ["defaults and supports es6-module"]`.
7. **Images** (small savings):
   - Crop `conduence-logo-black-800.png` and `conduence-logo-white.png` to the visible mark rather than offsetting oversized PNGs with inline styles. This saves about 26 KiB and removes the inline styles flagged in B11.
   - The white footer logo can use `loading="lazy"`.
   - Large unused originals in `public/images` (`hero-section.png` 4 MB, `feat-*.jpg` about 1 MB each) are not loaded by the page. They are publicly downloadable, though, so move them out of `public/`.

The CSS is not meaningfully render-blocking: 2 small files, with 0 ms of estimated savings. Fonts use `next/font` with `display: swap` and are self-hosted. CLS is already 0.

Steps 1–3 should get mobile into the 80s. Reaching 90+ needs step 4. These are estimates; measure after each step.

---

## 8. Content accuracy and claims

### 8.1 Performance numbers on the homepage

| Claim | Where | Method in repo? |
|---|---|---|
| "850 ms to wake an agent after a dedicated event trigger" | [UnfairAdvantage.tsx:11-13](src/components/landing/UnfairAdvantage.tsx#L11-L13), [Sections.tsx:24](src/components/landing/Sections.tsx#L24) | **No** |
| "1.3% divergence for immediate contextual awareness" | same | **No**. The brief says **0.15%**, which conflicts. "Divergence" is not defined on the page. |
| "70.5% lower cost to run on a well formed memory" / "reduces LLM token usage by 70.5%" | same | **No**. The brief says 70–70.5%. |

These belong to the product codebase (Conduence_Core), which this repo cannot see. For each number, the product team should record:
- the benchmark script
- the statistic (median or p95)
- the sample size
- the test conditions
- the baseline, i.e. 70.5% lower than *what*

If they cannot, soften the copy (for example "agents wake in under a second") or remove the numbers. Keep them out of llms.txt and schema, as now, until they are verified. Also settle on one divergence figure.

### 8.2 Positioning in the brief vs the product

The brief describes "an AI Trading Operating System for prediction markets **and perpetual futures**" with a "**unified MCP**". The site's Learn content says it was checked against Conduence_Core on 2026-12-11 ([learn/index.ts](src/content/learn/index.ts)), and it says:
- Polymarket is the **only** venue agents trade today.
- Hyperliquid appears only as a **wallet trigger** source.
- There is no MCP feature anywhere on the site.

**Recommendation:** do not put "perpetual futures", "Hyperliquid trading" or "unified MCP" in titles, descriptions, schema or FAQs until they ship. When they ship, add them first to `keyFacts` and the Learn content, which feed everything else. Meanwhile, "AI trading OS" phrasing can appear in body copy; the "Trading OS for Agents and Humans" H2 already exists.

---

## 9. Email authentication (B13)

DNS is hosted at GoDaddy (`ns31/32.domaincontrol.com`), not Cloudflare.

| Record | Value | Assessment |
|---|---|---|
| `_dmarc.conduence.xyz` | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net` | Good. Reports go to GoDaddy's DMARC service. |
| `send.conduence.xyz` TXT | `v=spf1 include:dc-fd741b8612._spfm.send.conduence.xyz ~all` | Resend's return-path SPF. |
| `resend._domainkey` | DKIM key present | Resend DKIM. |
| `conduence.xyz` TXT | only `google-site-verification=…` | **No SPF at the apex.** |
| `conduence.xyz` MX | `inbound-smtp.us-east-1.amazonaws.com` | Inbound mail is received through Amazon SES. |

The code sends through **Resend** as `noreply@`, `sarthakden@` and `contact@conduence.xyz` ([send-waitlist.ts:5-7](src/lib/email/send-waitlist.ts#L5-L7), [reply-to-email.mjs](scripts/reply-to-email.mjs)). That mail already passes DMARC through aligned DKIM and the `send.` SPF. So the "SPF missing" finding only matters if **another service sends with an `@conduence.xyz` envelope sender** (a mail client, Google Workspace, SES outbound or a CRM).

**Manual action:** list every service that sends as `@conduence.xyz`, then add one TXT record at the apex in GoDaddy DNS. The value depends on the answer:
- **Only Resend sends:** `v=spf1 -all`. This states that the apex itself sends nothing; Resend keeps working through `send.`.
- **Google Workspace also sends:** `v=spf1 include:_spf.google.com ~all`.
- **SES outbound also sends:** add `include:amazonses.com`.

Never publish two SPF records. Check the DMARC aggregate reports before tightening anything.

---

## 10. Off-page and authority plan (B7)

There is no backlink export, so link quality could not be reviewed. Pull the 11 backlinks from Search Console → Links, or from the SEOptimer report, and disavow nothing unless a link is clearly spam.

**Make profiles consistent first.** Each should use the name "Conduence", the same one-line description ("AI trading agents for Polymarket and prediction markets") and a link to `https://conduence.xyz`:
- LinkedIn (`linkedin.com/company/conduenceai`)
- DoraHacks build `dorahacks.io/build/50852`
- GitHub org `ConduenceAi` (add the URL and topics to the org profile README)
- Telegram, Discord

These are the `sameAs` entities in the schema. Consistency here is the cheapest entity signal. It matters especially because Google treats "conduence" as a misspelling of "Conduent", and the site already works around that with `disambiguatingDescription`.

**Legitimate opportunities, roughly in order:**
1. **Product launch:** Product Hunt and Hacker News "Show HN". Launch when guest mode is smooth.
2. **AI agent and AI tool directories:** for example There's An AI For That, Futurepedia, and AI-agent directories. Submit manually with the consistent description.
3. **Startup databases:** Crunchbase, Wellfound, BetaList.
4. **Prediction-market ecosystem:** Polymarket builder and ecosystem listings if they exist, prediction-market newsletters and Substacks, and community posts that teach something (r/Polymarket and similar, following each community's self-promotion rules).
5. **Content-led links:** publish one data-backed Learn piece a month, such as an analysis of how fast Polymarket prices react to news, which others can cite. This is the most durable source of links for a young domain.
6. **MCP directories:** **only** if Conduence ships a public MCP server (§8.2).
7. **Founder and partner pages:** the "Backed by" programs, hackathon pages and the founders' profiles should link to `conduence.xyz`.

Not allowed: buying links, link exchanges at scale, fake reviews or automated comments.

**Internal linking is already solid:** Nav → Learn, Docs, Pricing. Footer → 4 key guides. FAQ answers link to guides. Learn articles have breadcrumbs. No sitemap page is orphaned. The one gap is `/docs` (§4.2).

---

## 11. Landing pages proposed in the brief

| Proposed | Verdict |
|---|---|
| `/docs` | Exists, but is a reading list. Fix as in §4.2. |
| `/pricing` | Exists. 302 words, good. |
| `/product`, `/features/agent-studio`, `/features/agent-memory`, `/features/simulator` | **Skip for now.** The homepage and Learn guides (`how-conduence-agents-trade`, `memory-shape-brainstorm`, `paper-vs-live-trading`) already cover these. New pages would duplicate them. |
| `/features/market-intelligence` | Only if it has content beyond the Brainstorm and triggers guides. |
| `/features/unified-mcp`, `/use-cases/perpetual-futures` | **Do not create.** There is no verified functionality (§8.2). |
| `/use-cases/polymarket-automation` | Reasonable as a Learn guide ("Automating Polymarket trading with AI agents") rather than a new section. |
| `/security` | `learn/wallet-and-custody` ("Is Conduence safe?") and `learn/risk-limits-and-capital` cover it. A short `/security` hub is optional. |
| `/blog` | Only when there are real posts. |

---

## 12. Manual actions outside this repo

| Where | Action |
|---|---|
| **Search Console** | Inspect the 3 / 1 / 13 URLs behind each row (§2). Resubmit `https://conduence.xyz/sitemap.xml` and confirm "Last read". Request indexing for the 5 key URLs. Do not re-validate "Page with redirect". After the app fix, use Removals for app shells. Run the Rich Results Test. |
| **Bing Webmaster Tools** | Submit the sitemap. Run `npm run indexnow` after each content deploy. |
| **GTM (`GTM-W7F3NZTC`)** | Remove the Google One Tap / Sign-in tag from the marketing container. Audit the other tags. |
| **App repo** | Noindex, robots.txt and titles (§6). |
| **Vercel** | Confirm www → apex is a 308 redirect in Domains. No other change is needed. |
| **GoDaddy DNS** | Apex SPF after the sender inventory (§9). |
| **Product team** | Benchmark methods for the 850 ms / 1.3% / 70.5% figures (§8.1). Confirm the free-credit offer for the schema (§4.5). |
| **Social accounts** | Confirm official X, YouTube and others. Then add them to `socialProfiles` / `entityProfiles` in [site.ts](src/lib/site.ts) and set `twitter:site`. |
| **Directories / launches** | §10. |

---

## 13. Checklist

| Item | Status |
|---|---|
| Title tag 50–60 chars, descriptive | **Completed** (live, 51 chars) |
| Meta description 120–160 chars | **Completed** (live, 152 chars) |
| Semantic H1 / H2 / H3 hierarchy | **Completed** (live). Duplicate H3s are tracked under the next item. |
| Remove duplicate feature and diagram DOM | Open. Fix in this repo (§4.1). |
| Fix glued heading text ("toship", H1) | Open. Fix in this repo (§4.3). |
| Learn titles ≤ 60 chars | Open. Fix in this repo (§4.4). |
| `/docs` intent and thin content | Open. Fix in this repo (§4.2). |
| `X-Robots-Tag: noindex` on llms*.txt | Open. Fix in this repo (§5.6). |
| `/images` cache headers | Open, optional (§5.7). |
| Sitemap valid and reachable | **Completed** (verified live) |
| robots.txt | **Completed** (verified live) |
| Canonicals, HTTPS, www → apex | **Completed** (verified live) |
| Organization / WebSite / SoftwareApplication / FAQ / Article JSON-LD | **Completed**. Requires external access for the Rich Results Test. |
| llms.txt / llms-full.txt accurate | **Completed** (verified against Learn content) |
| AI crawler access | **Completed** (all tested bots get 200) |
| App subdomain noindex / robots / titles | Requires external access (app repo) |
| GSC sitemap resubmit, indexing requests, URL triage | Requires external access (Search Console) |
| Remove Google One Tap from GTM | Requires external access (GTM) |
| Hero to server component; framer-motion `LazyMotion`; browserslist | Open. Fix in this repo (§7). |
| Logo image crops; move unused originals out of `public/` | Open. Fix in this repo (§7). |
| Mobile Lighthouse 90+ | Open. Baseline 66; plan in §7. |
| SPF at apex | Requires external access (DNS, after sender inventory) |
| X / YouTube / Instagram / Facebook links | Blocked. No verified URLs. |
| Performance claims methodology | Blocked. Needs the product codebase or team. |
| Perpetual futures / unified MCP content | Not applicable until shipped. |
| LocalBusiness schema, Facebook Pixel | Not applicable |
| Backlink acquisition | Requires external access (§10) |
