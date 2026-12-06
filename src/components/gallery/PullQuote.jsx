import { ScrollReveal } from "@/components/ScrollReveal";

export function PullQuote() {
  return (
    <section
      aria-label="Editorial reflection"
      className="relative overflow-hidden bg-soft-background border-y border-navy-blue/10 py-10 md:py-12 lg:py-16"
    >
      <ScrollReveal direction="up" className="max-w-4xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center gap-4">
        <span
          aria-hidden="true"
          className="font-display text-[64px] md:text-[76px] leading-[0.55] text-coastal-cyan/50 select-none"
        >
          &ldquo;
        </span>

        <blockquote className="font-display font-medium text-[28px] md:text-[38px] lg:text-[44px] leading-[1.16] tracking-[-0.015em] text-navy-blue text-balance">
          Four decades of Kokan heritage,{" "}
          <span className="not-italic font-semibold text-deep-teal">one stage.</span>
        </blockquote>

        <div className="flex items-center gap-3 pt-1">
          <span className="w-6 h-px bg-coastal-cyan" aria-hidden="true" />
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-deep-teal">
            Kokan Cultural Foundation · Archival Record 2020
          </p>
          <span className="w-6 h-px bg-coastal-cyan" aria-hidden="true" />
        </div>

        <p className="font-body font-light text-[15px] md:text-[16px] leading-[1.6] text-navy-blue/75 max-w-[54ch] text-pretty">
          Preserved from our gathering at Saboo Siddik College Ground in Byculla — a visual chronicle of coastal craftsmanship, community elders, and youth culture.
        </p>
      </ScrollReveal>
    </section>
  );
}
