import Image from "next/image";
import Link from "next/link";

export function MelaHero() {
  return (
    <section
      aria-labelledby="mela-hero-heading"
      className="relative w-full overflow-hidden bg-navy-blue text-white py-10 md:py-12 lg:py-14 border-b-4 border-coastal-cyan"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Masthead */}
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-editorial-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-coastal-cyan"
            >
              <Link href="/" className="hover:text-white transition-colors duration-150">
                Home
              </Link>
              <span aria-hidden="true" className="text-white/35">
                /
              </span>
              <span>Kokan Mela</span>
              <span aria-hidden="true" className="text-white/35">
                /
              </span>
              <span className="text-white">2020 Gallery</span>
            </nav>

            <h1
              id="mela-hero-heading"
              className="font-editorial-serif font-semibold text-[38px] sm:text-[48px] lg:text-[58px] leading-[1.06] tracking-[-0.02em] text-white"
            >
              <span className="italic font-normal text-coastal-cyan">Previous </span>
              Kokan Mela <span className="text-coastal-cyan">2020</span>
            </h1>

            <p className="font-editorial-sans font-light text-[15px] md:text-[16px] leading-[1.6] text-white/85 max-w-[48ch]">
              Archival photography from our 2020 gathering — inauguration ceremonies, cultural showcases, artisanal stalls, and community honours.
            </p>

            {/* Compact Exhibition Metadata & Action */}
            <div className="pt-4 mt-1 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <span className="font-editorial-sans text-[12px] text-white/80">
                <strong className="text-coastal-cyan font-semibold">49 Frames</strong> · Saboo Siddik Ground, Mumbai
              </span>

              <a
                href="#curated-mosaic"
                className="group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-coastal-cyan text-navy-blue font-editorial-sans text-[12px] font-bold uppercase tracking-[0.12em] hover:bg-white transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coastal-cyan"
              >
                <span>Explore Highlights</span>
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-[15px] transition-transform duration-150 group-hover:translate-y-0.5"
                >
                  south
                </span>
              </a>
            </div>
          </div>

          {/* Right Framed Archival Cover */}
          <div className="col-span-12 lg:col-span-6">
            <div className="p-2 rounded-[6px] bg-white/10 border border-white/20">
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[4px] bg-deep-teal">
                <Image
                  src="/images/mela_stage_confetti.jpg"
                  alt="Grand Main Stage Celebration at Kokan Mela 2020 with confetti falling into frame"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="pt-2.5 pb-1 px-1 flex items-center justify-between gap-3">
                <span className="font-editorial-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-coastal-cyan">
                  Grand Main Stage Celebration
                </span>
                <span className="font-editorial-sans text-[11px] text-white/70">
                  Inaugural Evening · 2020
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
