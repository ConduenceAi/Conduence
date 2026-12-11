import Link from "next/link";

import { Blocks, Inline } from "@/components/content/RichText";
import { JsonLdScript, organizationId, websiteId } from "@/components/seo/JsonLd";
import { toPlainText } from "@/content/markdown";
import { articleWordCount, getArticle } from "@/content/learn";
import type { Article } from "@/content/types";
import { absoluteUrl, appUrls } from "@/lib/site";

const ui = "[font-family:var(--font-ui),system-ui,sans-serif]";

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function categoryId(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function articleSchema(article: Article) {
  const url = absoluteUrl(`/learn/${article.slug}`);
  const graph: object[] = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: article.title,
      description: article.description,
      datePublished: article.published,
      dateModified: article.updated,
      inLanguage: "en",
      articleSection: article.category,
      wordCount: articleWordCount(article),
      author: { "@id": organizationId },
      publisher: { "@id": organizationId },
      isPartOf: { "@id": websiteId },
      mainEntityOfPage: url,
      image: absoluteUrl("/og.jpg"),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Learn", item: absoluteUrl("/learn") },
        { "@type": "ListItem", position: 2, name: article.title, item: url },
      ],
    },
  ];
  if (article.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: article.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: toPlainText(item.answer) },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export function ArticleView({ article }: { article: Article }) {
  const minutes = Math.max(1, Math.round(articleWordCount(article) / 220));
  const toc = [
    ...article.sections.map((section) => ({ id: section.id, heading: section.heading })),
    ...(article.faq?.length ? [{ id: "faq", heading: "Frequently asked questions" }] : []),
  ];
  const related = (article.related ?? [])
    .map((slug) => getArticle(slug))
    .filter((item): item is Article => Boolean(item));

  return (
    <main className="min-h-screen bg-white text-[#140206]">
      <JsonLdScript data={articleSchema(article)} />
      <article className="mx-auto w-full max-w-3xl px-6 pb-20 pt-32 md:pt-40 lg:px-8">
        <nav aria-label="Breadcrumb" className={`mb-6 text-[12px] uppercase tracking-[0.12em] text-[#626262] ${ui}`}>
          <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
            <li>
              <Link href="/learn" className="hover:text-[#140206]">
                Learn
              </Link>
            </li>
            <li aria-hidden="true">·</li>
            <li>
              <Link href={`/learn#${categoryId(article.category)}`} className="hover:text-[#140206]">
                {article.category}
              </Link>
            </li>
          </ol>
        </nav>

        <h1 className="m-0 text-[clamp(2.1rem,6vw,3.4rem)] font-normal leading-[1.05] tracking-[-0.03em] [font-family:var(--font-display),Georgia,serif]">
          {article.title}
        </h1>
        <p className={`m-0 mt-4 text-[13px] text-[#626262] ${ui}`}>
          Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time> · {minutes} min read
        </p>
        <p className={`m-0 mt-5 text-[1.15rem] leading-relaxed text-black/70 ${ui}`}>{article.description}</p>

        {toc.length > 2 ? (
          <nav
            aria-label="On this page"
            className="mt-8 border-[2.5px] border-[#140206] bg-[#F5F4F1] p-5 shadow-[5px_5px_0_0_#140206]"
          >
            <p className={`m-0 mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#515151] ${ui}`}>
              On this page
            </p>
            <ol className={`m-0 flex list-decimal flex-col gap-1.5 pl-5 text-[0.95rem] ${ui}`}>
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="underline-offset-[3px] hover:underline">
                    {item.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <p className={`m-0 mt-10 text-[1.05rem] leading-[1.75] text-black/85 ${ui}`}>
          <Inline text={article.intro} />
        </p>

        {article.sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id} className="mt-12">
            <h2
              id={section.id}
              className="m-0 mb-5 scroll-mt-28 text-[clamp(1.5rem,3.4vw,2rem)] font-normal leading-tight tracking-[-0.025em] [font-family:var(--font-display),Georgia,serif]"
            >
              {section.heading}
            </h2>
            <Blocks blocks={section.blocks} />
          </section>
        ))}

        {article.faq?.length ? (
          <section aria-labelledby="faq" className="mt-14">
            <h2
              id="faq"
              className="m-0 mb-6 scroll-mt-28 text-[clamp(1.5rem,3.4vw,2rem)] font-normal leading-tight tracking-[-0.025em] [font-family:var(--font-display),Georgia,serif]"
            >
              Frequently asked questions
            </h2>
            <div className="flex flex-col gap-6">
              {article.faq.map((item) => (
                <div key={item.question} className="border-t border-black/10 pt-5">
                  <h3 className={`m-0 text-[1.08rem] font-semibold leading-snug ${ui}`}>{item.question}</h3>
                  <p className={`m-0 mt-2 text-[1rem] leading-[1.7] text-black/80 ${ui}`}>
                    <Inline text={item.answer} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <aside className="mt-16 border-[2.5px] border-[#140206] bg-[#d7f0f8] p-6 shadow-[5px_5px_0_0_#140206] md:p-8">
          <p className="m-0 text-[1.6rem] leading-tight tracking-[-0.02em] [font-family:var(--font-display),Georgia,serif]">
            Try Conduence
          </p>
          <p className={`m-0 mt-3 text-[1rem] leading-relaxed text-black/75 ${ui}`}>
            Look around the app as a guest, or sign in to get $20 of credits to try it. Agents that trade
            open after your account is approved.
          </p>
          <div className={`mt-5 flex flex-wrap gap-3 text-[12px] font-medium uppercase tracking-[0.12em] ${ui}`}>
            <a
              href={appUrls.guest}
              className="inline-flex h-11 items-center border-[2.5px] border-[#140206] bg-[#48A8D0] px-4 transition-colors hover:bg-[#3b96bc]"
            >
              Launch app
            </a>
            <Link
              href="/talk-to-founder"
              className="inline-flex h-11 items-center border-[2.5px] border-[#140206] bg-white px-4 transition-colors hover:bg-[#f4f1ea]"
            >
              Talk to the founder
            </Link>
          </div>
        </aside>

        {related.length ? (
          <section aria-labelledby="related" className="mt-14">
            <h2
              id="related"
              className={`m-0 mb-5 text-xs font-medium uppercase tracking-[0.12em] ${ui}`}
            >
              Related
            </h2>
            <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/learn/${item.slug}`}
                    className="block h-full border-[2.5px] border-[#140206] bg-white p-5 shadow-[5px_5px_0_0_#140206] transition-shadow hover:shadow-[8px_8px_0_0_#140206]"
                  >
                    <span className="block text-[1.2rem] leading-snug [font-family:var(--font-display),Georgia,serif]">
                      {item.title}
                    </span>
                    <span className={`mt-2 block text-[0.9rem] leading-relaxed text-black/65 ${ui}`}>
                      {item.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </main>
  );
}
