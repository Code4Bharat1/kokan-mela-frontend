import { ScrollReveal } from "@/components/ScrollReveal";

export default function SponsorshipPage() {
  return (
    <div className="overflow-x-hidden">
      {/* PAGE HEADER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F124A] via-light-primary to-[#104D59] text-white py-section-sm">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
        >
          <defs>
            <pattern id="sponsorship-coastal-lattice" width="56" height="56" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 56 28 L 28 56 L 0 28 Z"
                fill="none"
                stroke="#5EC2EB"
                strokeWidth="0.8"
              />
              <circle cx="28" cy="28" r="2" fill="#FFFFFF" fillOpacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#sponsorship-coastal-lattice)" />
        </svg>
        <ScrollReveal direction="left" className="relative z-10 max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-sm">
          <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-tertiary">Sponsorship Packages</span>
          <h1 data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-primary text-balance">
            Partner Packages &amp; Community Support
          </h1>
          <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-primary/85 max-w-2xl text-pretty">
            Every contribution helps bring the festival to life. Review full print, venue, stage, and digital deliverables across all four tiers.
          </p>
        </ScrollReveal>
      </section>

      {/* FOUR SPONSORSHIP PACKAGES */}
      <section className="bg-light-surface-container-low py-section-lg">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start">

            {/* Event Partner */}
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="min-w-0 bg-light-surface rounded-xl border-2 border-light-primary p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-md transition-[border-color,box-shadow,transform] duration-200 hover:shadow-lg active:translate-y-px focus-within:ring-2 focus-within:ring-light-primary/30">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
                  <div>
                    <span className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm uppercase">Premier Partner Package</span>
                    <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-sm">Event Partner</h2>
                  </div>
                  <p data-design-text-token="headline-lg" className="self-end lg:self-auto font-body text-headline-lg font-bold tracking-tight text-light-secondary tabular-nums shrink-0">₹20 lakh</p>
                </div>

                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md rounded-lg border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-md text-light-primary transition-colors hover:bg-light-primary-container/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary [&::-webkit-details-marker]:hidden">
                    <span>View all benefits</span>
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
                  </summary>
                  <div className="mt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                  <div>
                    <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Print</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding on invitation card.</li>
                      <li>Branding in International Kokan Festival advertisements in newspaper.</li>
                      <li>Branding on social media.</li>
                      <li>Three coloured pages for advertisement in the souvenir book.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Venue and Stage</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding on entrance gate &amp; entrance passage wall.</li>
                      <li>Three stalls of 2x2 meters.</li>
                      <li>Branding on front-side frame of the main stage.</li>
                      <li>Branding on VIP lounge.</li>
                      <li>Branding on wall leading to exit gate &amp; exit gate.</li>
                      <li>Branding on backdrop of stage in Alma Latifi Hall.</li>
                    </ul>
                  </div>
                  </div>

                <div className="mt-gutter-md pt-gutter-md border-t border-light-outline-variant">
                  <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Live and Digital</h3>
                  <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                    <li>Branding on backdrop of stage (LED screen).</li>
                    <li>Promotional video clip of approximately 1.5 minutes, provided by the sponsor, on LED screen at regular intervals.</li>
                    <li>Verbal advertisement by the anchor on stage at regular intervals; script provided by the sponsor.</li>
                    <li>Branding on volunteer T-shirts, if provided by the Event Partner.</li>
                    <li>After-event movie will be regularly pitched on social media, so your brand will be seen by thousands.</li>
                  </ul>
                </div>
                </details>
              </div>

              <footer>
                <a href="mailto:partnerships@kokanculturalfoundation.org?subject=Enquiry%20for%20Event%20Partner%20%E2%80%94%20%E2%82%B920%20lakh" aria-label="Enquire for Event Partner — ₹20 lakh" className="inline-flex w-full items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition duration-150 hover:bg-light-secondary active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                  <span data-design-text-token="label-lg">Enquire for Event Partner</span>
                </a>
              </footer>
            </article>

            {/* Sponsor */}
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="min-w-0 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:border-light-primary/30 hover:shadow-md active:translate-y-px focus-within:ring-2 focus-within:ring-light-primary/30">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
                  <div>
                    <span className="px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm uppercase">Sponsor Package</span>
                    <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-sm">Sponsor</h2>
                  </div>
                  <p data-design-text-token="headline-lg" className="self-end lg:self-auto font-body text-headline-lg font-bold tracking-tight text-light-secondary tabular-nums shrink-0">₹10 lakh</p>
                </div>

                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md rounded-lg border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-md text-light-primary transition-colors hover:bg-light-primary-container/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary [&::-webkit-details-marker]:hidden">
                    <span>View all benefits</span>
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
                  </summary>
                  <div className="mt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                  <div>
                    <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Print</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding on invitation letter.</li>
                      <li>Two coloured pages for advertisement in the souvenir book.</li>
                      <li>Branding on social media.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Venue and Stage</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding on entrance gate &amp; entrance passage wall.</li>
                      <li>Branding on front-side frame of the main stage.</li>
                      <li>Branding on VIP lounge.</li>
                      <li>Branding on wall leading to exit gate &amp; exit gate.</li>
                      <li>Branding on backdrop of stage in Alma Latifi Hall.</li>
                    </ul>
                  </div>
                  </div>

                <div className="mt-gutter-md pt-gutter-md border-t border-light-outline-variant">
                  <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Stalls, Stage and Digital</h3>
                  <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                    <li>Two stalls of 2x2 metres.</li>
                    <li>Branding on backdrop of main stage (LED screen).</li>
                    <li>Promotional video clip of about 1 minute, provided by the sponsor, on LED screen at regular intervals.</li>
                    <li>Verbal advertisement by the anchor on stage at regular intervals; script to be provided by the sponsor.</li>
                    <li>After-event movie regularly pitched on social media after the event, so your brand will be seen by thousands.</li>
                  </ul>
                </div>
                </details>
              </div>

              <footer>
                <a href="mailto:partnerships@kokanculturalfoundation.org?subject=Enquiry%20for%20Sponsor%20%E2%80%94%20%E2%82%B910%20lakh" aria-label="Enquire for Sponsor — ₹10 lakh" className="inline-flex w-full items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg transition duration-150 hover:bg-light-primary active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                  <span data-design-text-token="label-lg">Enquire for Sponsor</span>
                </a>
              </footer>
            </article>

            {/* Co-Sponsor */}
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="min-w-0 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:border-light-primary/30 hover:shadow-md active:translate-y-px focus-within:ring-2 focus-within:ring-light-primary/30">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
                  <div>
                    <span className="px-gutter-md py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm uppercase">Co-Sponsor Package</span>
                    <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-sm">Co-Sponsor</h2>
                  </div>
                  <p data-design-text-token="headline-lg" className="self-end lg:self-auto font-body text-headline-lg font-bold tracking-tight text-light-secondary tabular-nums shrink-0">₹5 lakh</p>
                </div>

                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md rounded-lg border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-md text-light-primary transition-colors hover:bg-light-primary-container/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary [&::-webkit-details-marker]:hidden">
                    <span>View all benefits</span>
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
                  </summary>
                  <div className="mt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                  <div>
                    <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Stall and Print</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>One stall, 2x2 metres.</li>
                      <li>One page in the souvenir book.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Venue and Stage</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding on entrance gate &amp; entrance passage wall.</li>
                      <li>Branding on VIP lounge.</li>
                      <li>Branding on exit gate &amp; wall leading to exit gate.</li>
                      <li>Branding on front-side frame of the main stage.</li>
                    </ul>
                  </div>
                  </div>

                <div className="mt-gutter-md pt-gutter-md border-t border-light-outline-variant">
                  <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Stage and Digital</h3>
                  <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                    <li>Branding on backdrop (LED screen) on main stage.</li>
                    <li>Branding on backdrop of Alma Latifi Hall.</li>
                    <li>Verbal advertisement by anchor on stage at regular intervals.</li>
                    <li>After-event movie will be regularly pitched on social media after the event, so your brand will be seen by thousands regularly.</li>
                  </ul>
                </div>
                </details>
              </div>

              <footer>
                <a href="mailto:partnerships@kokanculturalfoundation.org?subject=Enquiry%20for%20Co-Sponsor%20%E2%80%94%20%E2%82%B95%20lakh" aria-label="Enquire for Co-Sponsor — ₹5 lakh" className="inline-flex w-full items-center justify-center px-gutter-lg py-gutter-md rounded-full border border-light-primary text-light-primary font-label text-label-lg transition duration-150 hover:bg-light-primary-container active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                  <span data-design-text-token="label-lg">Enquire for Co-Sponsor</span>
                </a>
              </footer>
            </article>

            {/* Donor */}
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="min-w-0 bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-sm transition-[border-color,box-shadow,transform] duration-200 hover:border-light-primary/30 hover:shadow-md active:translate-y-px focus-within:ring-2 focus-within:ring-light-primary/30">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
                  <div>
                    <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm uppercase">Donor Package</span>
                    <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-sm">Donor</h2>
                  </div>
                  <p data-design-text-token="headline-md" className="self-end lg:self-auto font-body text-headline-md font-bold tracking-tight text-light-secondary tabular-nums text-right shrink-0">₹50,000 Onwards</p>
                </div>

                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md rounded-lg border border-light-outline-variant px-gutter-md py-gutter-sm font-label text-label-md text-light-primary transition-colors hover:bg-light-primary-container/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary [&::-webkit-details-marker]:hidden">
                    <span>View all benefits</span>
                    <span className="material-symbols-outlined transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
                  </summary>
                  <div className="mt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                  <div>
                    <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Print and Digital</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>One-page advertisement in Souvenir book.</li>
                      <li>After-event movie will be regularly pitched on social media after the event, so your brand will be seen by thousands regularly.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Venue and Stage</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding in VIP Lounge.</li>
                      <li>Branding (logo) on main stage.</li>
                      <li>Branding on the backdrop of Alma Latifi Hall.</li>
                      <li>Branding on front-side frame of the main stage.</li>
                    </ul>
                  </div>
                  </div>

                <div className="mt-gutter-md pt-gutter-md border-t border-light-outline-variant">
                  <h3 className="font-label text-label-sm uppercase text-light-primary mb-gutter-xs">Announcements</h3>
                  <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                    <li>Verbal advertisement by anchor on stage periodically.</li>
                  </ul>
                </div>
                </details>
              </div>

              <footer>
                <a href="mailto:partnerships@kokanculturalfoundation.org?subject=Enquiry%20for%20Donor%20%E2%80%94%20%E2%82%B950%2C000%20Onwards" aria-label="Enquire for Donor — ₹50,000 onwards" className="inline-flex w-full items-center justify-center px-gutter-lg py-gutter-md rounded-full border border-light-primary text-light-primary font-label text-label-lg transition duration-150 hover:bg-light-primary-container active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">
                  <span data-design-text-token="label-lg">Enquire as Donor</span>
                </a>
              </footer>
            </article>
          </div>

          <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant max-w-3xl text-pretty">
              Apart from whatever is offered in the packages, if any specific requirement or suggestion is there, it can be discussed and taken into consideration. Every contribution helps bring the festival to life.
            </p>
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-primary shrink-0">HERITAGE · COMMUNITY · OPPORTUNITY</span>
          </div>
        </ScrollReveal>
      </section>

      {/* PARTNER WITH THE VISION */}
      <section id="partner-invitation" className="bg-light-secondary text-light-on-secondary py-section-lg">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-tertiary">The Invitation</span>
            <h2 data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-secondary text-balance">
              Partner with the Vision
            </h2>
            <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-secondary/90 text-pretty">
              Let’s make the International Kokan Festival a grand celebration of our heritage — bringing Kokani people together from across the globe, shaping our future, and creating memories that will last for generations. Let’s make the beginning together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-sm">
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-primary">One Vision</span>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
                Celebrating our heritage • Connecting our people • Creating our future
              </p>
            </div>
            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-sm">
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-primary">One Promise</span>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
                Use resources responsibly, deliver agreed benefits, and report outcomes transparently.
              </p>
            </div>
            <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-sm">
              <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-primary">Next Step</span>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
                Discuss partnership objectives, support areas, deliverables, and a suitable sponsorship package.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a href="mailto:partnerships@kokanculturalfoundation.org?subject=General%20Partnership%20Enquiry" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-tertiary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">handshake</span>
              <span data-design-text-token="label-lg">Request Partnership Discussion</span>
            </a>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
