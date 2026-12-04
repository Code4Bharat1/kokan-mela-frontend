"use client";

import { useEffect, useState } from "react";

export function HeroAnimated({ bgChildren, contentChildren }) {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setEntered(true);
      return;
    }

    const triggerEnter = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setEntered(true));
      });
    };

    if (!window.__kcfSplashActive) {
      const t = setTimeout(triggerEnter, 40);
      return () => clearTimeout(t);
    }

    window.addEventListener("kcf-splash-done", triggerEnter, { once: true });
    const fallback = setTimeout(triggerEnter, 1300);
    return () => {
      window.removeEventListener("kcf-splash-done", triggerEnter);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section className="relative bg-light-surface overflow-hidden">
      <div
        className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0,0,1)] ${
          entered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
        }`}
      >
        {bgChildren}
      </div>

      <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl pt-14 pb-20 lg:pt-24 lg:pb-28">
        <div
          className={`max-w-2xl flex flex-col gap-gutter-md transition-[opacity,transform] duration-700 delay-100 ease-[cubic-bezier(0.2,0,0,1)] ${
            entered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"
          }`}
        >
          {contentChildren}
        </div>
      </div>

      {/* Organic Coastal Wave Transition */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="relative block w-full h-24 sm:h-28"
      >
        <path
          d="M0,48 C160,12 320,84 480,48 C640,12 800,84 960,48 C1120,12 1280,84 1440,48 L1440,120 L0,120 Z"
          className="fill-gray-200/85"
        />
        <path
          d="M0,66 C160,30 320,102 480,66 C640,30 800,102 960,66 C1120,30 1280,102 1440,66 L1440,120 L0,120 Z"
          className="fill-light-surface"
        />
      </svg>
    </section>
  );
}
