"use client";

import { useEffect, useState } from "react";

export function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || sessionStorage.getItem("kcf_splash_seen") === "1") {
      window.__kcfSplashActive = false;
      setVisible(false);
      return;
    }

    window.__kcfSplashActive = true;
    sessionStorage.setItem("kcf_splash_seen", "1");

    const fadeTimer = setTimeout(() => {
      window.__kcfSplashActive = false;
      setClosing(true);
      window.dispatchEvent(new Event("kcf-splash-done"));
    }, 1150);
    const hideTimer = setTimeout(() => setVisible(false), 1500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading International Kokan Festival 2026"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-light-surface px-gutter-lg transition-opacity duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
        closing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        className={`flex flex-col items-center text-center max-w-md transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
          closing ? "-translate-y-2" : "translate-y-0"
        }`}
      >
        <img
          src="/images/kcf_logo_footer.jpg"
          alt="Kokan Cultural Foundation"
          className="h-28 sm:h-32 w-auto object-contain mb-gutter-md"
        />

        <h2 className="font-display text-headline-lg sm:text-display-lg font-semibold text-light-primary text-balance">
          International Kokan Festival 2026
        </h2>

        <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs tabular-nums">
          25–27 December 2026 · Mumbai
        </p>

        <div className="w-48 h-[2px] rounded-full bg-light-on-surface/10 overflow-hidden mt-gutter-lg">
          <div className="h-full w-full bg-light-tertiary origin-left animate-splash-bar" />
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setClosing(true);
          window.dispatchEvent(new Event("kcf-splash-done"));
          setTimeout(() => setVisible(false), 200);
        }}
        className="mt-gutter-xl font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
      >
        Skip intro
      </button>
    </div>
  );
}

