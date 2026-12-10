import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";

export function MelaHero() {
  return (
    <section
      aria-labelledby="mela-hero-heading"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#0F124A] via-light-primary to-[#104D59] text-white py-12 md:py-16 border-b border-white/10"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
      >
        <defs>
          <pattern id="mela-coastal-lattice" width="56" height="56" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 56 28 L 28 56 L 0 28 Z"
              fill="none"
              stroke="#5EC2EB"
              strokeWidth="0.8"
            />
            <circle cx="28" cy="28" r="2" fill="#FFFFFF" fillOpacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mela-coastal-lattice)" />
      </svg>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Masthead */}
          <ScrollReveal direction="left" className="col-span-12 lg:col-span-6 flex flex-col gap-4">
            <span className="font-body text-[13px] font-medium text-coastal-cyan">
              Archival collection · Saboo Siddik Ground, Mumbai
            </span>

            <h1
              id="mela-hero-heading"
              className="font-display font-semibold text-[40px] sm:text-[48px] lg:text-[56px] leading-[1.06] tracking-[-0.02em] text-white text-balance"
            >
              Previous Kokan Mela <span className="font-body font-bold text-coastal-cyan tabular-nums tracking-tight">2020</span>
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
          </ScrollReveal>

          {/* Right Framed Archival Cover */}
          <ScrollReveal direction="right" delay={100} className="col-span-12 lg:col-span-6">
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
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
