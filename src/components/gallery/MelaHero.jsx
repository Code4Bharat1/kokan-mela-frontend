import Image from "next/image";
import Link from "next/link";

export function MelaHero() {
  return (
    <section
      aria-labelledby="mela-hero-heading"
      className="relative w-full min-h-[480px] md:min-h-[540px] lg:h-[70vh] lg:min-h-[560px] overflow-hidden bg-navy-blue"
    >
      {/* Full-bleed edge-to-edge archival cover photograph */}
      <Image
        src="/images/mela_stage_confetti.jpg"
        alt="Grand Main Stage Celebration at Kokan Mela 2020 with confetti falling into frame"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* 50% Navy editorial wash */}
      <div aria-hidden="true" className="absolute inset-0 bg-navy-blue/50" />

      {/* Bottom-left editorial typography aligned to the 12-column site grid */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-8 flex items-end pb-12 md:pb-14 lg:pb-16 pt-28">
        <div className="grid grid-cols-12 gap-6 w-full">
          <div className="col-span-12 lg:col-span-10 flex flex-col gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-editorial-sans text-[12px] font-medium uppercase tracking-[0.16em] text-coastal-cyan"
            >
              <Link href="/" className="hover:text-white transition-colors duration-150">
                Home
              </Link>
              <span aria-hidden="true" className="text-white/40">
                /
              </span>
              <span>Kokan Mela</span>
              <span aria-hidden="true" className="text-white/40">
                /
              </span>
              <span className="text-white">2020 Gallery</span>
            </nav>

            <h1
              id="mela-hero-heading"
              className="font-editorial-serif font-semibold text-[44px] sm:text-[60px] lg:text-[84px] leading-[1.02] tracking-[-0.02em] text-white text-balance"
            >
              Previous Kokan Mela 2020
            </h1>

            <p className="font-editorial-sans font-light text-[16px] md:text-[18px] leading-[1.6] text-white/85 max-w-[60ch]">
              Archival photography from our 2020 gathering — inauguration ceremonies, cultural showcases, artisanal stalls, and community honours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
