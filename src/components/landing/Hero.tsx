import { heroBgSrc } from "@/lib/assets";
import { siteTagline } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-white text-black sm:min-h-screen"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden sm:block">
        <div
          className="absolute inset-y-0 left-0 w-1/2 bg-left bg-no-repeat"
          style={{
            backgroundImage: `url(${heroBgSrc})`,
            backgroundSize: "auto 100%",
            backgroundPosition: "left center",
          }}
        />
        <div
          className="absolute inset-y-0 right-0 w-1/2 bg-right bg-no-repeat"
          style={{
            backgroundImage: `url(${heroBgSrc})`,
            backgroundSize: "auto 100%",
            backgroundPosition: "right center",
          }}
        />
      </div>
      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center bg-transparent px-section pb-[clamp(2.5rem,10vw,3.5rem)] pt-[clamp(7rem,30vw,8.5rem)] text-center sm:min-h-screen sm:pb-0 sm:pt-[clamp(4.5rem,10vw,8rem)]">
        <p className="mb-[clamp(1rem,2.5vw,1.75rem)] flex items-center gap-2.5 text-[clamp(0.62rem,0.35vw+0.52rem,0.8rem)] font-medium uppercase tracking-[0.16em] text-black/80 sm:tracking-[0.28em]">
          <span aria-hidden className="hidden h-px w-[clamp(1rem,2vw,1.5rem)] shrink-0 bg-black/60 sm:block" />
          AI agents for prediction market trading
          <span aria-hidden className="hidden h-px w-[clamp(1rem,2vw,1.5rem)] shrink-0 bg-black/60 sm:block" />
        </p>
        {/* Plain elements, not motion.*: the old animation ran from its resting
            state to the same state, so it only added hydration to the LCP text.
            The {" "} before each <br /> keeps the words apart for crawlers. */}
        <h1 className="text-display-hero max-w-4xl bg-transparent text-balance font-display leading-[0.95] tracking-[-0.02em] text-black">
          <span className="sr-only">Conduence: </span>
          Your edge{" "}
          <br />
          <span className="font-display">Running on</span>{" "}
          <br />
          <span className="font-display">agents</span>
        </h1>

        <p className="text-body-large mt-[clamp(1rem,2.5vw,2rem)] max-w-xl bg-transparent leading-relaxed text-black/88">
          {siteTagline}
        </p>
      </div>
    </section>
  );
}
