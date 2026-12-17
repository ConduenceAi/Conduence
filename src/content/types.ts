/**
 * Content model for the Learn hub, the homepage FAQ and llms-full.txt.
 *
 * Text fields accept two inline forms only: `[label](/path-or-url)` links and
 * `**bold**`. The same strings render as HTML (RichText) and as Markdown
 * (llms-full.txt), so there is a single copy of every fact.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** Two-column fact table, e.g. "at a glance". */
  | { type: "facts"; rows: [label: string, value: string][] }
  /** Multi-column comparison table. The first row is the header. */
  | { type: "table"; rows: string[][] }
  | { type: "note"; text: string };

export type Section = {
  /** Anchor id, kebab-case. */
  id: string;
  heading: string;
  blocks: Block[];
};

export type Faq = { question: string; answer: string };

export type LearnCategory = "Getting started" | "How agents trade" | "Money and risk" | "Pricing and access";

export type Article = {
  slug: string;
  /** H1, and the <title> when there is no `seoTitle`. Phrase it the way people search. */
  title: string;
  /**
   * Shorter <title> for search results when `title` would render over 60
   * characters. A title that names Conduence is used as-is; any other gets
   * " | Conduence" (12 characters) appended. See `learnPageTitle`.
   */
  seoTitle?: string;
  /** Meta description and the summary under the H1. 120–160 characters. */
  description: string;
  category: LearnCategory;
  /** ISO dates (YYYY-MM-DD). Bump `updated` whenever a fact changes. */
  published: string;
  updated: string;
  /** Opening paragraph. Start with a bold definition of the subject. */
  intro: string;
  sections: Section[];
  faq?: Faq[];
  /** Slugs of related articles. */
  related?: string[];
};
