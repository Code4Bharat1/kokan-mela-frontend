"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About & Vision" },
  { href: "/programmes", label: "Programmes" },
  { href: "/gallery", label: "Kokan Mela" },
  { href: "/sponsorship", label: "Sponsorship" },
  { href: "/leadership", label: "Leadership" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const partnerHref = pathname === "/sponsorship" ? "#partner-invitation" : "/sponsorship";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.2,0,0,1)] ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-light-on-surface/10 shadow-[0_1px_8px_rgba(27,27,33,0.08)]"
          : "bg-white border-light-on-surface/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 rounded-lg py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
        >
          <img
            src="/images/kcf_logo.png"
            alt="Kokan Cultural Foundation Logo"
            className="h-9 w-auto object-contain"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md font-semibold text-light-primary leading-none">
              Kokan Cultural Foundation
            </span>
            <span className="font-body text-[12px] text-light-on-surface-variant leading-tight mt-0.5">
              25–27 Dec 2026 · Mumbai
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-3 py-1.5 rounded-lg font-label text-label-md font-medium transition-[background-color,color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isActive
                    ? "bg-light-primary-container/80 text-light-primary font-semibold"
                    : "text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={partnerHref}
            style={{ "--wipe-color": "#104D59" }}
            className="btn-wipe group hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-light-primary text-light-on-primary font-label text-label-md font-medium transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(47,49,146,0.2)] active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span>Become a partner</span>
            <span
              className="material-symbols-outlined text-[16px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </Link>

          <button
            type="button"
            popoverTarget="mobile-nav-menu"
            popoverTargetAction="toggle"
            aria-controls="mobile-nav-menu"
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-light-on-surface/10 text-light-primary transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-light-surface-container-low active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              menu
            </span>
          </button>

          <div
            id="mobile-nav-menu"
            popover="auto"
            className="m-0 ml-auto mt-16 mr-4 w-72 rounded-xl bg-light-surface border border-light-on-surface/10 shadow-[0_12px_32px_rgba(27,27,33,0.12)] p-gutter-md"
          >
            <div className="flex items-center justify-between pb-gutter-sm mb-gutter-sm border-b border-light-on-surface/10">
              <span className="font-headline text-title-md font-semibold text-light-primary">
                Navigation
              </span>
              <button
                type="button"
                popoverTarget="mobile-nav-menu"
                popoverTargetAction="hide"
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-light-surface-container-low text-light-on-surface-variant transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg font-label text-label-md transition-colors duration-150 ${
                      isActive
                        ? "bg-light-primary-container/80 text-light-primary font-semibold"
                        : "text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-light-tertiary" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
              <Link
                href={partnerHref}
                className="mt-gutter-sm inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-label-md font-medium transition-colors duration-150 hover:bg-light-secondary"
              >
                <span>Become a partner</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
