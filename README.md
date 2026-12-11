# Conduence: AI trading agents for prediction markets

Marketing site and Learn hub for [Conduence](https://conduence.xyz), served at **conduence.xyz**. The product app lives at [app.conduence.xyz](https://app.conduence.xyz) in a separate repository.

**Conduence** is an AI workspace for prediction market traders. You teach it your views, research Polymarket markets with live news, X and market data, and run AI agents that trade Polymarket when news and market events arrive. Agents run in paper or live mode, within risk limits you set.

[Site](https://conduence.xyz) · [Learn](https://conduence.xyz/learn) · [Pricing](https://conduence.xyz/pricing) · [llms.txt](https://conduence.xyz/llms.txt) · [Launch app](https://app.conduence.xyz/desk)

## What Conduence solves

Prediction markets often react to news more slowly than liquid financial markets. A trader who reads a headline, checks it against a view they already hold, and acts within minutes can find prices that have not caught up yet. Doing that by hand means watching dozens of feeds all day. Conduence watches for you and acts on your own views, within your limits.

| | |
| --- | --- |
| **Venue** | Polymarket (the only venue today) |
| **What wakes an agent** | Triggers on news (63 sources), X accounts, Polymarket or Hyperliquid wallets, and crypto market data |
| **How it decides** | A research worker looks for new entries; a book worker reviews open positions. Both read the trader's memory graph and live research |
| **Modes** | Paper (simulated P&L on live prices) and live (real Polymarket orders) |
| **Risk limits** | Take-profit and stop-loss required on every entry, fractional Kelly sizing, exposure caps, liquidity floors |
| **Custody** | Custodial Polymarket Deposit Wallet operated through Privy; only the control plane signs orders |
| **Pricing** | $20 of credits at sign-in (7 days), $100 on agent approval, then pay as you go from $5 |

**Keywords this site targets:** AI trading agents, AI agents for prediction markets, Polymarket AI agent, Polymarket trading bot, prediction market automation, news-driven trading, event-driven trading agents, AI paper trading, automated Polymarket trading with risk limits.

## Stack

Next.js 15 (App Router, mostly static), React 19, Tailwind CSS 4, framer-motion, three.js (loaded on demand). Deployed on Vercel. Waitlist and email through Resend.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint
```

Environment variables (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin. Defaults to `https://conduence.xyz` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Search Console HTML-tag token (the domain is already verified by DNS) |
| `NEXT_PUBLIC_CALENDLY_URL` | Booking link on /talk-to-founder |
| `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET` | Waitlist confirmation emails and the Resend webhook |

## Where things live

| Path | What it is |
| --- | --- |
| `src/app/page.tsx` | Homepage, with SoftwareApplication and FAQPage JSON-LD |
| `src/app/learn/` | Learn hub (`/learn`) and statically generated guides (`/learn/[slug]`) |
| `src/content/learn/*.ts` | Learn articles as typed data. **Edit facts here** |
| `src/content/home.ts` | Homepage "How it works" steps and FAQ (also used for FAQPage schema) |
| `src/content/pages.ts` | Non-Learn pages and their last-modified dates for the sitemap |
| `src/content/llms.ts` | Builds `/llms.txt` and `/llms-full.txt` from the same content |
| `src/lib/site.ts` | Site name, titles, descriptions, app URLs, social profiles, `pageMetadata()` |
| `src/components/seo/JsonLd.tsx` | Organization + WebSite schema and the `JsonLdScript` helper |
| `src/components/landing/` | Homepage sections |
| `public/images/` | Images. Feature images are WebP (`name.webp`, `name-768.webp`); PNG/JPG originals kept as sources |

## SEO and AI-agent readiness

- **One source of truth.** Page copy, the FAQ schema, the sitemap and `llms.txt` all read from `src/content/` and `src/lib/site.ts`, so search engines and AI agents read the same facts people do.
- **Everything is in the HTML.** Text sections render on the server and are visible without JavaScript. Scroll animations only hide content that is off screen after hydration (`useLandingReveal`). The FAQ uses `<details>`, so every answer is in the markup.
- **Per-page metadata.** Use `pageMetadata({ title, description, path })` for any new page. It sets the canonical URL, Open Graph and X card together. Titles stay 50–60 characters and descriptions 120–160.
- **Structured data.** Organization and WebSite on every page; SoftwareApplication, WebPage and FAQPage on the homepage; Article, BreadcrumbList and FAQPage on each guide; CollectionPage on `/learn`. Only describe what is visible on the page.
- **Discovery files.** `/sitemap.xml` (real lastmod dates), `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/llm.txt` (pointer).

### Adding a Learn guide

1. Add an `Article` object in `src/content/learn/` (see `src/content/types.ts`). Phrase the title the way people search, e.g. "How do Polymarket AI agents handle stop-losses?".
2. Register it in `src/content/learn/index.ts`.
3. Check every fact against the product code before publishing, and set `published` / `updated`.
4. The page, sitemap entry, schema and llms files update automatically.

Writing rules: plain words, short sentences, no hype words, no unverified numbers, no promise of profits. Use the terms in [`/learn/glossary`](https://conduence.xyz/learn/glossary) (Agents, Trace, Paper mode, memory graph, CP) so the site, the app and the docs say the same thing.

## Deploy

Production runs on Vercel (the live site answers with `server: Vercel`). After a deploy that changes content, resubmit `https://conduence.xyz/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
