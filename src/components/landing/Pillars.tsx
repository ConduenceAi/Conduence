"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import {
  featCanvasSrc,
  featConnectorsSrc,
  featBrainstormSrc,
  featExploreSrc,
  featGraphSrc,
  featObservabilitySrc,
  featPaperSrc,
  featureImageSrcSet,
} from "@/lib/assets";

import { useLandingInView } from "./useLandingInView";
import { useLandingReveal } from "./useLandingReveal";

type Pillar = {
  title: string;
  body: string;
  image: string;
  alt: string;
};

const pillars: Pillar[] = [
  {
    title: "Shape",
    body: "Teach Conduence how you think, by text or voice. Your beliefs, preferences and causal views are saved to a memory graph that agents read on every run, so they start from where you stand instead of a blank prompt.",
    image: featGraphSrc,
    alt: "Shape: teach Conduence your views by text or voice and save them to a memory graph",
  },
  {
    title: "Brainstorm",
    body: "Stress-test a thesis against your memory and live data: news, X posts, the web, Polymarket prices and smart-money wallets. Challenge assumptions and save the theses that hold, so judgment compounds before capital moves.",
    image: featBrainstormSrc,
    alt: "Brainstorm: test a prediction market thesis against live news, X and Polymarket data",
  },
  {
    title: "Library",
    body: "Browse every research tool an agent can use: what it does, when to use it and what it returns. Give each agent the tools it needs for markets, news, X, wallets and the web. Market search and snapshots are free.",
    image: featExploreSrc,
    alt: "Library: the catalog of research tools Conduence agents can use",
  },
  {
    title: "Agents",
    body: "Create an agent with plain-language instructions, then give it memory graphs in priority order, research tools, triggers that wake it on news, X, wallet or market events, and risk limits. Agents are time-aware, so expired beliefs drop out before they decide. No code.",
    image: featCanvasSrc,
    alt: "Agents: set instructions, memory graphs, tools, triggers and risk limits without code",
  },
  {
    title: "Trace",
    body: "Open any agent run to see each tool call with its latency and errors, the evidence for and against the thesis, the markets it opened and skipped, and the entry thesis and exit plan. Debug the decision path instead of guessing.",
    image: featObservabilitySrc,
    alt: "Trace: inspect every agent run, from tool calls and evidence to the exit plan",
  },
  {
    title: "Alerts",
    body: "Get Telegram alerts when a trigger fires, when an agent opens, adjusts or closes a position, and when an order is rejected. Pause an agent, edit its take-profit and stop-loss, or close a position yourself at any time.",
    image: featConnectorsSrc,
    alt: "Alerts: Telegram messages when agents act, with pause and close controls in the app",
  },
  {
    title: "Paper mode",
    body: "Run agents on live Polymarket prices with simulated money and a 1% round-trip cost, so churn is not free. Check open and skipped markets and P&L, tune triggers and limits, then go live when the path looks right.",
    image: featPaperSrc,
    alt: "Paper mode: simulated trades and P&L on live Polymarket prices before going live",
  },
];

const DURATION = 7000;
const EASE = [0.22, 1, 0.36, 1] as const;

const CORNERS = [
  "top-[clamp(0.4rem,1vw,0.625rem)] left-[clamp(0.4rem,1vw,0.625rem)]",
  "top-[clamp(0.4rem,1vw,0.625rem)] right-[clamp(0.4rem,1vw,0.625rem)]",
  "bottom-[clamp(0.4rem,1vw,0.625rem)] left-[clamp(0.4rem,1vw,0.625rem)]",
  "bottom-[clamp(0.4rem,1vw,0.625rem)] right-[clamp(0.4rem,1vw,0.625rem)]",
];

function PillarImage({ pillar, className }: { pillar: Pillar; className: string }) {
  return (
    <div className={`relative w-full min-w-0 overflow-hidden rounded-sm border border-black/10 bg-white ${className}`}>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "clamp(1.25rem,3vw,2rem) clamp(1.25rem,3vw,2rem)",
        }}
      />
      <img
        src={pillar.image}
        srcSet={featureImageSrcSet(pillar.image)}
        sizes="(min-width: 768px) min(52vw, 46rem), 92vw"
        alt={pillar.alt}
        loading="lazy"
        decoding="async"
        width={1536}
        height={1024}
        className="absolute inset-0 h-full w-full max-w-full object-contain p-[clamp(0.6rem,1.5vw,1rem)]"
      />
      {CORNERS.map((pos) => (
        <span
          key={pos}
          className={`absolute ${pos} h-[clamp(0.2rem,0.4vw,0.25rem)] w-[clamp(0.2rem,0.4vw,0.25rem)] bg-black/40`}
        />
      ))}
    </div>
  );
}

