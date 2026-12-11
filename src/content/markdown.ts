import type { Article, Block, Faq } from "@/content/types";
import { absoluteUrl } from "@/lib/site";

/** Inline syntax shared by RichText (HTML) and the Markdown below: `[label](href)` and `**bold**`. */
export const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** Plain text for JSON-LD: links keep their label, bold markers are dropped. */
export function toPlainText(text: string): string {
  return text.replace(INLINE, (_match, label: string | undefined, _href, bold: string | undefined) => label ?? bold ?? "");
}

/** Markdown with site-relative links made absolute, for llms-full.txt. */
export function toMarkdownInline(text: string): string {
  return text.replace(/\]\((\/[^)\s]*)\)/g, (_match, path: string) => `](${absoluteUrl(path)})`);
}

function tableRow(cells: string[]) {
  return `| ${cells.map((cell) => toMarkdownInline(cell).replace(/\|/g, "\\|")).join(" | ")} |`;
}

export function blockToMarkdown(block: Block): string {
  switch (block.type) {
    case "p":
      return toMarkdownInline(block.text);
    case "note":
      return `> ${toMarkdownInline(block.text)}`;
    case "ul":
      return block.items.map((item) => `- ${toMarkdownInline(item)}`).join("\n");
    case "ol":
      return block.items.map((item, index) => `${index + 1}. ${toMarkdownInline(item)}`).join("\n");
    case "facts":
      return [tableRow(["", ""]), "| --- | --- |", ...block.rows.map((row) => tableRow(row))].join("\n");
    case "table": {
      const [head, ...rows] = block.rows;
      return [tableRow(head), `| ${head.map(() => "---").join(" | ")} |`, ...rows.map(tableRow)].join("\n");
    }
  }
}

export function faqToMarkdown(faq: Faq[], level = "###"): string {
  return faq.map((item) => `${level} ${item.question}\n\n${toMarkdownInline(item.answer)}`).join("\n\n");
}

export function articleToMarkdown(article: Article): string {
  const parts = [
    `## ${article.title}`,
    `URL: ${absoluteUrl(`/learn/${article.slug}`)} · Updated ${article.updated}`,
    `> ${article.description}`,
    toMarkdownInline(article.intro),
  ];
  for (const section of article.sections) {
    parts.push(`### ${section.heading}`);
    parts.push(...section.blocks.map(blockToMarkdown));
  }
  if (article.faq?.length) {
    parts.push("### Frequently asked questions");
    parts.push(faqToMarkdown(article.faq, "####"));
  }
  return parts.join("\n\n");
}
