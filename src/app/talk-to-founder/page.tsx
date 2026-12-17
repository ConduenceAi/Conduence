import Script from "next/script";

import { CTA } from "@/components/landing/Sections";
import { Nav } from "@/components/landing/Nav";
import { TalkToFounderPage } from "@/components/landing/TalkToFounderPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Talk to the Conduence founder about AI trading agents",
  absoluteTitle: true,
  description:
    "Book a 30-minute call with the Conduence founder about AI trading agents for prediction markets, the private beta, or agent access.",
  path: "/talk-to-founder",
});

export default function TalkToFounderRoute() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://assets.calendly.com/assets/external/widget.css"
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
      />
      <Nav />
      <TalkToFounderPage />
      <CTA />
    </>
  );
}
