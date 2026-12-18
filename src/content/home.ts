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

/**
 * Homepage FAQ: the few questions people ask first. Rendered visibly and as
 * FAQPage JSON-LD from the same data. The longer answers live in Learn, and
 * the Conduent disambiguation is in JsonLd, llms.txt and Getting started.
 */
export const homeFaq: Faq[] = [
  {
    question: "What is Conduence?",
    answer:
      "An AI workspace for prediction market traders. You teach it how you read markets, research Polymarket with live news, X and market data, and run agents that trade on events in paper or live mode, inside limits you set. [Read the overview](/learn/what-is-conduence).",
  },
  {
    question: "How do I get access?",
    answer:
      "Conduence is invite-only during the private beta. Create an account with an invite code someone shared with you, or [join the waitlist](/#cta) for early access.",
  },
  {
    question: "How does an agent decide to trade?",
    answer:
      "It sleeps until a trigger fires: news from 63 sources, a post from an X account you pick, a trade by a wallet you follow, or a crypto market signal. Then it researches the event, weighs it against your saved views, and decides whether to open a position, exit one, or do nothing. [See the full loop](/learn/how-conduence-agents-trade).",
  },
  {
    question: "Can I try it without real money?",
    answer:
      "Yes. Every agent starts in paper mode, which tracks positions and P&L on live Polymarket prices without placing real orders. Going live is a separate step you take. [Paper vs live](/learn/paper-vs-live-trading).",
  },
  {
    question: "How is risk kept in check?",
    answer:
      "Every entry needs a take-profit and a stop-loss, positions are capped per trade, and total exposure is capped at half the agent's capital by default. You can pause an agent or close a position at any time. Agents can still lose money, so set limits you are comfortable losing within. [All risk limits](/learn/risk-limits-and-capital).",
  },
  {
    question: "Who holds my money?",
    answer:
      "Your money sits in a Polymarket Deposit Wallet protected by Privy. Even we don't hold your keys: they are generated and kept inside Privy's secure enclave and never reach Conduence's servers. Agents can't move funds on their own, and withdrawals only go to the one address you bind. [Wallet and custody](/learn/wallet-and-custody).",
  },
  {
    question: "What does it cost?",
    answer:
      "A new account gets $20 of credits for 7 days, and approved agent access adds $100. After that you top up from $5 and pay only for what you run. No monthly fee, no cut of your trades. [Pricing](/pricing).",
  },
];
