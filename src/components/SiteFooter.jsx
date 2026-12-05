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
    <footer className="bg-navy-blue text-light-on-primary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          {/* Brand & Event Summary */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-gutter-md w-fit rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coastal-cyan"
            >
              <div className="rounded-xl bg-white p-1.5 shadow-sm shrink-0">
                <img
                  src="/images/kcf_logo_footer.jpg"
                  alt="Kokan Cultural Foundation Logo"
                  loading="lazy"
                  className="h-12 w-auto object-contain rounded-lg"
                />
              </div>
              <div>
                <p className="font-headline text-headline-sm font-semibold text-white leading-tight">
                  Kokan Cultural Foundation
                </p>
                <p className="font-body text-body-sm text-coastal-cyan mt-0.5">
                  International Kokan Festival 2026
                </p>
              </div>
            </Link>

            <p className="font-body text-body-sm text-white/75 max-w-sm leading-relaxed">
              Celebrating Konkan’s living heritage, community connections, and pathways for the future.
            </p>

            <div className="grid grid-cols-3 divide-x divide-white/15 rounded-lg bg-white/[0.04] border border-white/10 px-4 py-2.5 max-w-sm tabular-nums">
              <div className="pr-3">
                <p className="font-body text-[11px] text-white/55">Dates</p>
                <p className="font-body text-[13px] font-semibold text-white mt-0.5">25–27 Dec</p>
              </div>
              <div className="px-3">
                <p className="font-body text-[11px] text-white/55">Duration</p>
                <p className="font-body text-[13px] font-semibold text-white mt-0.5">3 days</p>
              </div>
              <div className="pl-3">
                <p className="font-body text-[11px] text-white/55">City</p>
                <p className="font-body text-[13px] font-semibold text-white mt-0.5">Mumbai</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-md font-semibold text-white/60">
              Explore
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 font-body text-body-sm text-white/80 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coastal-cyan"
                  >
                    <span className="transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partnership & Venue Desk */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-label-md font-semibold text-white/60">
              Partnership &amp; venue desk
            </h3>
            <div className="flex flex-col gap-2.5 font-body text-body-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-white/55 shrink-0 mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <span>Saboo Siddik College Ground, Byculla, Mumbai</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-white/55 shrink-0" aria-hidden="true">
                  mail
                </span>
                <a
                  href="mailto:partnerships@kokanculturalfoundation.org"
                  className="hover:text-white transition-colors duration-150 break-all"
                >
                  partnerships@kokanculturalfoundation.org
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-white/55 shrink-0" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums">+91 22 0000 0000</span>
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/sponsorship"
                style={{ "--wipe-color": "#5EC2EB" }}
                className="btn-wipe group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/15 font-label text-label-md font-medium text-white transition-[color,border-color,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:text-navy-blue hover:border-coastal-cyan active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-coastal-cyan"
              >
                <span>Become a partner</span>
                <span
                  className="material-symbols-outlined text-[16px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-white/70">
          <p className="font-body text-body-sm">
            © 2026 Kokan Cultural Foundation · Heritage · Community · Opportunity
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{ "--wipe-color": "rgba(255, 255, 255, 0.14)" }}
            className="btn-wipe group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 font-label text-label-sm text-white/85 transition-[border-color,color,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:border-white/40 hover:text-white active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-coastal-cyan"
          >
            <span>Back to top</span>
            <span
              className="material-symbols-outlined text-[16px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-0.5"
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
