import { Inline } from "@/components/content/RichText";
import { howItWorksSteps } from "@/content/home";

/**
 * Server-rendered "how it works" section: plain HTML text, no client JS, so
 * search engines and AI agents read the full product loop on first load.
 */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative bg-white px-[5%] py-[clamp(3.5rem,8vw,7rem)] text-black"
    >
      <div className="mx-auto max-w-[1480px]">
        <p className="text-kicker mb-[clamp(1rem,2vw,1.5rem)] flex items-center justify-center gap-2.5 uppercase tracking-[0.34em] text-black min-[720px]:justify-start">
          <span aria-hidden className="h-px w-[clamp(1rem,2vw,1.5rem)] shrink-0 bg-black" />
          How it works
        </p>
        <h2
          id="how-it-works-heading"
          className="mx-auto max-w-[48rem] text-center text-[clamp(0.95rem,6vw,1.7rem)] font-normal leading-[1.15] tracking-[-0.03em] [font-family:var(--font-display),Georgia,serif] min-[720px]:mx-0 min-[720px]:text-left min-[720px]:text-display-lede min-[720px]:leading-[1.12]"
        >
          How Conduence trades prediction markets{" "}
          <span className="italic text-black/55">for you</span>
        </h2>

        <ol className="mt-[clamp(2rem,4vw,3.5rem)] grid list-none gap-[clamp(1.25rem,2.5vw,2rem)] p-0 sm:grid-cols-2 xl:grid-cols-4">
          {howItWorksSteps.map((step, index) => (
            <li
              key={step.title}
              className="mr-[5px] mb-[5px] flex flex-col border-[2.5px] border-[#140206] bg-white p-[clamp(1.1rem,2.2vw,1.6rem)] text-[#140206] shadow-[5px_5px_0_0_#140206]"
            >
              <span aria-hidden="true" className="font-mono text-[0.8rem] tracking-[0.2em] text-black/60">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-heading-block font-normal leading-tight tracking-[-0.03em] [font-family:var(--font-display),Georgia,serif]">
                {step.title}
              </h3>
              <p className="text-body-fluid mt-3 leading-relaxed text-black/80">
                <Inline text={step.body} />
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
