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
    <footer className="bg-navy-blue text-light-on-primary border-t border-white/15">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl pt-12 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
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
            <p className="font-body text-body-sm text-white/85 max-w-sm leading-relaxed">
              25–27 December 2026 · Celebrating Konkan’s living heritage, community connections, and pathways for the future
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-md font-semibold uppercase tracking-wider text-white pb-2 border-b border-coastal-cyan/40 w-fit">
              Explore
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 pt-1">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 font-body text-body-sm text-white/85 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:text-coastal-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coastal-cyan"
                  >
                    <span className="transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-label-md font-semibold uppercase tracking-wider text-white pb-2 border-b border-coastal-cyan/40 w-fit">
              Partnership &amp; Venue Desk
            </h3>
            <div className="flex flex-col gap-2.5 pt-1 font-body text-body-sm text-white/85">
              <p className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-coastal-cyan shrink-0 mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <span>Saboo Siddik College Ground, Byculla, Mumbai</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-coastal-cyan shrink-0" aria-hidden="true">
                  mail
                </span>
                <a
                  href="mailto:partnerships@kokanculturalfoundation.org"
                  className="hover:text-coastal-cyan transition-colors duration-150 break-all"
                >
                  partnerships@kokanculturalfoundation.org
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-coastal-cyan shrink-0" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums">+91 22 0000 0000</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-white/80">
          <p className="font-body text-body-sm">
            © 2026 Kokan Cultural Foundation · Heritage · Community · Opportunity
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{ "--wipe-color": "rgba(94, 194, 235, 0.22)" }}
            className="btn-wipe group inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-coastal-cyan/45 font-label text-label-sm text-white transition-[border-color,color,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:border-coastal-cyan active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-coastal-cyan"
          >
            <span>Back to top</span>
            <span
              className="material-symbols-outlined text-[16px] text-coastal-cyan transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-0.5"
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
