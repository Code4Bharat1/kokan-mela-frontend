import Link from "next/link";

export function ClosingCTA() {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="relative overflow-hidden bg-deep-teal text-white border-t-2 border-coastal-cyan/60 py-14 md:py-16 lg:py-20"
    >
      {/* Oversized 2026 typographic watermark echoing the 2020 mosaic */}
      <span
        aria-hidden="true"
        className="font-editorial-serif font-bold text-[150px] sm:text-[200px] lg:text-[250px] leading-none text-white/[0.05] select-none pointer-events-none absolute -bottom-8 right-4 lg:right-12"
      >
        2026
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-12 gap-8 lg:gap-6 items-center">
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-coastal-cyan" aria-hidden="true" />
            <span className="font-editorial-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-coastal-cyan">
              Next Chapter · 25–27 December 2026
            </span>
          </div>

          <h2
            id="closing-cta-heading"
            className="font-editorial-serif font-semibold text-[34px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.015em] text-white text-balance"
          >
            Be part of{" "}
            <span className="italic font-medium text-coastal-cyan">
              International Kokan Festival 2026
            </span>
          </h2>

          <p className="font-editorial-sans font-light text-[15px] md:text-[16px] leading-[1.6] text-white/80 max-w-[54ch]">
            Saboo Siddik College Ground, Byculla, Mumbai — three days of coastal heritage, community, and opportunity.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-3.5">
          <Link
            href="/programmes"
            className="group inline-flex items-center justify-center gap-2.5 h-[48px] px-7 rounded-[4px] bg-coastal-cyan text-navy-blue font-editorial-sans text-[14px] font-semibold tracking-[0.02em] hover:bg-white transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coastal-cyan"
          >
            <span>Explore Programmes</span>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[18px] transition-transform duration-150 group-hover:translate-x-0.5"
            >
              arrow_forward
            </span>
          </Link>

          <Link
            href="/sponsorship"
            className="inline-flex items-center justify-center h-[48px] px-7 rounded-[4px] border border-white/60 text-white font-editorial-sans text-[14px] font-semibold tracking-[0.02em] hover:border-white hover:bg-white hover:text-deep-teal transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Become a Partner
          </Link>
        </div>
      </div>
    </section>
  );
}
