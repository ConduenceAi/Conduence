import { siteTagline } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden bg-white text-black sm:min-h-screen"
    >
      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center bg-transparent px-section pb-[clamp(2.5rem,10vw,3.5rem)] pt-[clamp(7rem,30vw,8.5rem)] text-center sm:min-h-screen sm:pb-0 sm:pt-[clamp(4.5rem,10vw,8rem)]">
        {/* Plain elements, not motion.*: the old animation ran from its resting
            state to the same state, so it only added hydration to the LCP text.
            The {" "} before each <br /> keeps the words apart for crawlers. */}
        <h1 className="text-display-hero max-w-4xl bg-transparent text-balance font-display leading-[0.95] tracking-[-0.02em] text-black">
          <span className="sr-only">Conduence: </span>
          Your edge{" "}
          <br />
          <span className="font-display">at agent speed</span>
        </h1>

        <p className="text-body-large mt-[clamp(1rem,2.5vw,2rem)] max-w-xl bg-transparent leading-relaxed text-black/88">
          {siteTagline}
        </p>
      </div>
    </section>
  );
}
