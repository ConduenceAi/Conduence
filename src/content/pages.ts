/**
 * Public, indexable pages outside /learn. `updated` feeds the sitemap's
 * <lastmod>: change it when the page's content changes, not on every deploy
 * (Google ignores lastmod values that always say "now").
 */
export const staticPages = [
  {
    path: "/",
    title: "Home",
    summary: "What Conduence is, how its agents trade prediction markets, and answers to common questions.",
    updated: "2026-12-17",
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    path: "/learn",
    title: "Learn",
    summary: "Guides to how Conduence agents trade, paper and live mode, limits, credits and access.",
    updated: "2026-12-11",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/pricing",
    title: "Pricing",
    summary: "Free credits to start, then pay-as-you-go Conduence Points (CP).",
    updated: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/talk-to-founder",
    title: "Talk to the founder",
    summary: "Book a 30-minute call about the private beta.",
    updated: "2026-12-11",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/reading-list",
    title: "Reading list",
    summary: "Outside research and articles on AI, trading and trust.",
    updated: "2026-12-17",
    changeFrequency: "monthly",
    priority: 0.5,
  },
] as const;
