import Link from "next/link";

export function ClosingCTA() {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="bg-deep-teal text-white border-t-2 border-coastal-cyan/60 py-8 md:py-10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-editorial-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-coastal-cyan">
            Next Chapter · 25–27 December 2026
          </span>
          <h2
            id="closing-cta-heading"
            className="font-editorial-serif font-semibold text-[26px] md:text-[32px] lg:text-[36px] leading-[1.15] tracking-[-0.015em] text-white text-balance"
          >
            Be part of{" "}
            <span className="italic font-medium text-coastal-cyan">
              International Kokan Festival 2026
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/programmes"
            className="group inline-flex items-center justify-center gap-2 h-[42px] px-6 rounded-full bg-coastal-cyan text-navy-blue font-editorial-sans text-[13px] font-semibold tracking-[0.02em] hover:bg-white transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coastal-cyan"
          >
            <span>Explore Programmes</span>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[17px] transition-transform duration-150 group-hover:translate-x-0.5"
            >
              arrow_forward
            </span>
          </Link>

          <Link
            href="/sponsorship"
            className="inline-flex items-center justify-center h-[42px] px-6 rounded-full border border-white/55 text-white font-editorial-sans text-[13px] font-semibold tracking-[0.02em] hover:border-white hover:bg-white hover:text-deep-teal transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Become a Partner
          </Link>
        </div>
      </div>
    </section>
  );
}
