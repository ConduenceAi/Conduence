import { Nav } from "@/components/landing/Nav";
import { CTA } from "@/components/landing/Sections";
import { PricingPage } from "@/components/pricing/PricingPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Pricing: free credits, then pay as you go",
  description:
    "Conduence pricing: $20 of credits at sign-in (valid 7 days), $100 more when agent access is approved, then top up from $5. No monthly fee, no cut of trades.",
  path: "/pricing",
});

export default function PricingRoute() {
  return (
    <>
      <Nav />
      <PricingPage />
      <CTA />
    </>
  );
}
