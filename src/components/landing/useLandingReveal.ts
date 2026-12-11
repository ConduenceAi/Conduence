"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Scroll-reveal state that never hides content in the server-rendered HTML.
 *
 * - Server render and first client render return `true`, so crawlers, AI
 *   agents, no-JS readers and the first viewport see the text immediately
 *   (hidden-until-hydrated text was the mobile LCP element, at ~9.6 s).
 * - After mount, an element that is entirely off screen flips to `false`, then
 *   back to `true` once its top passes 85% of the viewport height.
 * - Elements already on screen at mount, and readers who prefer reduced
 *   motion, are never hidden.
 *
 * Use with framer-motion as `initial={false}` and
 * `animate={shown ? visibleState : hiddenState}`.
 */
export function useLandingReveal(ref: RefObject<HTMLElement | null>) {
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver !== "function") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const rect = element.getBoundingClientRect();
    const onScreen = rect.bottom > 0 && rect.top < window.innerHeight;
    if (onScreen) return;

    setShown(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return shown;
}