function MobilePillarCard({ pillar }: { pillar: Pillar }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useLandingReveal(ref);

  return (
    <motion.article
      ref={ref}
      initial={false}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      transition={{ duration: 0.65, ease: EASE }}
      className="mr-[5px] mb-[5px] border-[2.5px] border-[#140206] bg-white text-[#140206] shadow-[5px_5px_0_0_#140206]"
    >
      <div className="px-[clamp(1rem,4.5vw,1.375rem)] pt-[clamp(1.1rem,4.5vw,1.5rem)] pb-[clamp(1.25rem,5vw,1.75rem)]">
        <h3 className="text-center text-heading-block font-bold leading-[1.1] tracking-[-0.03em] [font-family:var(--font-display),Georgia,serif]">
          {pillar.title}
        </h3>
        <p className="text-body-fluid mt-3 break-words leading-relaxed text-black/85">
          {pillar.body}
        </p>
        <PillarImage pillar={pillar} className="mt-[clamp(1.1rem,4.5vw,1.5rem)] aspect-[16/11]" />
      </div>
    </motion.article>
  );
}

export function Pillars() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useLandingInView(sectionRef, { amount: 0.45, fallback: false });
  const isInViewRef = useRef(false);
  const hasActivatedRef = useRef(false);

  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [carouselActive, setCarouselActive] = useState(false);
  // The carousel only exists at md+; mobile shows every pillar as a stacked card.
  const [isDesktop, setIsDesktop] = useState(false);
  const isPausedRef = useRef(false);
  const isActiveRowHoveredRef = useRef(false);

  const syncPause = () => {
    isPausedRef.current = isActiveRowHoveredRef.current;
  };

  useEffect(() => {
    isInViewRef.current = isInView;

    if (isInView && !hasActivatedRef.current) {
      hasActivatedRef.current = true;
      setCarouselActive(true);
      setActive(0);
      setProgress(0);
    }
  }, [isInView]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", sync);
      return () => mq.removeEventListener("change", sync);
    }
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  useEffect(() => {
    isActiveRowHoveredRef.current = false;
    syncPause();
  }, [active]);

  useEffect(() => {
    if (!carouselActive || !isInView || !isDesktop) return;

    setProgress(0);
    let accumulatedPause = 0;
    let pauseStarted = 0;
    let wasPaused = false;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      if (!isInViewRef.current) return;

      const paused = isPausedRef.current;
      if (paused) {
        if (!wasPaused) {
          pauseStarted = now;
          wasPaused = true;
        }
        raf = requestAnimationFrame(tick);
        return;
      }
      if (wasPaused) {
        accumulatedPause += now - pauseStarted;
        wasPaused = false;
      }
      const elapsed = now - start - accumulatedPause;
      const p = Math.min(1, elapsed / DURATION);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setActive((a) => (a + 1) % pillars.length);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, carouselActive, isInView, isDesktop]);

  return (
    <section
      ref={sectionRef}
      id="pillars"
      className="relative w-full bg-white px-[5%] pt-[clamp(2rem,4vw,4rem)] pb-[clamp(2rem,4vw,4rem)] text-black"
    >
      <div className="relative z-10 mx-auto grid w-full min-w-0 max-w-[1480px] grid-cols-12 gap-x-0 gap-y-[clamp(1.25rem,3vw,2rem)] md:gap-x-[clamp(1.25rem,3vw,3.5rem)]">
        <div className="@container col-span-12 flex min-w-0 flex-col overflow-visible md:col-span-5 md:overflow-hidden">
          <p className="text-kicker mb-[clamp(1.1rem,2.5vw,2rem)] hidden items-center gap-2.5 uppercase tracking-[0.34em] text-black md:flex">
            <span aria-hidden className="h-px w-[clamp(1rem,2vw,1.5rem)] shrink-0 bg-black" />
            Product Features
          </p>
          <h2
            className="w-full min-w-0 text-center text-[clamp(0.95rem,6vw,1.7rem)] font-normal leading-[1.15] tracking-[-0.03em] [font-family:var(--font-display),Georgia,serif] md:text-left md:text-[clamp(1.2rem,7.2cqw,2.55rem)] md:leading-[1.12]"
            aria-label="Everything you need to ship agents that trade"
          >
            <span className="block whitespace-nowrap">Everything you need to</span>{" "}
            <span className="block whitespace-nowrap">
              ship agents that <span className="italic text-black/55">trade</span>
            </span>
          </h2>

          <ul className="mt-[clamp(2.25rem,5vw,4rem)] hidden w-full min-w-0 flex-col md:flex">
            <li className="h-px w-5/6 bg-black/10" aria-hidden />
            {pillars.map((p, i) => {
              const isActive = i === active;
              return (
                <li
                  key={p.title}
                  className="relative min-w-0"
                  onPointerEnter={() => {
                    if (isActive) {
                      isActiveRowHoveredRef.current = true;
                      syncPause();
                    }
                  }}
                  onPointerLeave={() => {
                    if (isActive) {
                      isActiveRowHoveredRef.current = false;
                      syncPause();
                    }
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className="grid w-5/6 min-w-0 grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-3 py-[clamp(0.9rem,2.2cqw,1.35rem)] text-left"
                  >
                    <span
                      className={`font-mono text-[clamp(0.7rem,2.3cqw,0.8rem)] tracking-[0.2em] transition-colors ${
                        isActive ? "text-black" : "text-black/55"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`min-w-0 text-[clamp(1.05rem,3.4cqw,1.25rem)] transition-colors ${
                        isActive ? "font-semibold text-black" : "font-medium text-black/55"
                      }`}
                    >
                      {p.title}
                    </span>
                  </button>
                  <div className="relative h-px w-5/6 bg-black/10">
                    {isActive && (
                      <>
                        <div
                          className="absolute inset-y-0 left-0 bg-black"
                          style={{ width: `${progress * 100}%` }}
                        />
                        <span
                          aria-hidden
                          className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-black"
                          style={{ left: `${progress * 100}%` }}
                        />
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Mobile — stacked feature cards */}
          <div className="mt-[clamp(1.75rem,6vw,2.5rem)] flex flex-col gap-[clamp(1.25rem,5vw,1.75rem)] md:hidden">
            {pillars.map((pillar) => (
              <MobilePillarCard key={pillar.title} pillar={pillar} />
            ))}
          </div>
        </div>

        <div className="col-span-12 hidden min-w-0 flex-col md:col-span-7 md:mt-[clamp(1.5rem,3vw,2.5rem)] md:flex md:min-h-full">
          <div className="relative w-full min-w-0 overflow-hidden">
            {/* Mounted only at md+ after hydration. The mobile cards above are
                the one server-rendered copy of each feature, so crawlers (which
                render at a phone viewport) no longer read every title, body and
                image twice. The section is below the fold: no layout-shift cost. */}
            {isDesktop && pillars.map((pillar, i) => {
              const isActive = i === active;
              return (
                <motion.div
                  key={pillar.title}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 12,
                  }}
                  transition={{ duration: 0.45, ease: EASE }}
                  aria-hidden={!isActive}
                  className={`w-full min-w-0 ${
                    isActive ? "relative z-10" : "pointer-events-none absolute inset-x-0 top-0"
                  }`}
                >
                  <PillarImage
                    pillar={pillar}
                    className="aspect-[16/11] max-w-[min(100%,clamp(18rem,52vw,46rem))] sm:aspect-[16/8.55]"
                  />

                  <div className="mt-[clamp(1rem,2.5vw,1.5rem)]">
                    <h3 className="text-display-pillar font-normal tracking-tight [font-family:var(--font-display),Georgia,serif]">
                      {pillar.title}
                    </h3>
                    <p className="text-body-fluid mt-[clamp(0.75rem,1.5vw,1rem)] max-w-[60ch] break-words leading-relaxed text-black/85">
                      {pillar.body}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
