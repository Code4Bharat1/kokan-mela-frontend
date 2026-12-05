"use client";

import { useEffect, useRef, useState } from "react";

export function CountUpRange({ from = 40000, to = 50000, duration = 1200 }) {
  const ref = useRef(null);
  const [values, setValues] = useState({ low: from, high: to });
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasAnimated.current = true;
      setValues({ low: from, high: to });
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValues({
            low: Math.round(from * eased),
            high: Math.round(to * eased),
          });
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };

        setValues({ low: 0, high: 0 });
        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [from, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {values.low.toLocaleString("en-US")}–{values.high.toLocaleString("en-US")}
    </span>
  );
}

