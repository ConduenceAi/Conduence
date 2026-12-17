import type { Article } from "@/content/types";

export const paperVsLive: Article = {
  slug: "paper-vs-live-trading",
  title: "Paper vs live trading on Conduence",
  seoTitle: "Paper vs live trading for AI agents on Conduence",
  description:
    "Paper mode simulates an agent's positions and P&L on live Polymarket prices. Live mode places real orders. How they differ and what you need to go live.",
  category: "Money and risk",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**Paper mode** runs an agent exactly as it would run live (same triggers, research, decisions and limits) but books simulated positions instead of sending orders. **Live mode** sends real orders to Polymarket from your trading wallet. Every agent starts in paper mode.",
  sections: [
    {
      id: "comparison",
      heading: "Side by side",
      blocks: [
        {
          type: "table",
          rows: [
            ["", "Paper", "Live"],
            ["Orders", "Simulated fills at live market prices", "Real orders on Polymarket's order book"],
            ["Money", "A simulated bankroll", "pUSD in your trading wallet"],
            ["Trading cost", "1% of the stake per round trip, charged on close, so churn is not free", "Polymarket's real spread and fees"],
            ["Take-profit", "Tracked by the agent", "Rests on Polymarket as a sell order"],
            ["P&L", "Simulated P&L and a mark-to-market chart", "Real P&L, including settlement of resolved markets"],
            ["Needs approval", "Agent access", "Agent access, a funded wallet and a confirmation"],
          ],
        },
      ],
    },
    {
      id: "going-live",
      heading: "What you need to go live",
      blocks: [
        {
          type: "ol",
          items: [
            "Agent access approved on your account.",
            "At least 10 CP of credit, so the agent can run.",
            "A trading wallet that has been set up and funded with pUSD.",
            "Capital for the agent that the wallet can actually back. See [Risk limits and capital](/learn/risk-limits-and-capital).",
            "An explicit confirmation that you want this agent to place real orders.",
          ],
        },
        {
          type: "p",
          text: "Live trading also depends on a server-wide switch that Conduence can turn off during the beta.",
        },
      ],
    },
    {
      id: "when-to-switch",
      heading: "When to switch",
      blocks: [
        {
          type: "p",
          text: "Read a few days of paper runs in Trace first. Check that the agent wakes on the events you meant, skips the ones you would skip, sizes positions the way you would, and sets exits you agree with. Paper results do not predict live results, because real fills, liquidity and timing differ.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is paper trading free?",
      answer:
        "The simulated trades cost no real money, but the agent's research and reasoning use credits in both modes.",
    },
    {
      question: "How do I stop a live agent?",
      answer: "Pause it. Pausing the research worker stops new entries; pausing the book worker stops exits and adjustments. Open positions stay open until they hit a take-profit, settle, or you close them yourself.",
    },
  ],
  related: ["risk-limits-and-capital", "wallet-and-custody", "how-conduence-agents-trade"],
};

export const riskLimits: Article = {
  slug: "risk-limits-and-capital",
  title: "Risk limits for AI trading agents: stops, exposure caps and capital",
  seoTitle: "AI trading agent risk limits: stops and caps",
  description:
    "The limits every Conduence agent trades within: required take-profit and stop-loss, sizing and exposure caps, liquidity floors, pausing, and how live capital works.",
  category: "Money and risk",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**Conduence agents trade inside limits you set.** The control plane checks them before any order is signed, so an agent cannot reason its way past them.",
  sections: [
    {
      id: "exits",
      heading: "Every entry needs a take-profit and a stop-loss",
      blocks: [
        {
          type: "p",
          text: "An agent cannot open a position without both. There is no fixed default percentage; the agent sets levels for each trade and you can edit or clear them from the market view. In live mode the take-profit rests on Polymarket as a sell order. The stop-loss is checked when the book worker reviews the position.",
        },
      ],
    },
    {
      id: "limits",
      heading: "The limits and their defaults",
      blocks: [
        {
          type: "table",
          rows: [
            ["Limit", "Default", "What it does"],
            ["Position size", "Fractional Kelly (0.25), capped at 25% of the agent's capital", "Sizes each entry from the agent's edge, then caps it"],
            ["Total exposure", "50% of the agent's equity", "Stops a run of small entries from leaving the agent fully invested"],
            ["Exposure per trigger", "100% (off until you tighten it)", "Caps what one trigger's positions can hold together"],
            ["New positions per wake", "3 (from 1 to 10)", "Caps how much one event can move"],
            ["Minimum edge", "Larger when the agent is less confident", "Skips trades where its probability barely differs from the price"],
            ["Maximum slippage", "250 basis points", "Refuses a fill much worse than the best ask"],
            ["Liquidity and volume floors", "$250 book and $50 daily volume, rising with stake size", "Keeps agents out of markets too thin to exit"],
          ],
        },
        {
          type: "p",
          text: "An agent also refuses a market that settles after the horizon of the belief it is trading on, and you can run only one live agent per market.",
        },
      ],
    },
    {
      id: "control",
      heading: "Pausing and closing",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pause** the research worker (no new entries), the book worker (no exits or adjustments), or both, on each agent.",
            "**Close** any live position yourself. It sells at market, or redeems if the market has already resolved.",
            "**Run out of credit** and agents pause on their own. Resuming needs more than 100 CP.",
          ],
        },
      ],
    },
    {
      id: "capital",
      heading: "How live capital works",
      blocks: [
        {
          type: "ul",
          items: [
            "A live agent's capital is a claim on the real money in your wallet: pUSD plus the cost of the shares it holds.",
            "All live agents together can never claim more than the wallet holds. Older agents' claims come first, so a new agent gets only unallocated money.",
            "Open orders reserve money until they fill, cancel or are rejected.",
            "A realized loss shrinks the agent's limit, because that money has left the wallet. Profit stays in the wallet as unallocated money; it never raises the limit by itself.",
          ],
        },
      ],
    },
    {
      id: "settlement",
      heading: "When a market resolves",
      blocks: [
        {
          type: "p",
          text: "Resolved markets settle on their own. A losing position is booked at the settlement price with no sale needed. A winning position is redeemed to pUSD.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Can an agent lose more than I give it?",
      answer:
        "Orders are gated by the agent's free capital, and all live agents together cannot claim more than the wallet holds. Prediction market positions can still go to zero, so an agent can lose the capital it has deployed.",
    },
    {
      question: "Who sets the take-profit and stop-loss?",
      answer:
        "The agent proposes both for every entry, and it cannot enter without them. You can change or clear either level on any open position.",
    },
  ],
  related: ["paper-vs-live-trading", "wallet-and-custody", "how-conduence-agents-trade"],
};

export const walletAndCustody: Article = {
  slug: "wallet-and-custody",
  title: "Is Conduence safe? Wallet, custody and who signs orders",
  description:
    "Where live trading money sits on Conduence: a Polymarket Deposit Wallet held through Privy, signed only by the control plane, withdrawable to one bound address.",
  category: "Money and risk",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**Live trading money on Conduence** sits in a Polymarket Deposit Wallet that Conduence creates for you through [Privy](https://privy.io). It holds pUSD, the dollar token Polymarket settles in, and every live agent on your account trades from it.",
  sections: [
    {
      id: "at-a-glance",
      heading: "At a glance",
      blocks: [
        {
          type: "facts",
          rows: [
            ["Wallet", "One Polymarket Deposit Wallet per account, shared by your live agents"],
            ["Asset", "pUSD"],
            ["Custody", "Custodial. Conduence operates the wallet through Privy; the signing key is generated and kept inside Privy's secure enclave and never reaches Conduence's servers"],
            ["Who signs orders", "Only Conduence's control plane, after checking the wallet, the agent's capital and its limits"],
            ["Can agents see keys?", "No. Agent workers research and decide; they hold no wallet credentials"],
            ["Key export", "Not available. You take money out by withdrawing pUSD"],
            ["Withdrawals", "To one destination address you bind to the wallet. Binding is set once; changing it is a separate, authorized step"],
          ],
        },
      ],
    },
    {
      id: "why-this-design",
      heading: "Why it works this way",
      blocks: [
        {
          type: "p",
          text: "Keeping signing in one place means an agent, however it reasons, can only ask for an order. The control plane decides whether that order fits the agent's capital and risk limits before anything is signed. Binding withdrawals to one address means a stolen session cannot send funds to an attacker's wallet.",
        },
      ],
    },
    {
      id: "risks",
      heading: "Risks to know",
      blocks: [
        {
          type: "ul",
          items: [
            "Agents place live orders without asking you to approve each one. Set limits you are comfortable with and start in paper mode.",
            "Prediction market positions can lose their full value when a market resolves against them.",
            "Polymarket may be unavailable where you live. You must be 18 or older, and you may not use Conduence where it or a connected venue is prohibited. See the [Terms of Service](https://app.conduence.xyz/terms-of-service).",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is Conduence non-custodial?",
      answer:
        "No. The trading wallet is custodial: Conduence operates it through Privy, and there is no private key to export. You can withdraw pUSD to the address bound to your wallet.",
    },
    {
      question: "Are my credits and my trading money the same?",
      answer:
        "No. Credits (Conduence Points) pay for research and agent runs. Trading money is pUSD in your wallet. One never pays for the other.",
    },
  ],
  related: ["risk-limits-and-capital", "paper-vs-live-trading", "pricing-and-credits"],
};
