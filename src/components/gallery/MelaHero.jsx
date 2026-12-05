import Image from "next/image";

export function MelaHero() {
  return (
    <section
      aria-labelledby="mela-hero-heading"
      className="relative w-full overflow-hidden bg-navy-blue text-white py-12 md:py-16 border-b border-white/10"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Masthead */}
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
            <span className="font-body text-[13px] font-medium text-coastal-cyan">
              Archival collection · Saboo Siddik Ground, Mumbai
            </span>

            <h1
              id="mela-hero-heading"
              className="font-display font-semibold text-[40px] sm:text-[48px] lg:text-[56px] leading-[1.06] tracking-[-0.02em] text-white text-balance"
            >
              Previous Kokan Mela <span className="text-coastal-cyan tabular-nums">2020</span>
            </h1>

            <p className="font-body text-[16px] leading-[1.6] text-white/80 max-w-[46ch] text-pretty">
              Moments from our 2020 gathering — inauguration ceremonies, cultural showcases, artisanal stalls, and community honours.
            </p>

            <div className="pt-4 mt-1 border-t border-white/15 flex items-center gap-6 text-[13px] font-body text-white/75 tabular-nums">
              <span>
                <strong className="text-white font-semibold">49</strong> archive frames
              </span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>
                <strong className="text-white font-semibold">11</strong> curated highlights
              </span>
            </div>
          </div>

          {/* Right Framed Archival Cover */}
          <div className="col-span-12 lg:col-span-6">
            <div className="p-2 rounded-xl bg-white/10 border border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.22)]">
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-lg bg-deep-teal">
                <Image
                  src="/images/mela_stage_confetti.jpg"
                  alt="Grand Main Stage Celebration at Kokan Mela 2020 with confetti falling into frame"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="pt-3 pb-1 px-1.5 flex items-center justify-between gap-3">
                <span className="font-body text-[13px] font-semibold text-white">
                  Grand main stage celebration
                </span>
                <span className="font-body text-[12px] text-white/65 tabular-nums">
                  Inaugural evening · 2020
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
