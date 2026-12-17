import Link from "next/link";

import { CTA } from "@/components/landing/Sections";
import { Nav } from "@/components/landing/Nav";
import { categoryId, formatDate } from "@/components/learn/ArticleView";
import { JsonLdScript, websiteId } from "@/components/seo/JsonLd";
import { articles, learnCategories } from "@/content/learn";
import { absoluteUrl, pageMetadata } from "@/lib/site";

const title = "Learn: AI agents for prediction market trading";
const description =
  "Guides to Conduence: how its AI agents trade Polymarket on news and market events, how paper and live mode work, and what credits cost.";

export const metadata = pageMetadata({ title, description, path: "/learn" });

const ui = "[font-family:var(--font-ui),system-ui,sans-serif]";

export default function LearnRoute() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl("/learn")}#page`,
    name: title,
    description,
    url: absoluteUrl("/learn"),
    isPartOf: { "@id": websiteId },
    hasPart: articles.map((article) => ({
      "@type": "Article",
      headline: article.title,
      url: absoluteUrl(`/learn/${article.slug}`),
      dateModified: article.updated,
    })),
  };

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-white text-[#140206]">
        <JsonLdScript data={schema} />
        <div className="mx-auto w-full max-w-5xl px-6 pb-20 pt-32 md:pt-40 lg:px-8">
          <div className="mb-12 max-w-2xl md:mb-16">
            <p className={`m-0 mb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#626262] ${ui}`}>
              Learn
            </p>
            <h1 className="m-0 text-[clamp(2.4rem,7vw,4.5rem)] font-normal leading-none tracking-[-0.03em] [font-family:var(--font-display),Georgia,serif]">
              How Conduence works
            </h1>
            <p className={`m-0 mt-5 max-w-xl text-lg leading-relaxed text-[#626262] md:text-xl ${ui}`}>
              Guides to the AI trading agents Conduence runs on Polymarket: what they read, how they decide,
              what limits you set, and what it costs. For outside research on AI and trading, see the{" "}
              <Link href="/reading-list" className="underline decoration-[#48A8D0] decoration-2 underline-offset-[3px]">
                reading list
              </Link>
              .
            </p>
          </div>

          {learnCategories.map((category) => {
            const items = articles.filter((article) => article.category === category);
            if (!items.length) return null;
            const id = categoryId(category);
            return (
              <section key={category} aria-labelledby={id} className="mb-14">
                <h2
                  id={id}
                  className="m-0 mb-6 scroll-mt-28 text-[clamp(1.5rem,3.4vw,2rem)] font-normal tracking-[-0.025em] [font-family:var(--font-display),Georgia,serif]"
                >
                  {category}
                </h2>
                <ul className="m-0 grid list-none gap-7 p-0 md:grid-cols-2 md:gap-8">
                  {items.map((article) => (
                    <li key={article.slug}>
                      <Link
                        href={`/learn/${article.slug}`}
                        className="group flex h-full flex-col border-[2.5px] border-[#140206] bg-white p-4 text-inherit no-underline shadow-[5px_5px_0_0_#140206] transition-shadow hover:shadow-[8px_8px_0_0_#140206] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#140206] motion-reduce:transition-none"
                      >
                        <span className="flex flex-1 flex-col bg-[#F5F4F1] p-5 md:p-6">
                          <span className="block text-[1.45rem] font-normal leading-tight tracking-[-0.02em] [font-family:var(--font-display),Georgia,serif] md:text-[1.6rem]">
                            {article.title}
                          </span>
                          <span className={`mt-4 block text-sm leading-relaxed text-[#515151] ${ui}`}>
                            {article.description}
                          </span>
                        </span>
                        <span className={`mt-4 flex items-center justify-between gap-3 px-2 py-1 text-xs font-medium uppercase tracking-[0.1em] ${ui}`}>
                          <span>Updated {formatDate(article.updated)}</span>
                          <span aria-hidden="true">→</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </main>
      <CTA />
    </>
  );
}
