export default function HomePage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-light-surface overflow-hidden">
        <div className="absolute inset-0">
          <img fetchPriority="high" src="/images/hero_konkan_villas_sunrise.jpg" alt="Konkan coastal houses, coconut palms, and sea at sunrise" className="w-full h-full object-cover" />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-xl pt-section-lg pb-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md uppercase">
                <span>Kokan Cultural Foundation Presents</span>
              </span>
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-primary text-light-on-primary-container font-label text-label-md">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">calendar_month</span>
                <span>25–27 December 2026</span>
              </span>
            </div>

            <h1 data-design-text-token="display-xl" className="font-display text-display-xl text-light-on-primary-container text-balance">
              International Kokan Festival 2026
            </h1>

            <div className="w-28 h-0.5 bg-light-tertiary"></div>

            <p data-design-text-token="headline-md" className="font-headline italic text-headline-md text-light-on-primary-container max-w-2xl text-pretty">
              Celebrating our heritage • Connecting our people • Creating our future.
            </p>

            <div className="flex items-center gap-gutter-sm text-light-on-primary-container">
              <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">location_on</span>
              <span data-design-text-token="body-lg" className="font-body text-body-lg">Saboo Siddik College Ground, Byculla, Mumbai</span>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <a href="/programmes" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change">
                <span data-design-text-token="label-lg">Explore the Festival</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </a>
              <a href="/sponsorship" data-component-id="button-tertiary" data-component-type="button" data-component-variant="tertiary" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full border border-light-primary text-light-on-primary-container font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">handshake</span>
                <span data-design-text-token="label-lg">Become a Partner</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <div className="bg-light-surface/90 rounded-xl p-gutter-lg shadow-lg max-w-xs w-full flex flex-col items-center text-center gap-gutter-sm">
              <img loading="lazy" src="/images/kcf_logo.png" alt="Kokan Cultural Foundation Emblem" className="h-24 w-auto object-contain" />
              <p data-design-text-token="title-md" className="font-headline text-title-md text-light-on-primary-container leading-tight">
                Kokan Cultural Foundation
              </p>
              <div className="w-40 h-px bg-light-tertiary my-gutter-xs"></div>
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-on-primary-container">Three-Day Cultural Gathering</span>
              <p data-design-text-token="body-md" className="font-headline italic text-body-md text-light-on-surface-variant">Heritage · Community · Opportunity</p>
            </div>
          </div>
        </div>

        {/* Organic Coastal Wave Transition */}
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true" className="relative block w-full h-14">
          <path d="M0,40 C260,76 520,4 780,38 C1040,72 1260,18 1440,40 L1440,72 L0,72 Z" className="fill-light-surface"></path>
        </svg>
      </section>

      {/* GLIMPSE 1: ABOUT & VISION */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-light-secondary">01 · About &amp; Vision</span>
            <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-primary text-balance">
              Kokan Cultural Foundation
            </h2>
            <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Preserving Konkan’s living language, architecture, cuisine, and coastal traditions while connecting families, professionals, and youth with practical pathways for the future.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
              <div className="bg-light-surface-container-low rounded-lg p-gutter-md border border-light-outline-variant">
                <p className="font-label text-label-sm uppercase text-light-secondary">The Purpose</p>
                <p className="font-title text-title-md text-light-primary mt-gutter-xs">Celebrating Heritage</p>
              </div>
              <div className="bg-light-surface-container-low rounded-lg p-gutter-md border border-light-outline-variant">
                <p className="font-label text-label-sm uppercase text-light-secondary">The Platform</p>
                <p className="font-title text-title-md text-light-primary mt-gutter-xs">Connecting People</p>
              </div>
              <div className="bg-light-surface-container-low rounded-lg p-gutter-md border border-light-outline-variant">
                <p className="font-label text-label-sm uppercase text-light-secondary">The Opportunity</p>
                <p className="font-title text-title-md text-light-primary mt-gutter-xs">Creating Future</p>
              </div>
            </div>
            <div className="pt-gutter-sm">
              <a href="/about" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary">
                <span>Read Our Full Story &amp; 5 Long-Term Objectives</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-md">
            <img loading="lazy" src="/images/about_coastal_fort.jpg" alt="Konkan coastal sea fort" className="w-full h-64 object-cover rounded-xl border border-light-outline-variant" />
            <img loading="lazy" src="/images/vision_heritage.png" alt="Konkan rural heritage" className="w-full h-64 object-cover rounded-xl border border-light-outline-variant" />
          </div>
        </div>
      </section>

      {/* GLIMPSE 2: FESTIVAL PROGRAMMES & PROJECTED REACH */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-secondary">02 · Programmes &amp; Reach</span>
              <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-primary text-balance">
                One festival, many ways to experience Kokan
              </h2>
            </div>
            <a href="/programmes" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary shrink-0">
              <span>Explore Programmes &amp; Reach</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <article className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden flex flex-col">
              <img loading="lazy" src="/images/prog_village.jpg" alt="Kokan Village" className="w-full h-40 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-headline text-headline-sm text-light-primary">Kokan Village</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">Life, Architecture, Customs</p>
              </div>
            </article>
            <article className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden flex flex-col">
              <img loading="lazy" src="/images/prog_food.png" alt="Kokani Food Pavilion" className="w-full h-40 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-headline text-headline-sm text-light-primary">Kokani Food Pavilion</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">Regional Cuisine</p>
              </div>
            </article>
            <article className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden flex flex-col">
              <img loading="lazy" src="/images/prog_forum.jpg" alt="Employment and Business Forum" className="w-full h-40 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-headline text-headline-sm text-light-primary">Employment &amp; Business</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">Economic Opportunity</p>
              </div>
            </article>
            <article className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden flex flex-col">
              <img loading="lazy" src="/images/prog_awards.jpg" alt="Kokan Excellence Awards" className="w-full h-40 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-headline text-headline-sm text-light-primary">Excellence Awards</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">Role Models for tomorrow</p>
              </div>
            </article>
          </div>

          {/* Compact Projected Reach Strip */}
          <div className="bg-light-primary text-light-on-primary rounded-xl p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
            <div className="md:col-span-5">
              <span className="font-label text-label-md uppercase text-light-tertiary">Projected Reach</span>
              <p className="font-display text-display-lg text-light-tertiary tabular-nums mt-gutter-xs">40,000–50,000</p>
              <p className="font-label text-label-md uppercase text-light-on-primary">Estimated Footfall</p>
            </div>
            <div className="md:col-span-7 flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-light-on-primary/90">
                A meaningful platform connecting families, students, employers, and the global Kokani diaspora — built on previous experience, subject to final programme development and outreach.
              </p>
              <a href="/programmes#why-support" className="self-start inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-tertiary hover:text-light-surface">
                <span>See Why Partners Support the Festival</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* GLIMPSE 3: PREVIOUS KOKAN MELA 2020 */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-secondary">03 · Moments of Excellence</span>
              <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-primary text-balance">
                Previous Kokan Mela 2020
              </h2>
            </div>
            <a href="/gallery" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary shrink-0">
              <span>View Full Photo Gallery (11+ Photos)</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <img loading="lazy" src="/images/mela_stage_confetti.jpg" alt="Kokan Mela 2020 Main Stage" className="w-full h-52 object-cover rounded-xl border border-light-outline-variant" />
            <img loading="lazy" src="/images/mela_ribbon_cutting.jpg" alt="Inaugural Ribbon Cutting" className="w-full h-52 object-cover rounded-xl border border-light-outline-variant" />
            <img loading="lazy" src="/images/mela_audience_packed.jpg" alt="Packed Community Auditorium" className="w-full h-52 object-cover rounded-xl border border-light-outline-variant" />
            <img loading="lazy" src="/images/mela_youth_exhibit.jpg" alt="Youth Heritage Exhibits" className="w-full h-52 object-cover rounded-xl border border-light-outline-variant" />
          </div>
        </div>
      </section>

      {/* GLIMPSE 4: SPONSORSHIP PACKAGES */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-secondary">04 · Sponsorship Packages</span>
              <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-primary text-balance">
                Partner Packages
              </h2>
            </div>
            <a href="/sponsorship" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary shrink-0">
              <span>Compare Full Deliverables &amp; Benefits</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <div className="bg-light-surface rounded-xl border-2 border-light-primary p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase text-light-secondary">Premier Tier</span>
                <h3 className="font-headline text-headline-sm text-light-primary mt-gutter-xs">Event Partner</h3>
                <p className="font-headline text-headline-lg text-light-secondary tabular-nums mt-gutter-xs">₹20 lakh</p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-sm">3 stalls (2x2m), 3 souvenir pages, 1.5-min LED promo &amp; premier branding.</p>
              </div>
              <a href="/sponsorship" className="font-label text-label-md text-light-primary hover:underline">View full benefits →</a>
            </div>

            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase text-light-secondary">Major Tier</span>
                <h3 className="font-headline text-headline-sm text-light-primary mt-gutter-xs">Sponsor</h3>
                <p className="font-headline text-headline-lg text-light-secondary tabular-nums mt-gutter-xs">₹10 lakh</p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-sm">2 stalls (2x2m), 2 souvenir pages, 1-min LED promo &amp; VIP lounge branding.</p>
              </div>
              <a href="/sponsorship" className="font-label text-label-md text-light-primary hover:underline">View full benefits →</a>
            </div>

            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase text-light-secondary">Associate Tier</span>
                <h3 className="font-headline text-headline-sm text-light-primary mt-gutter-xs">Co-Sponsor</h3>
                <p className="font-headline text-headline-lg text-light-secondary tabular-nums mt-gutter-xs">₹5 lakh</p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-sm">1 stall (2x2m), 1 souvenir page, stage LED backdrop &amp; gate branding.</p>
              </div>
              <a href="/sponsorship" className="font-label text-label-md text-light-primary hover:underline">View full benefits →</a>
            </div>

            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase text-light-secondary">Community Tier</span>
                <h3 className="font-headline text-headline-sm text-light-primary mt-gutter-xs">Donor</h3>
                <p className="font-headline text-headline-md text-light-secondary tabular-nums mt-gutter-xs">₹50,000 Onwards</p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-sm">1 souvenir page, main stage logo, VIP lounge &amp; periodic stage announcements.</p>
              </div>
              <a href="/sponsorship" className="font-label text-label-md text-light-primary hover:underline">View full benefits →</a>
            </div>
          </div>
        </div>
      </section>

      {/* GLIMPSE 5: LEADERSHIP TEAMS */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-secondary">05 · Foundation &amp; Ladies Leadership</span>
              <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-primary text-balance">
                Guided by 20 Community Leaders
              </h2>
            </div>
            <a href="/leadership" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary shrink-0">
              <span>Meet All 9 Foundation &amp; 11 Ladies Leaders</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            <article className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
              <img loading="lazy" src="/images/leader_1_aziz_sawant.png" alt="Dr. Aziz Sawant" className="w-16 h-20 object-cover object-top rounded-lg shrink-0" />
              <div>
                <h3 className="font-headline text-title-lg text-light-primary">Dr. Aziz Sawant</h3>
                <p className="font-label text-label-sm uppercase text-light-secondary">Chairman</p>
              </div>
            </article>
            <article className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
              <img loading="lazy" src="/images/leader_2_kamal_mandlekar.png" alt="Kamal Mandlekar" className="w-16 h-20 object-cover object-top rounded-lg shrink-0" />
              <div>
                <h3 className="font-headline text-title-lg text-light-primary">Kamal Mandlekar</h3>
                <p className="font-label text-label-sm uppercase text-light-secondary">President</p>
              </div>
            </article>
            <article className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
              <img loading="lazy" src="/images/ladies_1_ajas_patankar.jpg" alt="Ajas Fatima Patankar" className="w-16 h-20 object-cover object-top rounded-lg shrink-0" />
              <div>
                <h3 className="font-headline text-title-lg text-light-primary">Ajas Fatima Patankar</h3>
                <p className="font-label text-label-sm uppercase text-light-secondary">Ladies Team</p>
              </div>
            </article>
            <article className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-md flex items-center gap-gutter-md">
              <img loading="lazy" src="/images/ladies_2_rubina_dharwar.jpg" alt="Rubina Dharwar" className="w-16 h-20 object-cover object-top rounded-lg shrink-0" />
              <div>
                <h3 className="font-headline text-title-lg text-light-primary">Rubina Dharwar</h3>
                <p className="font-label text-label-sm uppercase text-light-secondary">Ladies Team</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CLOSING INVITATION BANNER */}
      <section className="bg-light-secondary text-light-on-secondary py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-tertiary">The Invitation</span>
            <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-secondary text-balance">
              Partner with the Vision
            </h2>
            <p className="font-body text-body-lg text-light-on-secondary/90 text-pretty">
              One Vision · One Promise · Next Step — Let’s make the International Kokan Festival a grand celebration of our heritage together.
            </p>
          </div>
          <a href="/sponsorship#partner-invitation" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg hover:bg-light-surface hover:text-light-primary transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">handshake</span>
            <span>Partner with Us</span>
          </a>
        </div>
      </section>
    </>
  );
}
