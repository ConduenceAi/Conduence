import type { Faq } from "@/content/types";

/** "How it works" steps on the homepage. Inline links use the RichText syntax. */
export const howItWorksSteps = [
  {
    title: "Teach it your views",
    body: "In Shape, tell Conduence what you believe about elections, the Fed, geopolitics or crypto, and why. It saves those views to a memory graph you can inspect. [How memory works](/learn/memory-shape-brainstorm)",
  },
  {
    title: "Test a thesis on live data",
    body: "In Brainstorm, check a view against live news, X posts, Polymarket prices and smart-money wallets, then save the theses that hold up.",
  },
  {
    title: "Build an agent",
    body: "Give an agent plain-language instructions, your memory graphs, research tools, triggers and risk limits. No code. [What you can set](/learn/how-conduence-agents-trade)",
  },
  {
    title: "Let it trade on events, within your limits",
    body: "When news, an X post, a wallet move or a market signal fires a [trigger](/learn/triggers), the agent researches, decides, and opens or closes Polymarket positions in paper or live mode. Every run is recorded in Trace.",
  },
] as const;

/** Homepage FAQ. Rendered visibly and as FAQPage JSON-LD from the same data. */
export const homeFaq: Faq[] = [
  {
    question: "What is Conduence?",
    answer:
      "Conduence is an AI workspace for prediction market traders. Teach it your views, research Polymarket markets with live news, X and market data, and run AI agents that trade on news and market events, in paper or live mode, within limits you set. [Read the overview](/learn/what-is-conduence).",
  },
  {
    question: "How do Conduence agents trade on Polymarket?",
    answer:
      "An agent sleeps until one of its triggers fires. It then researches the event, reasons over your saved views, and decides whether to open new positions or exit open ones. Conduence checks the decision against the agent's capital and limits before any order is signed. [See the full loop](/learn/how-conduence-agents-trade).",
  },
  {
    question: "What events can wake an agent?",
    answer:
      "Four kinds of trigger: news from 63 sources, posts and activity from X accounts you choose, trades by a Polymarket or Hyperliquid wallet, and crypto market signals such as price, funding and open interest. [Triggers explained](/learn/triggers).",
  },
  {
    question: "Do I have to approve every trade?",
    answer:
      "No. In live mode an agent places orders on its own, within the limits you set. You can pause it, edit its take-profit and stop-loss levels, or close a position at any time, and Telegram alerts tell you when it acts.",
  },
  {
    question: "Can I test an agent without risking money?",
    answer:
      "Yes. Every agent starts in paper mode, which simulates positions and P&L on live Polymarket prices. Going live is a separate step. [Paper vs live](/learn/paper-vs-live-trading).",
  },
  {
    question: "What stops an agent from taking too much risk?",
    answer:
      "Every entry needs a take-profit and a stop-loss. Positions are sized with fractional Kelly and capped per trade, total exposure is capped at half the agent's capital by default, and thin or illiquid markets are skipped. [All risk limits](/learn/risk-limits-and-capital).",
  },
  {
    question: "Where is my trading money held?",
    answer:
      "In a Polymarket Deposit Wallet that Conduence creates for you through Privy. Agents never hold wallet keys; only Conduence's control plane signs orders, and withdrawals go to one address you bind. [Wallet and custody](/learn/wallet-and-custody).",
  },
  {
    question: "How much does Conduence cost?",
    answer:
      "Signing in gives you $20 of credits for 7 days, and approved agent access adds $100. After that you top up from $5 and pay only for what you run. There is no monthly fee and no cut of your trades. [Pricing](/pricing).",
  },
  {
    question: "Is Conduence related to Conduent?",
    answer:
      "No. Conduence (conduence.xyz) is an independent AI trading agent platform for prediction markets. It has no connection to Conduent Inc., the business services company, or to Atlassian Confluence.",
  },
  {
    question: "Does Conduence guarantee profits?",
    answer:
      "No. Agents can and do lose money, and prediction market positions can go to zero. Start in paper mode and set limits you are comfortable losing within.",
  },
];
