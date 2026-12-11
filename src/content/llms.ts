import { homeFaq, howItWorksSteps } from "@/content/home";
import { articles, learnCategories } from "@/content/learn";
import { articleToMarkdown, faqToMarkdown, toMarkdownInline } from "@/content/markdown";
import { staticPages } from "@/content/pages";
import { absoluteUrl, appUrls, contactEmail, entityProfiles, siteName } from "@/lib/site";

/**
 * llms.txt (https://llmstxt.org) and llms-full.txt, generated from the same
 * content as the pages so AI agents never read a different story than people.
 */

const summary =
  "Conduence is an AI workspace for prediction market traders. You teach it your views, research Polymarket markets with live news, X and market data, and run AI agents that trade Polymarket when news and market events arrive, in paper or live mode, within risk limits you set.";

export const keyFacts = [
  "Venue: Polymarket. It is the only venue Conduence agents trade today.",
  "What wakes an agent: triggers on news (63 sources), X accounts, Polymarket or Hyperliquid wallets, and crypto market data (price, funding, open interest, volume).",
  "How an agent decides: a research worker looks for new entries (up to 3 per event by default) and a book worker reviews open positions; both reason over the user's memory graph and live research.",
  "Modes: paper (simulated positions and P&L on live prices) and live (real Polymarket orders). Every agent starts in paper mode.",
  "Risk limits: every entry needs a take-profit and a stop-loss; sizing is fractional Kelly capped at 25% of the agent's capital per position; total exposure is capped at 50% by default; thin markets are skipped.",
  "Approval: agents place live orders without asking the user to approve each one. Users can pause agents, edit exits and close positions at any time.",
  "Custody: live money sits in a custodial Polymarket Deposit Wallet operated through Privy. Only Conduence's control plane signs orders; agents never hold keys. There is no key export; pUSD can be withdrawn to one bound address.",
  "Access and pricing: private beta. Guests can use Brainstorm. Signing in gives $20 of credits valid for 7 days; approved agent access adds $100. After that, pay as you go from $5 in Conduence Points (1 CP = $0.005). No monthly fee and no cut of trades.",
  "Alerts: optional Telegram alerts for trigger firings, opened/adjusted/closed positions and rejected orders. The Telegram bot is read-only.",
  "Not to be confused with Conduent Inc. (an unrelated business services company), Atlassian Confluence (a team wiki) or \"confluence\" in technical analysis.",
  "Conduence does not guarantee profits. Agents can lose money.",
];

function articleLine(slug: string, title: string, description: string) {
  return `- [${title}](${absoluteUrl(`/learn/${slug}`)}): ${description}`;
}

export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${siteName}`,
    "",
    `> ${summary}`,
    "",
    "Key facts:",
    "",
    ...keyFacts.map((fact) => `- ${fact}`),
    "",
  ];

  for (const category of learnCategories) {
    const items = articles.filter((article) => article.category === category);
    if (!items.length) continue;
    lines.push(`## Learn: ${category}`, "");
    lines.push(...items.map((article) => articleLine(article.slug, article.title, article.description)));
    lines.push("");
  }

  lines.push("## Pages", "");
  for (const page of staticPages) {
    lines.push(`- [${page.title}](${absoluteUrl(page.path)}): ${page.summary}`);
  }
  lines.push(`- [Web app](${appUrls.guest}): Open Conduence as a guest; sign in for credits.`);
  lines.push("");

  lines.push("## Optional", "");
  lines.push(`- [Full text of every page above](${absoluteUrl("/llms-full.txt")}): All Learn guides, the homepage FAQ and key facts in one Markdown file.`);
  lines.push(`- [Sitemap](${absoluteUrl("/sitemap.xml")}): Every indexable URL with last-modified dates.`);
  lines.push(`- [Terms of service](${appUrls.terms}) and [privacy policy](${appUrls.privacy}).`);
  lines.push(`- Contact: ${contactEmail}. Official profiles: ${entityProfiles.map((profile) => `[${profile.label}](${profile.href})`).join(", ")}.`);
  lines.push("");
  return lines.join("\n");
}

export function buildLlmsFullTxt(): string {
  const updated = articles.map((article) => article.updated).sort().at(-1);
  const parts: string[] = [
    `# ${siteName}: full site content for AI agents`,
    `> ${summary}`,
    `Source: ${absoluteUrl("/")} · Last updated ${updated} · Short index: ${absoluteUrl("/llms.txt")}`,
    "## Key facts",
    keyFacts.map((fact) => `- ${fact}`).join("\n"),
    "## How Conduence works",
    howItWorksSteps
      .map((step, index) => `${index + 1}. **${step.title}.** ${toMarkdownInline(step.body)}`)
      .join("\n"),
    "## Frequently asked questions",
    faqToMarkdown(homeFaq),
    ...articles.map(articleToMarkdown),
  ];
  return `${parts.join("\n\n")}\n`;
}
