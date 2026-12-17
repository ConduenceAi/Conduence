import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CTA } from "@/components/landing/Sections";
import { Nav } from "@/components/landing/Nav";
import { ArticleView } from "@/components/learn/ArticleView";
import { articles, getArticle, learnPageTitle } from "@/content/learn";
import { pageMetadata } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const { title, absolute } = learnPageTitle(article);
  return pageMetadata({
    title,
    absoluteTitle: absolute,
    description: article.description,
    path: `/learn/${article.slug}`,
    type: "article",
    publishedTime: article.published,
    modifiedTime: article.updated,
  });
}

export default async function LearnArticleRoute({ params }: { params: Params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <Nav />
      <ArticleView article={article} />
      <CTA />
    </>
  );
}
