"use client";

import { useEffect, useRef, useState } from "react";

import { useLandingInView } from "./useLandingInView";

export function CubeAssembly() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useLandingInView(containerRef, { once: true, amount: 0.25 });
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!inView || unavailable || !container) return;

    let cancelled = false;
    let cleanup: (() => void) | null = null;

    // three.js is ~600 KB unminified; fetch it only once the cube is on screen.
    import("./CubeAssemblyScene")
      .then(({ mountCubeAssembly }) => {
        if (cancelled) return;
        cleanup = mountCubeAssembly(container);
        if (!cleanup) setUnavailable(true);
      })
      .catch(() => {
        if (!cancelled) setUnavailable(true);
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [inView, unavailable]);

  if (unavailable) return null;

  return (
    <div aria-hidden="true" className="relative mx-auto mt-[clamp(1.5rem,3vw,2rem)] w-full max-w-[min(34rem,100%)] max-lg:-mb-[52%] lg:mx-0">
      <div ref={containerRef} className="aspect-[13/16] w-full min-h-[clamp(16rem,55vw,28rem)]" />
    </div>
  );
}
