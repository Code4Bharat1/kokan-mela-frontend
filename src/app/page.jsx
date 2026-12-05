import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroAnimated } from "@/components/HeroAnimated";
import { CountUpRange } from "@/components/CountUpRange";

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <HeroAnimated
        bgChildren={
          <img
            fetchPriority="high"
            src="/images/hero_konkan_villas_sunrise.jpg"
            alt="Konkan coastal houses, coconut palms, and sea at sunrise"
            className="w-full h-full object-cover object-center"
          />
        }
        contentChildren={
          <>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-label-lg text-light-secondary">
              <span className="font-semibold text-light-primary">Kokan Cultural Foundation</span>
              <span className="text-light-on-surface/30" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <span className="material-symbols-outlined text-[18px] text-light-secondary" aria-hidden="true">
                  calendar_month
                </span>
                <span>25–27 December 2026</span>
              </span>
            </div>

            <h1 className="font-display text-display-xl-mobile sm:text-display-xl font-semibold text-light-on-primary-container text-balance">
              International Kokan Festival 2026
            </h1>

            <p className="font-body text-body-lg sm:text-headline-sm font-normal text-light-on-surface-variant max-w-xl text-pretty leading-relaxed">
              Celebrating our heritage, connecting our people, and creating pathways for the future
            </p>

            <div className="flex items-center gap-2 text-light-on-surface-variant">
              <span className="material-symbols-outlined text-[20px] text-light-secondary shrink-0" aria-hidden="true">
                location_on
              </span>
              <span className="font-body text-body-md font-medium text-light-on-surface">
                Saboo Siddik College Ground, Byculla, Mumbai
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a
                href="/programmes"
                style={{ "--wipe-color": "#104D59" }}
                className="btn-wipe group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg font-medium transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(47,49,146,0.22)] active:translate-y-0 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Explore the festival</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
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
              Preserving Konkan’s living language, architecture, cuisine, and coastal traditions while connecting families, professionals, and youth with practical pathways for the future.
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
                className="group inline-flex items-center gap-2 font-label text-label-lg font-medium text-light-primary transition-colors duration-150 hover:text-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
              >
                <span>Read our full story &amp; 5 long-term objectives</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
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
              className="group inline-flex items-center gap-2 font-label text-label-lg font-medium text-light-primary transition-colors duration-150 hover:text-light-secondary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              <span>Explore programmes &amp; reach</span>
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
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
                A meaningful platform connecting families, students, employers, and the global Kokani diaspora — built on previous experience, subject to final programme development and outreach.
              </p>
              <a
                href="/programmes#why-support"
                className="group self-start inline-flex items-center gap-2 font-label text-label-lg font-medium text-light-tertiary transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-tertiary"
              >
                <span>See why partners support the festival</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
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
              className="group inline-flex items-center gap-2 font-label text-label-lg font-medium text-light-primary transition-colors duration-150 hover:text-light-secondary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              <span>View full photo gallery (60 photos)</span>
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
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
              <div className="px-gutter-md py-3 bg-light-surface border-t border-light-on-surface/10 flex items-center justify-between gap-2 shrink-0">
                <div>
                  <p className="font-headline text-headline-sm font-semibold text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                    Grand main stage celebration
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Kokan Mela 2020 · Stage &amp; Awards
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-light-primary"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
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

      {/* GLIMPSE 4: SPONSORSHIP PACKAGES */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-on-surface/10">
        <ScrollReveal direction="right">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md font-semibold text-light-secondary">
                04 · Sponsorship Packages
              </span>
              <h2 className="font-display text-display-lg-mobile sm:text-display-lg font-semibold text-light-primary text-balance">
                Partner Packages
              </h2>
            </div>
            <a
              href="/sponsorship"
              className="group inline-flex items-center gap-2 font-label text-label-lg font-medium text-light-primary transition-colors duration-150 hover:text-light-secondary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              <span>Compare full deliverables &amp; benefits</span>
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <a
              href="/sponsorship"
              className="group bg-light-primary text-light-on-primary rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-[background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:shadow-[0_10px_28px_rgba(47,49,146,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <div>
                <span className="font-label text-label-sm font-semibold text-light-tertiary">
                  Premier tier
                </span>
                <h3 className="font-headline text-headline-sm font-semibold text-white mt-1">
                  Event Partner
                </h3>
                <p className="font-body text-headline-md font-bold text-white tabular-nums tracking-tight mt-3">
                  ₹20 lakh
                </p>
                <p className="font-body text-body-sm text-light-on-primary/80 mt-3 leading-relaxed">
                  3 stalls (2×2m), 3 souvenir pages, 1.5-min LED promo &amp; premier branding
                </p>
              </div>
              <div className="pt-3 border-t border-light-on-primary/15 flex items-center justify-between font-label text-label-md font-medium text-light-tertiary group-hover:text-white transition-colors duration-150">
                <span>View full benefits</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </div>
            </a>

            <a
              href="/sponsorship"
              className="group bg-light-surface rounded-xl border border-light-on-surface/10 p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/30 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <div>
                <span className="font-label text-label-sm font-medium text-light-secondary">
                  Major tier
                </span>
                <h3 className="font-headline text-headline-sm font-semibold text-light-primary mt-1">
                  Sponsor
                </h3>
                <p className="font-body text-headline-md font-bold text-light-primary tabular-nums tracking-tight mt-3">
                  ₹10 lakh
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-3 leading-relaxed">
                  2 stalls (2×2m), 2 souvenir pages, 1-min LED promo &amp; VIP lounge branding
                </p>
              </div>
              <div className="pt-3 border-t border-light-on-surface/10 flex items-center justify-between font-label text-label-md font-medium text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                <span>View full benefits</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </div>
            </a>

            <a
              href="/sponsorship"
              className="group bg-light-surface rounded-xl border border-light-on-surface/10 p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/30 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <div>
                <span className="font-label text-label-sm font-medium text-light-secondary">
                  Associate tier
                </span>
                <h3 className="font-headline text-headline-sm font-semibold text-light-primary mt-1">
                  Co-Sponsor
                </h3>
                <p className="font-body text-headline-md font-bold text-light-primary tabular-nums tracking-tight mt-3">
                  ₹5 lakh
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-3 leading-relaxed">
                  1 stall (2×2m), 1 souvenir page, stage LED backdrop &amp; gate branding
                </p>
              </div>
              <div className="pt-3 border-t border-light-on-surface/10 flex items-center justify-between font-label text-label-md font-medium text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                <span>View full benefits</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </div>
            </a>

            <a
              href="/sponsorship"
              className="group bg-light-surface rounded-xl border border-light-on-surface/10 p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary/30 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <div>
                <span className="font-label text-label-sm font-medium text-light-secondary">
                  Community tier
                </span>
                <h3 className="font-headline text-headline-sm font-semibold text-light-primary mt-1">
                  Donor
                </h3>
                <p className="font-body text-headline-md font-bold text-light-primary tabular-nums tracking-tight mt-3">
                  ₹50,000{" "}
                  <span className="font-body text-body-sm font-normal text-light-on-surface-variant">
                    onwards
                  </span>
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-3 leading-relaxed">
                  1 souvenir page, main stage logo, VIP lounge &amp; periodic announcements
                </p>
              </div>
              <div className="pt-3 border-t border-light-on-surface/10 flex items-center justify-between font-label text-label-md font-medium text-light-primary group-hover:text-light-secondary transition-colors duration-150">
                <span>View full benefits</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </div>
            </a>
          </div>
        </div>
        </ScrollReveal>
      </section>

      {/* GLIMPSE 5: LEADERSHIP TEAMS */}
      <section className="bg-light-surface py-section-lg border-b border-light-on-surface/10">
        <ScrollReveal direction="left">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md font-semibold text-light-secondary">
                05 · Foundation &amp; Ladies Leadership
              </span>
              <h2 className="font-display text-display-lg-mobile sm:text-display-lg font-semibold text-light-primary text-balance">
                Guided by 20 Community Leaders
              </h2>
            </div>
            <a
              href="/leadership"
              className="group inline-flex items-center gap-2 font-label text-label-lg font-medium text-light-primary transition-colors duration-150 hover:text-light-secondary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            >
              <span>Meet all 9 Foundation &amp; 11 Ladies leaders</span>
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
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
                  className="group rounded-xl border border-light-on-surface/10 bg-light-surface-container-low/60 p-gutter-md flex items-center gap-gutter-md transition-[border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-light-surface hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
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
                  className="group rounded-xl border border-light-on-surface/10 bg-light-surface-container-low/60 p-gutter-md flex items-center gap-gutter-md transition-[border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-light-surface hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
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
                  className="group rounded-xl border border-light-on-surface/10 bg-light-surface-container-low/60 p-gutter-md flex items-center gap-gutter-md transition-[border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-light-surface hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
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
                  className="group rounded-xl border border-light-on-surface/10 bg-light-surface-container-low/60 p-gutter-md flex items-center gap-gutter-md transition-[border-color,background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-light-surface hover:border-light-primary/25 hover:shadow-[0_6px_20px_rgba(27,27,33,0.06)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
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
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
            <a
              href="/programmes"
              style={{ "--wipe-color": "#FFFFFF" }}
              className="btn-wipe group inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-lg border border-white/25 text-white font-label text-label-lg font-medium transition-[color,border-color,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:text-light-secondary hover:border-white active:translate-y-0 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore programmes</span>
              <span
                className="material-symbols-outlined text-[16px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </div>
        </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
