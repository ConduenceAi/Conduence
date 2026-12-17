import { blockToMarkdown } from "@/content/markdown";
import type { Article, LearnCategory } from "@/content/types";

import { gettingStarted, whatIsConduence } from "./getting-started";
import { howAgentsTrade, memoryShapeBrainstorm, triggers } from "./how-agents-trade";
import { paperVsLive, riskLimits, walletAndCustody } from "./money-and-risk";
import { glossary, pricingAndCredits } from "./pricing-and-access";

/**
 * Learn hub articles, in display order. Facts here were checked against the
 * Conduence_Core code on 2026-12-11; when the product changes, update the
 * article and bump its `updated` date (the sitemap and schema read it).
 */
export const articles: Article[] = [
  whatIsConduence,
  gettingStarted,
  glossary,
  howAgentsTrade,
  triggers,
  memoryShapeBrainstorm,
  paperVsLive,
  riskLimits,
  walletAndCustody,
  pricingAndCredits,
];

export const learnCategories: LearnCategory[] = [
  "Getting started",
  "How agents trade",
  "Money and risk",
  "Pricing and access",
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

/**
 * The article's <title>: `seoTitle` when set, else `title`. A title that
 * already names Conduence is used as-is (absolute), so it never ends in
 * "on Conduence | Conduence"; any other gets the " | Conduence" suffix.
 */
export function learnPageTitle(article: Article): { title: string; absolute: boolean } {
  const title = article.seoTitle ?? article.title;
  return { title, absolute: title.includes("Conduence") };
}

export function articleWordCount(article: Article): number {
  const text = [
    article.intro,
    ...article.sections.flatMap((section) => [section.heading, ...section.blocks.map(blockToMarkdown)]),
    ...(article.faq ?? []).flatMap((item) => [item.question, item.answer]),
  ].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

const slugs = new Set<string>();
for (const article of articles) {
  if (slugs.has(article.slug)) throw new Error(`Duplicate Learn slug: ${article.slug}`);
  slugs.add(article.slug);
}
