import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroAnimated } from "@/components/HeroAnimated";
import { CountUpRange } from "@/components/CountUpRange";

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <HeroAnimated
        bgChildren={
          <>
            <img
              fetchPriority="high"
              src="/images/hero_konkan_villas_sunrise.jpg"
              alt="Konkan coastal houses, coconut palms, and sea at sunrise"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-white/88 via-white/60 to-white/15"
              aria-hidden="true"
            />
          </>
        }
        contentChildren={
          <>
            <div className="inline-flex flex-wrap items-center gap-2 self-start rounded-full bg-light-primary px-4 py-1.5 text-white shadow-[0_4px_14px_rgba(47,49,146,0.22)]">
              <span className="w-2 h-2 rounded-full bg-coastal-cyan shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase tracking-wider font-bold">
                Kokan Cultural Foundation · Flagship Edition
              </span>
            </div>

            <h1 className="font-display text-display-xl-mobile sm:text-display-xl font-bold text-light-primary text-balance leading-[1.08]">
              <span className="relative inline-block">
                <span className="relative z-10">International Kokan Festival</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-1 h-3 bg-coastal-cyan/35 -z-0 rounded-sm"
                />
              </span>{" "}
              <span className="inline-flex items-center px-3.5 py-0.5 rounded-xl bg-gradient-to-r from-light-primary to-light-secondary text-white shadow-[0_6px_18px_rgba(47,49,146,0.25)] align-baseline">
                2026
              </span>
            </h1>

            <p className="font-body text-body-lg sm:text-headline-sm font-medium text-light-on-surface max-w-xl text-pretty leading-relaxed">
              Celebrating our heritage, connecting our people, and creating pathways for the future
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-lg bg-white/90 backdrop-blur-sm border border-light-primary/15 px-3.5 py-2 shadow-sm">
                <span className="material-symbols-outlined text-[18px] text-light-primary shrink-0" aria-hidden="true">
                  calendar_month
                </span>
                <span className="font-label text-label-md font-bold text-light-primary tabular-nums">
                  25–27 December 2026
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-white/90 backdrop-blur-sm border border-light-on-surface/10 px-3.5 py-2 shadow-sm">
                <span className="material-symbols-outlined text-[18px] text-light-secondary shrink-0" aria-hidden="true">
                  location_on
                </span>
                <span className="font-body text-body-sm font-semibold text-light-on-surface">
                  Saboo Siddik College Ground, Byculla, Mumbai
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href="/programmes"
                style={{ "--wipe-color": "#104D59" }}
                className="btn-wipe inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg font-semibold transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(47,49,146,0.22)] active:translate-y-0 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Explore the festival</span>
              </a>
              <a
                href="/sponsorship"
                style={{ "--wipe-color": "#2F3192" }}
                className="btn-wipe group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-light-on-surface/20 bg-white/85 backdrop-blur-sm text-light-primary font-label text-label-lg font-medium transition-[color,border-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:text-white hover:border-light-primary hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(27,27,33,0.1)] active:translate-y-0 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-rotate-6"
                  aria-hidden="true"
                >
                  handshake
                </span>
                <span>Become a partner</span>
              </a>
            </div>
          </>
        }
      />

      {/* FEATURED EVENT SPOTLIGHT: INTERNATIONAL KOKAN FESTIVAL 2026 */}
      <section aria-label="International Kokan Festival 2026 Highlights" className="bg-light-surface pt-4 pb-10">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0F124A] via-light-primary to-[#104D59] text-white p-6 sm:p-8 shadow-[0_14px_34px_rgba(15,18,74,0.18)]">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-xl">
                <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/15 border border-white/20 px-3 py-1">
                  <span className="material-symbols-outlined text-[15px] text-coastal-cyan" aria-hidden="true">
                    celebration
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-wider text-coastal-cyan">
                    Upcoming Landmark Event
                  </span>
                </div>
                <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg font-bold text-white text-balance">
                  International Kokan Festival 2026
                </h2>
                <p className="font-body text-body-md text-white/85 text-pretty">
                  Join thousands of families, artists, entrepreneurs, and community leaders in Mumbai for three days of Konkan culture, cuisine, exhibitions, and career opportunities.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 lg:w-[460px] shrink-0">
                <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-3">
                  <p className="font-label text-label-sm uppercase text-coastal-cyan">Dates</p>
                  <p className="font-title text-title-md font-bold text-white mt-0.5 tabular-nums">
                    25–27 Dec
                  </p>
                  <p className="font-body text-body-sm text-white/75">3-Day Festival</p>
                </div>
                <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-3">
                  <p className="font-label text-label-sm uppercase text-coastal-cyan">Venue</p>
                  <p className="font-title text-title-md font-bold text-white mt-0.5">
                    Byculla
                  </p>
                  <p className="font-body text-body-sm text-white/75">Saboo Siddik Ground</p>
                </div>
                <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-3 flex flex-col justify-between">
                  <div>
                    <p className="font-label text-label-sm uppercase text-coastal-cyan">Get Involved</p>
                    <p className="font-title text-title-md font-bold text-white mt-0.5">
                      Stalls &amp; Passes
                    </p>
                  </div>
                  <a
                    href="/contact"
                    className="mt-1 inline-flex items-center gap-1 font-label text-label-sm font-bold text-coastal-cyan hover:text-white transition-colors"
                  >
                    <span>Enquire now</span>
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* GLIMPSE 1: ABOUT & VISION */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <ScrollReveal direction="left">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md font-semibold text-light-secondary">
              01 · About &amp; Vision
            </span>
            <h2 className="font-display text-display-lg-mobile sm:text-display-lg font-semibold text-light-primary text-balance">
              Kokan Cultural Foundation
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose leading-relaxed">
              Preserving Konkan’s living heritage, cuisine, and traditions while connecting families and youth with opportunities for the future.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-light-on-surface/10 border-y border-light-on-surface/10 py-4 my-1">
              <div className="pb-3 sm:pb-0 sm:pr-4">
                <p className="font-label text-label-sm text-light-on-surface-variant">Purpose</p>
                <p className="font-title text-title-md font-semibold text-light-primary mt-1">
                  Celebrating heritage
                </p>
              </div>
              <div className="py-3 sm:py-0 sm:px-4">
                <p className="font-label text-label-sm text-light-on-surface-variant">Platform</p>
                <p className="font-title text-title-md font-semibold text-light-primary mt-1">
                  Connecting people
                </p>
              </div>
              <div className="pt-3 sm:pt-0 sm:pl-4">
                <p className="font-label text-label-sm text-light-on-surface-variant">Opportunity</p>
                <p className="font-title text-title-md font-semibold text-light-primary mt-1">
                  Creating future
                </p>
              </div>
            </div>

            <div className="pt-1">
              <a
                href="/about"
                className="font-label text-label-lg font-bold text-light-primary underline underline-offset-4 decoration-light-primary/40 transition-colors duration-150 hover:text-light-secondary hover:decoration-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
              >
                Read our story
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-gutter-md items-start">
            <img
              loading="lazy"
              src="/images/about_coastal_fort.jpg"
              alt="Konkan coastal sea fort"
              className="col-span-7 w-full h-72 sm:h-80 object-cover rounded-xl border border-light-on-surface/10 shadow-[0_8px_24px_rgba(27,27,33,0.06)]"
            />
            <img
              loading="lazy"
              src="/images/vision_heritage.png"
              alt="Konkan rural heritage"
              className="col-span-5 w-full h-56 sm:h-64 sm:mt-10 object-cover rounded-xl border border-light-on-surface/10 shadow-[0_8px_24px_rgba(27,27,33,0.06)]"
            />
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* GLIMPSE 2: FESTIVAL PROGRAMMES & PROJECTED REACH */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-on-surface/10">
        <ScrollReveal direction="right">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md font-semibold text-light-secondary">
                02 · Programmes &amp; Reach
              </span>
              <h2 className="font-display text-display-lg-mobile sm:text-display-lg font-semibold text-light-primary text-balance">
                One festival, many ways to experience Kokan
              </h2>
            </div>
            <a
              href="/programmes"
              className="font-label text-label-lg font-bold text-light-primary underline underline-offset-4 decoration-light-primary/40 transition-colors duration-150 hover:text-light-secondary hover:decoration-light-secondary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              Explore programmes
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <a
              href="/programmes"
              className="group bg-light-surface rounded-xl border border-light-on-surface/10 overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <img loading="lazy" src="/images/prog_village.jpg" alt="Kokan Village" className="w-full h-40 object-cover" />
              <div className="p-gutter-md flex-1 flex flex-col justify-between gap-1">
                <div>
                  <span className="font-label text-[11px] text-light-on-surface-variant tabular-nums">01</span>
                  <h3 className="font-headline text-headline-sm font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    Kokan Village
                  </h3>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Life, architecture &amp; customs
                </p>
              </div>
            </a>

            <a
              href="/programmes"
              className="group bg-light-surface rounded-xl border border-light-on-surface/10 overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <img loading="lazy" src="/images/prog_food.png" alt="Kokani Food Pavilion" className="w-full h-40 object-cover" />
              <div className="p-gutter-md flex-1 flex flex-col justify-between gap-1">
                <div>
                  <span className="font-label text-[11px] text-light-on-surface-variant tabular-nums">02</span>
                  <h3 className="font-headline text-headline-sm font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    Kokani Food Pavilion
                  </h3>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Regional coastal cuisine
                </p>
              </div>
            </a>

            <a
              href="/programmes"
              className="group bg-light-surface rounded-xl border border-light-on-surface/10 overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <img loading="lazy" src="/images/prog_forum.jpg" alt="Employment and Business Forum" className="w-full h-40 object-cover" />
              <div className="p-gutter-md flex-1 flex flex-col justify-between gap-1">
                <div>
                  <span className="font-label text-[11px] text-light-on-surface-variant tabular-nums">03</span>
                  <h3 className="font-headline text-headline-sm font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    Employment &amp; Business
                  </h3>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Economic opportunity
                </p>
              </div>
            </a>

            <a
              href="/programmes"
              className="group bg-light-surface rounded-xl border border-light-on-surface/10 overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <img loading="lazy" src="/images/prog_awards.jpg" alt="Kokan Excellence Awards" className="w-full h-40 object-cover" />
              <div className="p-gutter-md flex-1 flex flex-col justify-between gap-1">
                <div>
                  <span className="font-label text-[11px] text-light-on-surface-variant tabular-nums">04</span>
                  <h3 className="font-headline text-headline-sm font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    Excellence Awards
                  </h3>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Role models for tomorrow
                </p>
              </div>
            </a>
          </div>

          {/* Compact Projected Reach Strip */}
          <div className="bg-light-primary text-light-on-primary rounded-xl p-gutter-lg lg:p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
            <div className="md:col-span-5 flex flex-col gap-1">
              <span className="font-label text-label-md font-medium text-light-tertiary">
                Projected reach
              </span>
              <p className="font-body text-display-lg-mobile sm:text-display-lg font-bold text-white tabular-nums tracking-tight leading-none mt-1">
                <CountUpRange from={40000} to={50000} />
              </p>
              <p className="font-body text-body-sm text-light-on-primary/75 mt-1">
                Estimated footfall across three days
              </p>
            </div>
            <div className="md:col-span-7 md:border-l md:border-light-on-primary/15 md:pl-gutter-xl flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-light-on-primary/85 leading-relaxed">
                Connecting families, students, employers, and the global Kokani diaspora across three days of culture and enterprise.
              </p>
              <a
                href="/programmes#why-support"
                className="self-start font-label text-label-lg font-bold text-light-tertiary underline underline-offset-4 decoration-light-tertiary/50 transition-colors duration-150 hover:text-white hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-tertiary"
              >
                Why partners support us
              </a>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* GLIMPSE 3: PREVIOUS KOKAN MELA 2020 */}
      <section className="bg-light-surface py-section-lg border-b border-light-on-surface/10">
        <ScrollReveal direction="left">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md font-semibold text-light-secondary">
                03 · Moments of Excellence
              </span>
              <h2 className="font-display text-display-lg-mobile sm:text-display-lg font-semibold text-light-primary text-balance">
                Previous Kokan Mela 2020
              </h2>
            </div>
            <a
              href="/gallery"
              className="font-label text-label-lg font-bold text-light-primary underline underline-offset-4 decoration-light-primary/40 transition-colors duration-150 hover:text-light-secondary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              View gallery (60 photos)
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-stretch">
            <a
              href="/gallery"
              className="group lg:col-span-6 rounded-xl border border-light-on-surface/10 bg-light-surface-container-low overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <img
                loading="lazy"
                src="/images/mela_stage_confetti.jpg"
                alt="Kokan Mela 2020 Main Stage"
                className="w-full h-56 sm:h-64 lg:flex-1 object-cover"
              />
              <div className="px-gutter-md py-3 bg-light-surface border-t border-light-on-surface/10">
                <p className="font-headline text-headline-sm font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                  Grand main stage celebration
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Kokan Mela 2020 · Stage &amp; Awards
                </p>
              </div>
            </a>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md self-start">
              <a
                href="/gallery"
                className="group rounded-xl border border-light-on-surface/10 bg-light-surface overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <img loading="lazy" src="/images/mela_ribbon_cutting.jpg" alt="Inaugural Ribbon Cutting" className="w-full h-40 object-cover" />
                <div className="px-gutter-md py-3 border-t border-light-on-surface/10">
                  <p className="font-headline text-title-lg font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    Inaugural ribbon cutting
                  </p>
                </div>
              </a>

              <a
                href="/gallery"
                className="group rounded-xl border border-light-on-surface/10 bg-light-surface overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <img loading="lazy" src="/images/mela_audience_packed.jpg" alt="Packed Community Auditorium" className="w-full h-40 object-cover" />
                <div className="px-gutter-md py-3 border-t border-light-on-surface/10">
                  <p className="font-headline text-title-lg font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    Packed community hall
                  </p>
                </div>
              </a>

              <a
                href="/gallery"
                className="group sm:col-span-2 rounded-xl border border-light-on-surface/10 bg-light-surface overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <img loading="lazy" src="/images/mela_youth_exhibit.jpg" alt="Youth Heritage Exhibits" className="w-full h-40 object-cover" />
                <div className="px-gutter-md py-3 border-t border-light-on-surface/10 flex items-center justify-between gap-2">
                  <p className="font-headline text-title-lg font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    Youth heritage &amp; architectural exhibits
                  </p>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums shrink-0">+56 more</span>
                </div>
              </a>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* GLIMPSE 4: LEADERSHIP TEAMS */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-on-surface/10">
        <ScrollReveal direction="left">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md font-semibold text-light-secondary">
                04 · Foundation &amp; Ladies Leadership
              </span>
              <h2 className="font-display text-display-lg-mobile sm:text-display-lg font-semibold text-light-primary text-balance">
                Guided by 20 Community Leaders
              </h2>
            </div>
            <a
              href="/leadership"
              className="font-label text-label-lg font-bold text-light-primary underline underline-offset-4 decoration-light-primary/40 transition-colors duration-150 hover:text-light-secondary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              Meet all 20 leaders
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl lg:divide-x lg:divide-light-on-surface/10">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-baseline justify-between border-b border-light-on-surface/10 pb-2">
                <h3 className="font-headline text-title-lg font-semibold text-light-primary">
                  Foundation leadership
                </h3>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  9 members
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <a
                  href="/leadership"
                  className="group rounded-xl border border-light-on-surface/10 bg-light-surface p-gutter-md flex items-center gap-gutter-md transition-[border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <img
                    loading="lazy"
                    src="/images/leader_1_aziz_sawant.png"
                    alt="Dr. Aziz Sawant"
                    className="w-16 h-16 object-cover object-top rounded-full ring-1 ring-light-on-surface/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-headline text-title-lg font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150 truncate">
                      Dr. Aziz Sawant
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Chairman</p>
                  </div>
                </a>

                <a
                  href="/leadership"
                  className="group rounded-xl border border-light-on-surface/10 bg-light-surface p-gutter-md flex items-center gap-gutter-md transition-[border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <img
                    loading="lazy"
                    src="/images/leader_2_kamal_mandlekar.png"
                    alt="Kamal Mandlekar"
                    className="w-16 h-16 object-cover object-top rounded-full ring-1 ring-light-on-surface/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-headline text-title-lg font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150 truncate">
                      Kamal Mandlekar
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">President</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-md lg:pl-gutter-xl">
              <div className="flex items-baseline justify-between border-b border-light-on-surface/10 pb-2">
                <h3 className="font-headline text-title-lg font-semibold text-light-primary">
                  Ladies team
                </h3>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  11 members
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <a
                  href="/leadership"
                  className="group rounded-xl border border-light-on-surface/10 bg-light-surface p-gutter-md flex items-center gap-gutter-md transition-[border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <img
                    loading="lazy"
                    src="/images/ladies_1_ajas_patankar.jpg"
                    alt="Ajas Fatima Patankar"
                    className="w-16 h-16 object-cover object-top rounded-full ring-1 ring-light-on-surface/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-headline text-title-lg font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150 truncate">
                      Ajas Fatima Patankar
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Ladies team</p>
                  </div>
                </a>

                <a
                  href="/leadership"
                  className="group rounded-xl border border-light-on-surface/10 bg-light-surface p-gutter-md flex items-center gap-gutter-md transition-[border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <img
                    loading="lazy"
                    src="/images/ladies_2_rubina_dharwar.jpg"
                    alt="Rubina Dharwar"
                    className="w-16 h-16 object-cover object-top rounded-full ring-1 ring-light-on-surface/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-headline text-title-lg font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150 truncate">
                      Rubina Dharwar
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Ladies team</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* CLOSING INVITATION BANNER */}
      <section className="bg-light-secondary text-light-on-secondary py-section-lg">
        <ScrollReveal direction="right">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md font-semibold text-light-tertiary">
              The invitation
            </span>
            <h2 className="font-display text-display-lg-mobile sm:text-display-lg font-semibold text-white text-balance">
              Partner with the Vision
            </h2>
            <p className="font-body text-body-lg text-light-on-secondary/85 text-pretty leading-relaxed">
              One Vision · One Promise · Next Step — Let’s make the International Kokan Festival a grand celebration of our heritage together
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <a
              href="/sponsorship#partner-invitation"
              style={{ "--wipe-color": "#5EC2EB" }}
              className="btn-wipe group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-light-secondary font-label text-label-lg font-semibold transition-[color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:text-light-on-tertiary hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)] active:translate-y-0 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-rotate-6"
                aria-hidden="true"
              >
                handshake
              </span>
              <span>Partner with us</span>
            </a>
            <a
              href="/programmes"
              style={{ "--wipe-color": "#FFFFFF" }}
              className="btn-wipe inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/25 text-white font-label text-label-lg font-semibold transition-[color,border-color,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:text-light-secondary hover:border-white active:translate-y-0 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore programmes</span>
            </a>
          </div>
        </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
