"use client";

import { useEffect, useRef, useState } from "react";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

function DigitReel({ targetIndex, active, delayMs, reducedMotion }) {
  const offsetPct = active ? (targetIndex / DIGITS.length) * 100 : 0;

  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1.2em] overflow-hidden align-top"
    >
      <span
        className={`flex flex-col will-change-transform ${
          reducedMotion
            ? ""
            : "transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        }`}
        style={{
          transitionDelay: reducedMotion ? "0ms" : `${delayMs}ms`,
          transform: `translate3d(0, -${offsetPct}%, 0)`,
        }}
      >
        {DIGITS.map((digit, i) => (
          <span
            key={i}
            className="h-[1.2em] flex items-center justify-center leading-none"
          >
            {digit}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Smoothly rolls the projected footfall range into place using GPU-composited reels. */
export function AnimatedFootfall() {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setReducedMotion(true);
      setActive(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      const id = requestAnimationFrame(() => setActive(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <p
      ref={ref}
      aria-label="40,000 to 50,000"
      data-design-text-token="display-lg"
      className="font-body text-display-lg-mobile md:text-display-lg font-bold tracking-tight text-light-tertiary tabular-nums leading-none whitespace-nowrap"
    >
      <span className="sr-only">40,000–50,000</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        <DigitReel targetIndex={4} active={active} delayMs={0} reducedMotion={reducedMotion} />
        <DigitReel targetIndex={10} active={active} delayMs={50} reducedMotion={reducedMotion} />
        <span className="inline-flex items-center h-[1.2em]">,</span>
        <DigitReel targetIndex={10} active={active} delayMs={100} reducedMotion={reducedMotion} />
        <DigitReel targetIndex={10} active={active} delayMs={140} reducedMotion={reducedMotion} />
        <DigitReel targetIndex={10} active={active} delayMs={180} reducedMotion={reducedMotion} />
        <span className="inline-flex items-center h-[1.2em] px-0.5">–</span>
        <DigitReel targetIndex={5} active={active} delayMs={120} reducedMotion={reducedMotion} />
        <DigitReel targetIndex={10} active={active} delayMs={170} reducedMotion={reducedMotion} />
        <span className="inline-flex items-center h-[1.2em]">,</span>
        <DigitReel targetIndex={10} active={active} delayMs={210} reducedMotion={reducedMotion} />
        <DigitReel targetIndex={10} active={active} delayMs={250} reducedMotion={reducedMotion} />
        <DigitReel targetIndex={10} active={active} delayMs={290} reducedMotion={reducedMotion} />
      </span>
    </p>
  );
}
