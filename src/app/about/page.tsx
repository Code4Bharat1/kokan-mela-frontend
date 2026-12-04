export default function AboutPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-light-primary text-light-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-sm">
          <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-tertiary">About &amp; Vision</span>
          <h1 data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-primary text-balance">
            Kokan Cultural Foundation
          </h1>
          <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-primary/85 max-w-2xl text-pretty">
            Celebrating our heritage, connecting our people, and creating lasting pathways for future generations.
          </p>
        </div>
      </section>

      {/* ABOUT FOUNDATION */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-secondary">The Institution</span>
            <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary text-balance">
              Rooted in Konkan Heritage, Built for Community Future
            </h2>
            <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
              Established as a dedicated cultural and community organisation, the Kokan Cultural Foundation preserves and champions the living traditions of the Konkan coast while building bridges between generations, institutions, and the global Kokani diaspora.
            </p>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              Building on the landmark success of Kokan Mela 2020, the Foundation brings together families, scholars, artisans, entrepreneurs, and youth in Mumbai for the International Kokan Festival 2026 — hosted on 25–27 December 2026 at Saboo Siddik College Ground, Byculla, Mumbai.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-gutter-md items-stretch">
            <div className="col-span-7">
              <img loading="lazy" src="/images/about_coastal_fort.jpg" alt="Historic Konkan coastal sea fort and shoreline" className="w-full h-80 object-cover rounded-xl border border-light-outline-variant" />
            </div>
            <div className="col-span-5 flex flex-col gap-gutter-md">
              <img loading="lazy" src="/images/kcf_press_team.jpg" alt="Kokan Cultural Foundation leadership planning meeting" className="w-full h-48 object-cover rounded-xl border border-light-outline-variant" />
              <div className="bg-light-surface-container-low rounded-xl p-gutter-md border border-light-outline-variant flex-1 flex flex-col justify-center">
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-primary">Mumbai 2026</span>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">25–27 December 2026 · Byculla</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VISION (3 PILLARS) */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-section-sm">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-secondary">Our Vision</span>
            <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-primary text-balance">
              Three Pillars of Purpose, Platform, and Opportunity
            </h2>
          </div>

          {/* Vision 1 */}
          <article className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5">
              <img loading="lazy" src="/images/vision_heritage.png" alt="Traditional bullock cart amidst lush Konkan fields" className="w-full h-full min-h-64 object-cover" />
            </div>
            <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-center gap-gutter-md">
              <span className="self-start px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm uppercase">01 · The Purpose</span>
              <h3 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary">Celebrating Our Heritage</h3>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                Kokan’s heritage lives in its language, literature, food, architecture, coastal traditions, music, and stories passed from one generation to the next. The International Kokan Festival brings these expressions into one shared public platform — so they can be experienced, respected, and carried forward.
              </p>
              <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm">
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-primary">Language &amp; literature</span>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-primary">Food &amp; traditions</span>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-primary">Coastal history &amp; arts</span>
              </div>
            </div>
          </article>

          {/* Vision 2 */}
          <article className="bg-light-secondary text-light-on-secondary rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-center gap-gutter-md order-2 lg:order-1">
              <span className="self-start px-gutter-md py-gutter-xs rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-sm uppercase">02 · The Platform</span>
              <h3 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-on-secondary">Connecting Our People</h3>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-secondary/90 text-pretty max-w-prose">
                The festival brings families, youth, professionals, entrepreneurs, artists, and institutions into one shared conversation, creating space to meet, exchange ideas, celebrate together, and build relationships that last beyond the festival.
              </p>
              <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm">
                <span className="px-gutter-md py-gutter-xs rounded-full border border-light-tertiary/50 font-label text-label-md text-light-on-secondary">Families &amp; youth</span>
                <span className="px-gutter-md py-gutter-xs rounded-full border border-light-tertiary/50 font-label text-label-md text-light-on-secondary">Professionals &amp; entrepreneurs</span>
                <span className="px-gutter-md py-gutter-xs rounded-full border border-light-tertiary/50 font-label text-label-md text-light-on-secondary">Associations &amp; institutions</span>
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2">
              <img loading="lazy" src="/images/vision_people.jpg" alt="Multi-generational Konkani community members in conversation" className="w-full h-full min-h-64 object-cover" />
            </div>
          </article>

          {/* Vision 3 */}
          <article className="bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5">
              <img loading="lazy" src="/images/vision_future.jpg" alt="Youth and mentors connecting at the community job fair" className="w-full h-full min-h-64 object-cover" />
            </div>
            <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-center gap-gutter-md">
              <span className="self-start px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm uppercase">03 · The Opportunity</span>
              <h3 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary">Creating Our Future</h3>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                By bringing people together, the International Kokan Festival creates practical pathways for the next generation — connecting young people with mentors, employers, entrepreneurs, and institutions.
              </p>
              <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm">
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-secondary">Youth &amp; mentors</span>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-secondary">Job Fair &amp; enterprise</span>
                <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-light-secondary">Institutions &amp; diaspora</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* LONG-TERM VISION (5 OBJECTIVES) */}
      <section className="bg-light-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-secondary">The Long View</span>
            <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-primary text-balance">
              A festival that lives beyond three days
            </h2>
            <img loading="lazy" src="/images/longview_dancers.jpg" alt="Traditional Konkani folk dancers in festive attire" className="w-full h-80 object-cover rounded-xl border border-light-outline-variant mt-gutter-sm" />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-display text-headline-lg text-light-primary tabular-nums shrink-0">01</span>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface pt-gutter-xs">Build a recurring platform for Kokan culture and community.</p>
            </div>
            <div className="flex items-start gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-display text-headline-lg text-light-primary tabular-nums shrink-0">02</span>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface pt-gutter-xs">Create a living archive of Kokan history, literature, language, and heritage.</p>
            </div>
            <div className="flex items-start gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-display text-headline-lg text-light-primary tabular-nums shrink-0">03</span>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface pt-gutter-xs">Connect young people with mentors, employers, and experienced professionals.</p>
            </div>
            <div className="flex items-start gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-display text-headline-lg text-light-primary tabular-nums shrink-0">04</span>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface pt-gutter-xs">Grow business links across Kokan enterprises and the global diaspora.</p>
            </div>
            <div className="flex items-start gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-display text-headline-lg text-light-primary tabular-nums shrink-0">05</span>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface pt-gutter-xs">Keep Kokan associations and institutions working together.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
