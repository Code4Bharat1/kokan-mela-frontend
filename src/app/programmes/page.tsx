export default function ProgrammesPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-light-primary text-light-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-sm">
          <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-tertiary">The Programme &amp; Impact</span>
          <h1 data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-primary text-balance">
            One festival, many ways to experience Kokan
          </h1>
          <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-primary/85 max-w-2xl text-pretty">
            Four major programmes designed to celebrate coastal culture, regional cuisine, youth employment, and community excellence.
          </p>
        </div>
      </section>

      {/* FOUR MAJOR PROGRAMMES */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <article className="lg:col-span-7 bg-light-surface-container-low rounded-xl border border-light-outline-variant overflow-hidden flex flex-col">
            <img loading="lazy" src="/images/prog_village.jpg" alt="Kokan Village traditional architecture and rural life" className="w-full h-72 object-cover" />
            <div className="p-gutter-xl flex flex-col gap-gutter-sm flex-1 justify-between">
              <div>
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-secondary">Programme 01</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-xs">Kokan Village — Kokan Ki Pehchan</h2>
                <p data-design-text-token="title-md" className="font-title text-title-md text-light-secondary mt-gutter-xs">Life, Architecture, Customs</p>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                An immersive recreation of Konkani village life, traditional coastal architecture, everyday customs, and living regional traditions.
              </p>
            </div>
          </article>

          <article className="lg:col-span-5 bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden flex flex-col">
            <img loading="lazy" src="/images/prog_food.png" alt="Authentic Konkani coastal fish fry and regional cuisine" className="w-full h-72 object-cover" />
            <div className="p-gutter-xl flex flex-col gap-gutter-sm flex-1 justify-between">
              <div>
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-secondary">Programme 02</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-xs">Kokani Food Pavilion</h2>
                <p data-design-text-token="title-md" className="font-title text-title-md text-light-secondary mt-gutter-xs">Regional Cuisine</p>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Celebrating authentic coastal flavours, heirloom recipes, and culinary craftsmanship from across the Konkan belt.
              </p>
            </div>
          </article>

          <article className="lg:col-span-5 bg-light-surface rounded-xl border border-light-outline-variant overflow-hidden flex flex-col">
            <img loading="lazy" src="/images/prog_forum.jpg" alt="Employment and Business Forum exhibition booths" className="w-full h-64 object-cover" />
            <div className="p-gutter-xl flex flex-col gap-gutter-sm flex-1 justify-between">
              <div>
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-secondary">Programme 03</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-xs">Employment and Business Forum</h2>
                <p data-design-text-token="title-md" className="font-title text-title-md text-light-secondary mt-gutter-xs">Economic Opportunity</p>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Connecting young people, job seekers, and entrepreneurs directly with mentors, employers, and business institutions.
              </p>
            </div>
          </article>

          <article className="lg:col-span-7 bg-light-surface-container-low rounded-xl border border-light-outline-variant overflow-hidden flex flex-col">
            <img loading="lazy" src="/images/prog_awards.jpg" alt="Traditional Konkani folk celebration and excellence awards" className="w-full h-64 object-cover" />
            <div className="p-gutter-xl flex flex-col gap-gutter-sm flex-1 justify-between">
              <div>
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-secondary">Programme 04</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-xs">Kokan Excellence Awards</h2>
                <p data-design-text-token="title-md" className="font-title text-title-md text-light-secondary mt-gutter-xs">Role Models for tomorrow</p>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Honouring accomplished individuals and community changemakers whose work inspires the next generation of Konkani youth.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* WHY SUPPORT THE FESTIVAL */}
      <section id="why-support" className="bg-light-surface-container-low py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <img loading="lazy" src="/images/support_auditorium.jpg" alt="Packed cultural auditorium during Kokan festival stage programme" className="w-full h-[460px] object-cover rounded-xl border border-light-outline-variant shadow-md" />
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div>
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-secondary">Sponsors &amp; Donors</span>
              <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-primary mt-gutter-xs text-balance">
                Why Partners, Sponsors &amp; Donors Should Support the Festival
              </h2>
              <p data-design-text-token="title-lg" className="font-title text-title-lg text-light-secondary mt-gutter-sm">
                The community gains a platform to connect, contribute, learn, and benefit.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg flex items-start gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">diversity_3</span>
                </span>
                <div>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-light-primary">Connect the community</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">
                    Bring families, professionals, business owners, students, and the global Kokani diaspora together through participation, shared experiences, and relationships.
                  </p>
                </div>
              </div>

              <div className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg flex items-start gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-secondary text-light-on-secondary shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">work</span>
                </span>
                <div>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-light-primary">Create opportunity</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">
                    Connect young people with employers, entrepreneurs, mentors, and institutions through the festival’s programmes and Job Fair.
                  </p>
                </div>
              </div>

              <div className="bg-light-surface rounded-lg border border-light-outline-variant p-gutter-lg flex items-start gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-tertiary text-light-on-tertiary shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">workspace_premium</span>
                </span>
                <div>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-light-primary">Build lasting value</h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs text-pretty">
                    Strengthen heritage, community participation, and partnerships that continue beyond the three-day festival.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTED REACH */}
      <section className="bg-light-primary text-light-on-primary py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-tertiary">Projected Reach</span>
            <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-on-primary text-balance">
              A meaningful platform with a credible reach opportunity
            </h2>

            <div className="py-gutter-md border-y border-light-on-primary/20 flex flex-col gap-gutter-xs">
              <p data-design-text-token="display-xl" className="font-display text-display-xl text-light-tertiary tabular-nums">
                40,000–50,000
              </p>
              <p data-design-text-token="label-lg" className="font-label text-label-lg uppercase text-light-on-primary">
                Estimated Footfall
              </p>
              <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-primary/80 mt-gutter-xs">
                Based on previous experience, subject to final programme development and outreach.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="bg-light-on-primary/10 rounded-lg p-gutter-md border border-light-on-primary/15">
                <span className="material-symbols-outlined text-title-lg text-light-tertiary" aria-hidden="true">groups</span>
                <p data-design-text-token="title-md" className="font-title text-title-md text-light-on-primary mt-gutter-xs">People reached</p>
              </div>
              <div className="bg-light-on-primary/10 rounded-lg p-gutter-md border border-light-on-primary/15">
                <span className="material-symbols-outlined text-title-lg text-light-tertiary" aria-hidden="true">event_note</span>
                <p data-design-text-token="title-md" className="font-title text-title-md text-light-on-primary mt-gutter-xs">Programmes</p>
              </div>
              <div className="bg-light-on-primary/10 rounded-lg p-gutter-md border border-light-on-primary/15">
                <span className="material-symbols-outlined text-title-lg text-light-tertiary" aria-hidden="true">trending_up</span>
                <p data-design-text-token="title-md" className="font-title text-title-md text-light-on-primary mt-gutter-xs">Opportunities</p>
              </div>
              <div className="bg-light-on-primary/10 rounded-lg p-gutter-md border border-light-on-primary/15">
                <span className="material-symbols-outlined text-title-lg text-light-tertiary" aria-hidden="true">volunteer_activism</span>
                <p data-design-text-token="title-md" className="font-title text-title-md text-light-on-primary mt-gutter-xs">Community participation</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img loading="lazy" src="/images/reach_exhibition.jpg" alt="Visitors engaging with exhibition pavilions at the festival" className="w-full h-96 object-cover rounded-xl border border-light-on-primary/20" />
          </div>
        </div>
      </section>
    </>
  );
}
