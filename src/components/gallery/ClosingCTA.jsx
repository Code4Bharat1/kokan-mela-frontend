import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";

export function ClosingCTA() {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="bg-deep-teal text-white border-t-2 border-coastal-cyan/60 py-8 md:py-10 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <ScrollReveal direction="left" className="flex flex-col gap-1.5">
          <span className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-coastal-cyan">
            Next Chapter · 25–27 December 2026
          </span>
          <h2
            id="closing-cta-heading"
            className="font-display font-semibold text-[26px] md:text-[32px] lg:text-[36px] leading-[1.15] tracking-[-0.015em] text-white text-balance"
          >
            Be part of{" "}
            <span className="font-medium text-coastal-cyan">
              International Kokan Festival 2026
            </span>
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={80} className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/programmes"
            className="inline-flex items-center justify-center h-[42px] px-6 rounded-full bg-coastal-cyan text-navy-blue font-body text-[13px] font-semibold tracking-[0.02em] hover:bg-white transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coastal-cyan"
          >
            <span>Explore Programmes</span>
          </Link>

          <Link
            href="/sponsorship"
            className="inline-flex items-center justify-center h-[42px] px-6 rounded-full border border-white/55 text-white font-body text-[13px] font-semibold tracking-[0.02em] hover:border-white hover:bg-white hover:text-deep-teal transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Become a Partner
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
