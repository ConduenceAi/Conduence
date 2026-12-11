"use client";

import { inView } from "framer-motion";
import { useEffect, useState, type RefObject } from "react";

export function useLandingInView(
  ref: RefObject<HTMLElement | null>,
  { amount, once = false, fallback = true }: { amount: number; once?: boolean; fallback?: boolean },
) {
  const [isInView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver !== "function") {
      setInView(fallback);
      return;
    }

    const onEnter = () => {
      setInView(true);
      return once ? undefined : () => setInView(false);
    };

    return inView(element, onEnter, { amount });
  }, [ref, amount, once, fallback]);

  return isInView;
}
