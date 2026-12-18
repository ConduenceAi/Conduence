import Link from "next/link";

import { Inline } from "@/components/content/RichText";
import { homeFaq } from "@/content/home";

const linkClass = "underline decoration-[#48A8D0] decoration-2 underline-offset-[3px]";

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
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="text-kicker mb-[clamp(1rem,2vw,1.5rem)] flex items-center justify-center gap-2.5 uppercase tracking-[0.34em] text-black">
            <span aria-hidden className="h-px w-[clamp(1rem,2vw,1.5rem)] shrink-0 bg-black" />
            FAQ
            <span aria-hidden className="h-px w-[clamp(1rem,2vw,1.5rem)] shrink-0 bg-black" />
          </p>
          <h2
            id="faq-heading"
            className="text-[clamp(1.6rem,5vw,1.9rem)] font-normal leading-[1.12] tracking-[-0.03em] [font-family:var(--font-display),Georgia,serif] min-[720px]:text-display-lede"
          >
            Questions traders <span className="italic text-black/55">ask</span>
          </h2>
        </div>

        <div className="mt-[clamp(2rem,4vw,3rem)] border-t border-black/15">
          {homeFaq.map((item, index) => (
            <details
              key={item.question}
              className="group border-b border-black/15"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[clamp(1.1rem,2vw,1.4rem)] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#48A8D0] [&::-webkit-details-marker]:hidden">
                <h3 className="m-0 text-[clamp(1.1rem,1.7vw,1.35rem)] font-normal leading-snug tracking-[-0.02em] transition-colors group-hover:text-black/65 [font-family:var(--font-display),Georgia,serif]">
                  {item.question}
                </h3>
                <span aria-hidden="true" className="relative size-3.5 shrink-0">
                  <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-black/55 transition-colors group-open:bg-[#48A8D0]" />
                  <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-black/55 transition-transform duration-300 ease-out group-open:rotate-90 group-open:bg-[#48A8D0] motion-reduce:transition-none" />
                </span>
              </summary>
              <p className="text-body-fluid m-0 max-w-2xl pb-[clamp(1.2rem,2.2vw,1.6rem)] pr-8 leading-relaxed text-black/70">
                <Inline text={item.answer} />
              </p>
            </details>
          ))}
        </div>

        <p className="text-body-fluid mt-[clamp(1.5rem,3vw,2.25rem)] text-center leading-relaxed text-black/60">
          More on agents, limits and custody in{" "}
          <Link href="/learn" className={linkClass}>
            Learn
          </Link>
          , or{" "}
          <Link href="/talk-to-founder" className={linkClass}>
            talk to the founder
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
