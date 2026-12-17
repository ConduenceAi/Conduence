import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { BackedBy } from "@/components/landing/BackedBy";
import { HomeFAQ } from "@/components/landing/HomeFAQ";
import { PlatformSections } from "@/components/landing/PlatformSections";
import { CTA } from "@/components/landing/Sections";
import { WeMoveAsOne } from "@/components/landing/WeMoveAsOne";
import { JsonLdScript, organizationId, websiteId } from "@/components/seo/JsonLd";
import { homeFaq } from "@/content/home";
import { toPlainText } from "@/content/markdown";
import { absoluteUrl, appUrls, homeTitle, pageMetadata, siteDescription, siteName, siteTagline } from "@/lib/site";

export const metadata = pageMetadata({
  title: homeTitle,
  description: siteDescription,
  path: "/",
  absoluteTitle: true,
});

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${absoluteUrl("/")}#webpage`,
      url: absoluteUrl("/"),
      name: homeTitle,
      description: siteDescription,
      isPartOf: { "@id": websiteId },
      about: { "@id": `${absoluteUrl("/")}#software` },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${absoluteUrl("/")}#software`,
      name: siteName,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      url: appUrls.home,
      description: siteTagline,
      publisher: { "@id": organizationId },
      featureList: [
        "AI trading agents for Polymarket prediction markets",
        "Triggers on news, X posts, wallet activity and crypto market data",
        "Memory graph of the trader's beliefs (Shape) and thesis research (Brainstorm)",
        "Paper mode with simulated P&L on live prices, and live mode",
        "Required take-profit and stop-loss, exposure caps and liquidity floors",
        "Trace of every agent run: tool calls, evidence, decisions and exit plans",
        "Telegram alerts",
      ],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description:
          "Free to start: $20 of credits at sign-in (valid 7 days) and $100 more when agent access is approved. Then pay as you go from $5.",
        url: absoluteUrl("/pricing"),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${absoluteUrl("/")}#faq`,
      mainEntity: homeFaq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: toPlainText(item.answer) },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <JsonLdScript data={homeSchema} />
      <Nav />
      <Hero />
      <BackedBy />
      <PlatformSections />
      <WeMoveAsOne />
      <HomeFAQ />
      <CTA />
    </main>
  );
}
