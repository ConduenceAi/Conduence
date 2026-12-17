import type { Article } from "@/content/types";

export const howAgentsTrade: Article = {
  slug: "how-conduence-agents-trade",
  title: "How Conduence AI agents trade Polymarket, from event to order",
  seoTitle: "How Conduence AI agents trade on Polymarket",
  description:
    "What happens when a trigger fires: the research worker looks for entries, the book worker reviews open positions, and the control plane checks limits and signs.",
  category: "How agents trade",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**A Conduence agent** is an AI trader with your instructions, your memory graphs, a set of research tools and a set of triggers. It sleeps until a trigger fires. Each time it wakes, it researches the event, reasons over your saved views, and either places orders on Polymarket or does nothing. Each run is recorded so you can see why.",
  sections: [
    {
      id: "the-loop",
      heading: "The loop, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "**A trigger fires.** A news story, an X post, a wallet trade or a market signal matches one of the agent's [triggers](/learn/triggers).",
            "**The dispatcher wakes the agent.** It starts a research worker, and also a book worker if the agent holds open positions.",
            "**The research worker looks for entries.** It loads context (your memory, the event, the agent's open book), reasons about which Polymarket markets the event moves, and decides to enter or skip. By default it can open up to 3 positions per wake; you can set this from 1 to 10.",
            "**The book worker reviews what you hold.** It starts from your open positions and can exit or adjust them. It can never open new ones.",
            "**The control plane checks and signs.** Decisions come back as order intents. The control plane checks the wallet, the agent's capital and its risk limits, signs through Privy, and sends the order to Polymarket. In paper mode it books a simulated fill instead.",
            "**Everything is recorded.** The run keeps its tool calls, evidence, decision and exit plan in the agent's Trace.",
          ],
        },
        {
          type: "note",
          text: "Workers research through a tool server with per-agent tool limits. They never hold wallet keys; only the control plane can sign an order.",
        },
      ],
    },
    {
      id: "what-an-agent-is-made-of",
      heading: "What you set on an agent",
      blocks: [
        {
          type: "facts",
          rows: [
            ["Instructions", "A plain-language prompt: what to trade, what to avoid, how to think"],
            ["Model", "GPT-6 Sol by default, or Grok 4.7 or DeepSeek V4.1 Flash, with a reasoning-effort level (as of Dec 2026)"],
            ["Memory", "One or more memory graphs in priority order, how far to search them (1 to 3 hops) and how loosely to match"],
            ["Tools", "Research tools for markets, news, X, the web, wallets and smart money. Market search is always on"],
            ["Triggers", "The events that wake it. See [Triggers](/learn/triggers)"],
            ["Sizing and limits", "Capital, position sizing and risk limits. See [Risk limits](/learn/risk-limits-and-capital)"],
            ["Mode", "Paper (default) or live. See [Paper vs live](/learn/paper-vs-live-trading)"],
          ],
        },
      ],
    },
    {
      id: "time-awareness",
      heading: "How agents keep beliefs current",
      blocks: [
        {
          type: "p",
          text: "Each wake records one timestamp and uses it everywhere in that run. Memories carry valid-from and expiry dates, and expired or invalidated beliefs are filtered out before the agent reasons. An agent also refuses a market that settles after the horizon of the belief it is trading on, so a view about this week is not used to buy a contract that resolves next year.",
        },
      ],
    },
    {
      id: "trace",
      heading: "Reading a run in Trace",
      blocks: [
        {
          type: "p",
          text: "Open any agent run to see each tool call with its latency and any error, how much evidence supported or contradicted the thesis, which markets the agent opened and which it skipped, and the entry thesis and exit plan for every position version. When a decision looks wrong, Trace shows which input led to it.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Do I approve each trade before it is placed?",
      answer:
        "No. In live mode an agent places orders on its own within the limits you set, and the Terms of Service say so. You stay in control by setting those limits, pausing the agent, editing take-profit and stop-loss levels, or closing a position yourself. Telegram alerts tell you when it acts.",
    },
    {
      question: "How many trades can an agent make from one event?",
      answer:
        "A research wake can open up to 3 new positions by default. You can set this from 1 to 10 per agent, and a separate risk limit caps new positions per event.",
    },
    {
      question: "Can an agent trade anything other than Polymarket?",
      answer: "No. Polymarket is the only venue today.",
    },
  ],
  related: ["triggers", "risk-limits-and-capital", "memory-shape-brainstorm"],
};

