import Link from "next/link";

import { Inline } from "@/components/content/RichText";
import { homeFaq } from "@/content/home";

/**
 * Homepage FAQ. Native <details> keeps every answer in the HTML (crawlers and
 * AI agents read them all) with no client JS. The same `homeFaq` data feeds
 * the FAQPage JSON-LD on the homepage, so markup and schema always match.
 */
export function HomeFAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-white px-[5%] pb-[clamp(4rem,9vw,8rem)] pt-[clamp(2rem,5vw,4rem)] text-black"
    >
      <div className="mx-auto grid max-w-[1480px] gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="text-center min-[720px]:text-left">
          <p className="text-kicker mb-[clamp(1rem,2vw,1.5rem)] flex items-center justify-center gap-2.5 uppercase tracking-[0.34em] text-black min-[720px]:justify-start">
            <span aria-hidden className="h-px w-[clamp(1rem,2vw,1.5rem)] shrink-0 bg-black" />
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="text-[clamp(0.95rem,6vw,1.7rem)] font-normal leading-[1.15] tracking-[-0.03em] [font-family:var(--font-display),Georgia,serif] min-[720px]:text-display-lede min-[720px]:leading-[1.12]"
          >
            Questions prediction market traders <span className="italic text-black/55">ask</span>
          </h2>
          <p className="text-body-fluid mx-auto mt-[clamp(0.85rem,1.5vw,1rem)] max-w-md leading-relaxed text-black/70 min-[720px]:mx-0">
            More detail on agents, limits, custody and credits is in{" "}
            <Link href="/learn" className="underline decoration-[#48A8D0] decoration-2 underline-offset-[3px]">
              Learn
            </Link>
            .
          </p>
        </div>

        <div className="mr-[5px] mb-[5px] border-[2.5px] border-[#140206] bg-white shadow-[5px_5px_0_0_#140206]">
          {homeFaq.map((item, index) => (
            <details
              key={item.question}
              className="group border-b border-black/10 last:border-b-0"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-[clamp(1rem,2.5vw,1.75rem)] py-[clamp(1rem,2vw,1.35rem)] text-left transition-colors hover:bg-[#f4f1ea] focus-visible:bg-[#f4f1ea] focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                <h3 className="m-0 text-[clamp(1rem,1.6vw,1.15rem)] font-medium leading-snug tracking-[-0.01em] [font-family:var(--font-ui),system-ui,sans-serif]">
                  {item.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-xl leading-none text-black/45 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="text-body-fluid m-0 px-[clamp(1rem,2.5vw,1.75rem)] pb-[clamp(1.1rem,2vw,1.5rem)] leading-relaxed text-black/75">
                <Inline text={item.answer} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
