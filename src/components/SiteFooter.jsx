"use client";

import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About & Vision" },
  { href: "/programmes", label: "Programmes & Reach" },
  { href: "/gallery", label: "Previous Kokan Mela" },
  { href: "/sponsorship", label: "Sponsorship Packages" },
  { href: "/leadership", label: "Leadership Teams" },
];

export function SiteFooter() {
  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-on-primary/10">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <Link
              href="/"
              className="group inline-flex items-center gap-gutter-md w-fit rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-tertiary"
            >
              <div className="rounded-xl bg-white p-1.5 shadow-sm shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]">
                <img
                  src="/images/kcf_logo_footer.jpg"
                  alt="Kokan Cultural Foundation Logo"
                  loading="lazy"
                  className="h-14 w-auto object-contain rounded-lg"
                />
              </div>
              <div>
                <p className="font-headline text-headline-sm font-semibold text-light-on-primary">
                  Kokan Cultural Foundation
                </p>
                <p className="font-body text-body-sm text-light-tertiary">
                  International Kokan Festival 2026
                </p>
              </div>
            </Link>
            <p className="font-body text-body-sm text-light-on-primary/80 max-w-sm leading-relaxed">
              25–27 December 2026 · Saboo Siddik College Ground, Byculla, Mumbai
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg font-semibold text-light-tertiary">
              Explore
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-primary/80 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-tertiary"
                  >
                    <span className="transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg font-semibold text-light-tertiary">
              Partnership &amp; Venue Desk
            </h3>
            <div className="flex flex-col gap-2 font-body text-body-sm text-light-on-primary/80">
              <p className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-light-tertiary shrink-0 mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <span>Saboo Siddik College Ground, Byculla, Mumbai</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-light-tertiary shrink-0" aria-hidden="true">
                  mail
                </span>
                <a
                  href="mailto:partnerships@kokanculturalfoundation.org"
                  className="hover:text-light-on-primary transition-colors duration-150"
                >
                  partnerships@kokanculturalfoundation.org
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-light-tertiary shrink-0" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums">+91 22 0000 0000</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-gutter-xl pt-gutter-lg border-t border-light-on-primary/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-light-on-primary/75">
          <p className="font-body text-body-sm">
            © 2026 Kokan Cultural Foundation · Heritage · Community · Opportunity
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-light-on-primary/20 font-label text-label-sm text-light-on-primary/85 transition-[background-color,border-color,color] duration-150 hover:bg-light-on-primary/10 hover:border-light-on-primary/35 hover:text-light-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-tertiary"
          >
            <span>Back to top</span>
            <span
              className="material-symbols-outlined text-[16px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              arrow_upward
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
