import type { Article } from "@/content/types";

export const pricingAndCredits: Article = {
  slug: "pricing-and-credits",
  title: "Conduence pricing: free credits, Conduence Points (CP) and pay as you go",
  seoTitle: "Conduence pricing: free credits and pay as you go",
  description:
    "Sign in for $20 of credits (valid 7 days), get $100 more when agent access is approved, then top up from $5. How Conduence Points work and what they pay for.",
  category: "Pricing and access",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**Conduence charges for usage, not for trading.** Usage is paid in **Conduence Points (CP)**: 200 CP to the dollar. There is no monthly plan. Credits are separate from the money your agents trade with.",
  sections: [
    {
      id: "at-a-glance",
      heading: "Pricing at a glance",
      blocks: [
        {
          type: "facts",
          rows: [
            ["Sign-in credit", "$20 (4,000 CP), valid for 7 days"],
            ["Agent access credit", "$100 (20,000 CP) when your agent access is approved"],
            ["Monthly fee", "None. You pay for what you run"],
            ["Top-ups", "From $5 to $1,000 in whole dollars, through Stripe. Purchased CP does not expire"],
            ["Rate", "1 CP = $0.005, so $1 = 200 CP"],
            ["Trading fees", "Conduence takes no cut of your trades. Polymarket's own costs apply to live orders"],
          ],
        },
      ],
    },
    {
      id: "what-cp-pays-for",
      heading: "What CP pays for",
      blocks: [
        {
          type: "table",
          rows: [
            ["Usage", "How it is billed"],
            ["AI model calls (Shape, Brainstorm, agent runs)", "Per token, at the rate of the model used"],
            ["Research tools (news, X, web search, smart money, wallets)", "Per call, by tool"],
            ["Market search and market snapshots", "Free"],
            ["Trigger firings that wake an agent", "0.5 CP each"],
            ["Voice", "2 CP per minute"],
            ["Agent compute", "For the time an agent is actually running"],
          ],
        },
        {
          type: "p",
          text: "The app shows your balance and what each run used. Current per-model and per-tool rates are on the [pricing page](/pricing) inside the app.",
        },
      ],
    },
    {
      id: "running-low",
      heading: "When credit runs low",
      blocks: [
        {
          type: "ul",
          items: [
            "A live agent needs at least 10 CP to start.",
            "At zero CP, agents pause on their own so they cannot run up a negative balance.",
            "To resume a paused agent, top up to more than 100 CP.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is Conduence free?",
      answer:
        "You can try it free. Guests can use Brainstorm with a small budget, and signing in adds $20 of credits for 7 days. After that you top up from $5 and pay only for what you use.",
    },
    {
      question: "Do unused free credits carry over?",
      answer: "The $20 sign-in credit expires after 7 days. Credits you buy do not expire.",
    },
    {
      question: "Does Conduence take a share of my profits?",
      answer: "No. You pay for usage in CP. Trading P&L stays in your wallet.",
    },
  ],
  related: ["getting-started", "wallet-and-custody", "what-is-conduence"],
};

export const glossary: Article = {
  slug: "glossary",
  title: "Conduence glossary: prediction market and AI agent terms",
  description:
    "Plain definitions of the terms used across Conduence and its docs: agents, wakes, triggers, theses, memory graphs, paper and live mode, pUSD, CP and more.",
  category: "Getting started",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**This glossary fixes one name for each idea** on this site and in the app. If another page uses a term differently, this page is the reference.",
  sections: [
    {
      id: "conduence-terms",
      heading: "Conduence terms",
      blocks: [
        {
          type: "facts",
          rows: [
            ["Agent", "An AI trader with instructions, memory graphs, tools, triggers and limits. It acts only when a trigger wakes it"],
            ["Wake", "One run of an agent, started by a trigger firing"],
            ["Research worker", "The part of a wake that looks for new entries. It can open positions"],
            ["Book worker", "The part of a wake that reviews open positions. It can exit or adjust, never enter"],
            ["Trigger", "A saved watcher on news, X, a wallet or crypto market data that wakes agents when it matches"],
            ["Shape", "The chat mode for teaching Conduence your beliefs. It writes to your memory graph"],
            ["Brainstorm", "The chat mode for testing a thesis against live data. It saves a thesis only when you ask"],
            ["Memory graph", "A knowledge graph of your beliefs and causal views that agents read before deciding. Also called your mind mesh"],
            ["Thesis", "A saved view about an event and the markets it affects"],
            ["Library", "The catalog of research tools agents can use, with what each one does"],
            ["Trace", "The record of an agent run: tool calls, evidence, decision, opened and skipped markets, exit plan"],
            ["Paper mode", "Simulated positions and P&L on live prices. Every agent starts here"],
            ["Live mode", "Real orders on Polymarket from your trading wallet"],
            ["Control plane", "Conduence's server that checks limits and signs orders. The only place wallet credentials are used"],
            ["Conduence Points (CP)", "The unit for usage. 200 CP = $1"],
          ],
        },
      ],
    },
    {
      id: "prediction-market-terms",
      heading: "Prediction market terms",
      blocks: [
        {
          type: "facts",
          rows: [
            ["Prediction market", "A market where shares pay $1 if an event happens and $0 if it does not. The price reads as the market's probability"],
            ["Polymarket", "The prediction market Conduence agents trade on"],
            ["pUSD", "The dollar token held in a Polymarket Deposit Wallet and used to buy shares"],
            ["Edge", "The gap between your probability for an outcome and the market price"],
            ["Take-profit", "A price at which a position is sold to lock in a gain. On Conduence it rests on Polymarket as a sell order"],
            ["Stop-loss", "A price at which a losing position is exited"],
            ["Exposure", "The share of an agent's capital tied up in open positions"],
            ["Slippage", "How much worse a fill is than the best quoted price"],
            ["Settlement", "Paying out a market once its outcome is known. Winning shares are redeemed; losing shares are worth nothing"],
          ],
        },
      ],
    },
  ],
  related: ["what-is-conduence", "how-conduence-agents-trade"],
};
