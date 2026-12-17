import type { Article } from "@/content/types";

export const whatIsConduence: Article = {
  slug: "what-is-conduence",
  title: "What is Conduence? AI trading agents for Polymarket",
  description:
    "Conduence is an AI workspace for prediction market traders: teach it your views, research markets, and run agents that trade Polymarket on news and events.",
  category: "Getting started",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**Conduence** is an AI workspace for prediction market traders. You teach it what you believe, research a thesis against live markets and news, and then hand that thesis to **agents**: AI traders that wake when a news story, an X post, a wallet move or a market signal arrives, check it against your views, and decide whether to open or close positions on [Polymarket](https://polymarket.com). Agents run in paper mode with simulated money or in live mode with real money, within limits you set.",
  sections: [
    {
      id: "at-a-glance",
      heading: "Conduence at a glance",
      blocks: [
        {
          type: "facts",
          rows: [
            ["What it is", "An AI workspace and trading agents for prediction markets"],
            ["Venue", "Polymarket. It is the only venue agents trade today"],
            ["Who it is for", "Traders who already have views on politics, macro, crypto or world events and want them acted on while they are away"],
            ["What wakes an agent", "News, X posts, wallet activity and crypto market signals. See [Triggers](/learn/triggers)"],
            ["Modes", "Paper (simulated positions and P&L) and live (real orders). See [Paper vs live](/learn/paper-vs-live-trading)"],
            ["Limits", "Every entry needs a take-profit and a stop-loss, plus exposure caps and liquidity checks. See [Risk limits](/learn/risk-limits-and-capital)"],
            ["Money", "Trading money sits in a Polymarket Deposit Wallet held through Privy. See [Wallet and custody](/learn/wallet-and-custody)"],
            ["Pricing", "$20 of credits at sign-in (valid 7 days), $100 more when agent access is approved, then pay as you go. See [Pricing](/learn/pricing-and-credits)"],
            ["Access", "Private beta. Anyone can look around as a guest; trading agents need approval"],
            ["Where you use it", "The web app at [app.conduence.xyz](https://app.conduence.xyz), with optional Telegram alerts"],
          ],
        },
      ],
    },
    {
      id: "what-it-does",
      heading: "What Conduence does",
      blocks: [
        {
          type: "p",
          text: "Prediction markets often react to news more slowly than liquid financial markets. A trader who reads a headline, checks it against a view they already hold, and acts within minutes can find prices that have not caught up. Doing that by hand means watching feeds all day. Conduence does the watching and the first pass of reasoning for you, using your own views rather than a generic model of the world.",
        },
        {
          type: "ul",
          items: [
            "**Shape.** Teach Conduence your beliefs, preferences and causal views by text or voice. They are saved to a memory graph you can inspect.",
            "**Brainstorm.** Research a thesis with your memory plus live news, X, web, market and smart-money data. A thesis is saved only when you ask.",
            "**Agents.** Give an agent instructions, your memory graphs, tools and triggers. When a trigger fires, it researches, decides, and enters or exits positions within its limits.",
            "**Trace.** Every agent run keeps its tool calls, evidence for and against the thesis, the markets it opened and skipped, and the exit plan.",
            "**Alerts.** Optional Telegram messages when a trigger fires or a position opens, changes or closes.",
          ],
        },
        {
          type: "p",
          text: "The full loop is described in [How Conduence agents trade](/learn/how-conduence-agents-trade).",
        },
      ],
    },
    {
      id: "not-to-be-confused-with",
      heading: "Not to be confused with",
      blocks: [
        {
          type: "ul",
          items: [
            "**Conduent**, the New Jersey business services company. Search engines often treat \"Conduence\" as a misspelling of it; the two are unrelated.",
            "**Confluence by Atlassian**, the team wiki. Different spelling, different product.",
            "**\"Confluence\" in technical analysis**, where several signals line up on one price level. Conduence is a product name, not a trading pattern.",
            "**Copy-trading tools**, which mirror another wallet's trades. Conduence agents act on your own views and rules. Following a wallet is possible only as one input, through a wallet trigger.",
          ],
        },
      ],
    },
    {
      id: "who-it-is-for",
      heading: "Who it is for",
      blocks: [
        {
          type: "p",
          text: "Conduence suits traders who already form views on events (elections, Fed decisions, geopolitics, crypto prices) and lose trades because they cannot watch every source at once. It does not suit people looking for guaranteed returns. Agents can and do lose money, and prediction markets can move against any thesis.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is Conduence related to Conduent?",
      answer:
        "No. Conduence (conduence.xyz) is an independent AI trading agent platform for prediction markets. It has no connection to Conduent Inc., the business services company.",
    },
    {
      question: "Is Conduence a Polymarket trading bot?",
      answer:
        "Partly. Its agents place orders on Polymarket, but they are not fixed-rule bots. Each one reasons over your saved views and live research when an event arrives, and every entry must come with a take-profit and a stop-loss.",
    },
    {
      question: "Does Conduence support Kalshi or other venues?",
      answer: "Not today. Polymarket is the only venue agents trade.",
    },
    {
      question: "Can I use Conduence without trading real money?",
      answer:
        "Yes. Agents start in paper mode, which simulates positions and P&L against live market data. Live trading is a separate step that needs approval and a funded wallet.",
    },
    {
      question: "Is Conduence open to everyone?",
      answer:
        "It is in private beta. You can open the app as a guest and use Brainstorm right away. Signing in gives $20 of credits for 7 days. Trading agents open after your account is approved.",
    },
  ],
  related: ["getting-started", "how-conduence-agents-trade", "pricing-and-credits", "glossary"],
};

export const gettingStarted: Article = {
  slug: "getting-started",
  title: "How to start with Conduence: guest mode, credits and agent access",
  seoTitle: "How to start with Conduence: guest mode and credits",
  description:
    "From guest mode to your first agent: what you can do without an account, what the $20 sign-in credit covers, and how agent access and live trading open up.",
  category: "Getting started",
  published: "2026-12-11",
  updated: "2026-12-11",
  intro:
    "**Getting started with Conduence** takes four steps: look around as a guest, sign in for free credits, teach it your views, then request agent access and run an agent in paper mode before going live.",
  sections: [
    {
      id: "steps",
      heading: "Step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "**Open the app as a guest.** [Launch the app](https://app.conduence.xyz/desk) and use Brainstorm with no account. Guests get a small research budget, and chats stay in your browser.",
            "**Sign in.** Your account gets $20 of credits, valid for 7 days. Use them for Shape, Brainstorm, voice and research.",
            "**Teach it your views.** In Shape, tell Conduence what you believe and why. In Brainstorm, test a thesis against live data and save the ones that hold. See [Shape, Brainstorm and memory](/learn/memory-shape-brainstorm).",
            "**Request agent access.** Agents are behind an approval step during the private beta. When your access is approved, your account gets $100 of credits.",
            "**Create an agent in paper mode.** Write its instructions, pick its memory graphs, tools and triggers, and set its limits. Paper mode simulates trades against live prices.",
            "**Go live when the trace looks right.** Live trading needs a funded wallet, capital the wallet can back, and an explicit confirmation. See [Paper vs live trading](/learn/paper-vs-live-trading).",
          ],
        },
      ],
    },
    {
      id: "what-each-stage-unlocks",
      heading: "What each stage unlocks",
      blocks: [
        {
          type: "table",
          rows: [
            ["Stage", "You can", "Credits"],
            ["Guest", "Brainstorm, browse the tool Library and starter triggers", "A small guest budget"],
            ["Signed in", "Shape, Brainstorm, voice, memory graphs, triggers", "$20, valid 7 days"],
            ["Agent access approved", "Create agents and run them in paper mode", "$100"],
            ["Live", "Agents place real orders on Polymarket from your trading wallet", "Pay as you go from $5"],
          ],
        },
        {
          type: "p",
          text: "Credits pay for usage only. They are separate from the money you trade with. See [Pricing and credits](/learn/pricing-and-credits).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Do I need to know how to code?",
      answer:
        "No. You set up agents in the app with plain-language instructions, menus for tools and triggers, and number fields for limits.",
    },
    {
      question: "How long does agent approval take?",
      answer:
        "It is reviewed by hand during the private beta. Join the waitlist on [conduence.xyz](/#cta) or [talk to the founder](/talk-to-founder) to ask about timing.",
    },
  ],
  related: ["what-is-conduence", "paper-vs-live-trading", "pricing-and-credits"],
};
