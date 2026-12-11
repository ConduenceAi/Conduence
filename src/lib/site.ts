import type { Metadata } from "next";

import { APP_GUEST_URL, APP_LOGIN_URL } from "./login";

const DEFAULT_SITE_URL = "https://conduence.xyz";

/**
 * One source of truth for how the site names and describes Conduence.
 * Page metadata, JSON-LD, the sitemap, llms.txt and the Learn pages all read
 * from here, so search engines and AI agents see the same words everywhere.
 */
export const siteName = "Conduence";

/** Short brand line, shown under the hero heading. */
export const siteTagline =
  "AI trading agents for Polymarket and prediction markets. Teach Conduence how you think, and its agents act on news and market events within your rules.";

/**
 * Homepage <title>, 50–60 characters. Brand first: Google folds the bare query
 * "conduence" into "Conduent", so the homepage has to lead with the exact name.
 */
export const homeTitle = "Conduence: AI Trading Agents for Prediction Markets";

/** Other names people and search engines use for Conduence (schema.org alternateName). */
export const siteAlternateNames = ["Conduence AI", "ConduenceAI", "conduence.xyz"];

/**
 * Entity disambiguation (schema.org disambiguatingDescription). Search engines
 * treat "conduence" as a misspelling of Conduent; this says plainly they differ.
 */
export const siteDisambiguation =
  "Conduence (conduence.xyz) is an AI trading agent platform for Polymarket and prediction markets. It is not Conduent Inc., the business services company, and not Atlassian Confluence.";

/** Default meta description: 120–160 characters. */
export const siteDescription =
  "Conduence runs AI trading agents for Polymarket. Teach it your views, and agents act on news and market events within your rules, in paper or live mode.";

export const contactEmail = "contact@conduence.xyz";

export const appUrls = {
  home: "https://app.conduence.xyz",
  login: APP_LOGIN_URL,
  guest: APP_GUEST_URL,
  privacy: "https://app.conduence.xyz/privacy-policy",
  terms: "https://app.conduence.xyz/terms-of-service",
} as const;

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

export const siteUrl = getSiteUrl();

/** Official profiles shown as footer icons. Add X or YouTube once the account is confirmed. */
export const socialProfiles = [
  { label: "Telegram", href: "https://t.me/conduencehq" },
  { label: "Discord", href: "https://discord.gg/BK7x57P5r" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/conduenceai" },
] as const;

/**
 * Every official profile, for schema.org `sameAs` and llms.txt. Each one should
 * name "Conduence" and link back to https://conduence.xyz, so search engines
 * can tie them into one entity.
 */
export const entityProfiles = [
  ...socialProfiles,
  { label: "GitHub", href: "https://github.com/ConduenceAi" },
] as const;

/** Absolute URL for a site path. The homepage is `https://conduence.xyz` (no trailing slash), matching the canonical tag. */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return siteUrl;
  return new URL(normalized, `${siteUrl}/`).toString();
}

export const ogImage = {
  url: "/og.jpg",
  width: 1024,
  height: 570,
  alt: "Conduence: AI trading agents for prediction markets",
} as const;

/**
 * Full metadata for one page: title, description, canonical, Open Graph and
 * X card. Next.js replaces (does not merge) a parent's `openGraph`/`twitter`
 * objects, so every page builds the complete set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  path: string;
  /** Use `title` as-is instead of applying the "%s | Conduence" template. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteName}`;
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      locale: "en_US",
      images: [ogImage],
      ...(type === "article"
        ? { type: "article", publishedTime, modifiedTime }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