export const triggers: Article = {
  slug: "triggers",
  title: "Triggers: the news, X, wallet and market events that wake an agent",
  seoTitle: "Polymarket AI agent triggers: news, X, wallets",
  description:
    "Conduence agents wake on four trigger types: news, X posts, wallet activity and crypto market signals. What each one watches, how often, and what it costs.",
  category: "How agents trade",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**A trigger** is a saved watcher that wakes an agent when its conditions match. Agents do nothing between triggers, so the triggers you pick decide what an agent pays attention to.",
  sections: [
    {
      id: "trigger-types",
      heading: "The four trigger types",
      blocks: [
        {
          type: "table",
          rows: [
            ["Type", "What it watches", "Checked every"],
            ["News", "63 news sources, filtered by keywords (contains or exact), coin and news score", "60 seconds by default"],
            ["X", "Accounts you choose, across 13 kinds of activity: new posts, replies, quotes, reposts, follows and profile changes", "60 seconds by default"],
            ["Wallet", "A Polymarket wallet or a Hyperliquid perps wallet", "60 seconds by default"],
            ["Market", "Price, open interest, funding, volume and whale positions for 29 major coins on Binance, OKX, Bybit, Hyperliquid and Aster, over 1 to 18 minute windows", "300 seconds by default"],
          ],
        },
        {
          type: "p",
          text: "No trigger checks more often than every 30 seconds. Conditions inside a group must all match, and any one group can fire the trigger.",
        },
      ],
    },
    {
      id: "choosing-triggers",
      heading: "Choosing triggers for prediction markets",
      blocks: [
        {
          type: "ul",
          items: [
            "**Politics and world events:** news triggers with precise phrases work better than single broad words, which fire on noise.",
            "**People who move markets:** X triggers on the accounts whose posts resolve or move a market.",
            "**Smart money:** wallet triggers on Polymarket wallets you trust as a signal, as one input among several.",
            "**Crypto price markets:** market triggers on BTC or ETH moves, funding or open interest, for Polymarket's crypto up/down and price-target markets.",
          ],
        },
        {
          type: "p",
          text: "Conduence ships five starter triggers for news and market events. Turning one on copies it to your account, where you can edit it.",
        },
      ],
    },
    {
      id: "cost",
      heading: "What triggers cost",
      blocks: [
        {
          type: "p",
          text: "Each firing that wakes an agent costs 0.5 CP ($0.0025). The agent's research and reasoning during the wake are billed separately. See [Pricing and credits](/learn/pricing-and-credits).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "How fast does an agent react to news?",
      answer:
        "News, X and wallet triggers are checked every 60 seconds by default and never less than 30 seconds apart. The agent then needs time to research and reason before any order goes out.",
    },
    {
      question: "Can one trigger wake several agents?",
      answer: "Yes. Each agent lists the triggers it listens to, and a firing wakes every agent that uses it.",
    },
  ],
  related: ["how-conduence-agents-trade", "pricing-and-credits"],
};

export const memoryShapeBrainstorm: Article = {
  slug: "memory-shape-brainstorm",
  title: "Teach an AI trading agent your views: Shape, Brainstorm and memory",
  seoTitle: "Teach an AI trading agent your views",
  description:
    "How Conduence learns how you think: Shape saves your beliefs to a memory graph, Brainstorm tests a thesis on live data, and agents read both before they trade.",
  category: "How agents trade",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**Conduence's memory** is a knowledge graph of your beliefs, preferences and causal views. Agents read it on every wake, so they reason from where you stand instead of from a blank prompt.",
  sections: [
    {
      id: "shape",
      heading: "Shape: teach it what you believe",
      blocks: [
        {
          type: "p",
          text: "Shape is a chat mode, by text or voice, for telling Conduence what you think and why. Durable views (\"a shutdown deal before the deadline is unlikely while X holds\") are saved to your memory graph as entities and relations you can inspect and edit. You can keep several graphs, for example one per topic, and give each agent the graphs it should use, in priority order.",
        },
      ],
    },
    {
      id: "brainstorm",
      heading: "Brainstorm: test a thesis before money moves",
      blocks: [
        {
          type: "p",
          text: "Brainstorm reasons over your memory plus live sources: news, X, the web, Polymarket markets and smart-money wallet activity. Use it to challenge a view, find the markets it touches, and check prices. It does not write to memory unless you save a thesis.",
        },
      ],
    },
    {
      id: "how-agents-use-memory",
      heading: "How agents use it",
      blocks: [
        {
          type: "ul",
          items: [
            "Each agent searches its memory graphs, highest priority first, up to 1 to 3 hops from the event's entities.",
            "Beliefs that have expired or been invalidated are filtered out before the agent reasons.",
            "The agent's decision record shows which beliefs and which evidence it used.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is Shape free?",
      answer:
        "No. Shape, Brainstorm and voice use credits like the rest of the app. Your sign-in credit covers them while you try Conduence. See [Pricing and credits](/learn/pricing-and-credits).",
    },
    {
      question: "Who can see my memory graph?",
      answer: "It is scoped to your account. Agents you create read it; other users cannot.",
    },
  ],
  related: ["how-conduence-agents-trade", "what-is-conduence"],
};
