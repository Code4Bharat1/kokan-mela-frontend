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

      {/* SPONSORSHIP NOTE */}
      <section className="bg-light-surface-container-low py-section-lg">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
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
