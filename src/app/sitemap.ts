import type { MetadataRoute } from "next";

import { articles } from "@/content/learn";
import { staticPages } from "@/content/pages";
import { absoluteUrl } from "@/lib/site";

/**
 * Every canonical, indexable URL. URLs match each page's canonical tag exactly
 * (homepage without a trailing slash). lastmod comes from content dates.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = staticPages.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.updated,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const learn = articles.map((article) => ({
    url: absoluteUrl(`/learn/${article.slug}`),
    lastModified: article.updated,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...pages, ...learn];
}
