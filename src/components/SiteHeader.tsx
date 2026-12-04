"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
  const partnerHref = pathname === "/sponsorship" ? "#partner-invitation" : "/sponsorship";

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant shadow-sm">
      <div className="max-w-7xl mx-auto px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-lg">
        <Link href="/" className="flex items-center gap-gutter-md shrink-0">
          <img
            src="/images/kcf_logo.png"
            alt="Kokan Cultural Foundation Logo"
            className="h-12 w-auto object-contain"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-primary leading-none">
              Kokan Cultural Foundation
            </span>
            <span className="font-label text-label-sm text-light-secondary uppercase mt-gutter-xs">
              Official Festival Portal
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "font-label text-label-lg text-light-primary border-b-2 border-light-tertiary pb-0.5"
                    : "font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            href={partnerHref}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change"
          >
            <span>Become a Partner</span>
          </Link>

          <button
            type="button"
            popoverTarget="mobile-nav-menu"
            popoverTargetAction="toggle"
            aria-controls="mobile-nav-menu"
            aria-label="Open navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              menu
            </span>
          </button>

          <div
            id="mobile-nav-menu"
            popover="auto"
            className="m-0 ml-auto mt-20 mr-4 w-72 rounded-xl bg-light-surface border border-light-outline-variant shadow-xl p-gutter-md"
          >
            <div className="flex items-center justify-between pb-gutter-sm mb-gutter-sm border-b border-light-outline-variant">
              <span className="font-headline text-title-md text-light-primary">Navigation</span>
              <button
                type="button"
                popoverTarget="mobile-nav-menu"
                popoverTargetAction="hide"
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container text-light-on-surface"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-xs">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "block px-gutter-md py-gutter-sm rounded-lg font-label text-label-lg bg-light-primary-container text-light-primary"
                        : "block px-gutter-md py-gutter-sm rounded-lg font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href={partnerHref}
                className="mt-gutter-sm inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Become a Partner
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

