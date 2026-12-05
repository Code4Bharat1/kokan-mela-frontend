export function PullQuote() {
  return (
    <section
      aria-label="Editorial reflection"
      className="relative overflow-hidden bg-soft-background py-14 md:py-20 lg:py-[160px]"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center gap-6">
        <span
          aria-hidden="true"
          className="font-editorial-serif text-[88px] md:text-[112px] leading-[0.6] text-coastal-cyan/45 select-none"
        >
          &ldquo;
        </span>

        <blockquote className="font-editorial-serif italic font-medium text-[32px] md:text-[46px] lg:text-[56px] leading-[1.14] tracking-[-0.015em] text-navy-blue text-balance">
          Four decades of Kokan heritage,{" "}
          <span className="not-italic font-semibold text-deep-teal">one stage.</span>
        </blockquote>

        <div className="w-12 h-[2px] bg-coastal-cyan" aria-hidden="true" />

        <p className="font-editorial-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-deep-teal">
          Kokan Cultural Foundation · Archival Record 2020
        </p>

        <p className="font-editorial-sans font-light text-[16px] md:text-[18px] leading-[1.65] text-navy-blue/75 max-w-[54ch] text-pretty">
          Preserved from our gathering at Saboo Siddik College Ground in Byculla — a visual chronicle of coastal craftsmanship, community elders, and youth culture.
        </p>
      </div>
    </section>
  );
}
