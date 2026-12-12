import { ScrollReveal } from "@/components/ScrollReveal";

export default function SponsorshipPage() {
  const sponsorshipPackages = [
  {
    name: "Event Partner",
    badge: "Premier Partner Package",
    badgeStyle: "bg-light-primary text-light-on-primary",
    cardStyle: "border-2 border-light-primary",
    buttonStyle: "bg-light-primary text-light-on-primary hover:bg-light-secondary",
    buttonText: "Enquire for Event Partner",
    subject: "Event Partner — ₹20 lakh",
    sections: [
      {
        title: "Print",
        benefits: [
          "Branding on invitation card.",
          "Branding in International Kokan Festival advertisements in newspaper.",
          "Branding on social media.",
          "Three coloured pages for advertisement in the souvenir book."
        ]
      },
      {
        title: "Venue and Stage",
        benefits: [
          "Branding on entrance gate & entrance passage wall.",
          "Three stalls of 2x2 meters.",
          "Branding on front-side frame of the main stage.",
          "Branding on VIP lounge.",
          "Branding on wall leading to exit gate & exit gate.",
          "Branding on backdrop of stage in Alma Latifi Hall."
        ]
      },
      {
        title: "Live and Digital",
        benefits: [
          "Branding on backdrop of stage (LED screen).",
          "Promotional video clip of approximately 1.5 minutes, provided by the sponsor, on LED screen at regular intervals.",
          "Verbal advertisement by the anchor on stage at regular intervals; script provided by the sponsor.",
          "Branding on volunteer T-shirts, if provided by the Event Partner.",
          "After-event movie will be regularly pitched on social media, so your brand will be seen by thousands."
        ]
      }
    ]
  },
  {
    name: "Sponsor",
    badge: "Sponsor Package",
    badgeStyle: "bg-light-secondary-container text-light-on-secondary-container",
    cardStyle: "border border-light-outline-variant",
    buttonStyle: "border border-light-primary text-light-primary hover:bg-light-primary-container",
    buttonText: "Enquire for Sponsor",
    subject: "Sponsor — ₹10 lakh",
    sections: [
      {
        title: "Print",
        benefits: [
          "Branding on invitation letter.",
          "Two coloured pages for advertisement in the souvenir book.",
          "Branding on social media."
        ]
      },
      {
        title: "Venue and Stage",
        benefits: [
          "Branding on entrance gate & entrance passage wall.",
          "Branding on front-side frame of the main stage.",
          "Branding on VIP lounge.",
          "Branding on wall leading to exit gate & exit gate.",
          "Branding on backdrop of stage in Alma Latifi Hall."
        ]
      },
      {
        title: "Stalls, Stage and Digital",
        benefits: [
          "Two stalls of 2x2 metres.",
          "Branding on backdrop of main stage (LED screen).",
          "Promotional video clip of about 1 minute, provided by the sponsor, on LED screen at regular intervals.",
          "Verbal advertisement by the anchor on stage at regular intervals; script to be provided by the sponsor.",
          "After-event movie regularly pitched on social media after the event, so your brand will be seen by thousands."
        ]
      }
    ]
  },
  {
    name: "Co-Sponsor",
    badge: "Co-Sponsor Package",
    badgeStyle: "bg-light-tertiary-container text-light-on-tertiary-container",
    cardStyle: "border border-light-outline-variant",
    buttonStyle: "border border-light-primary text-light-primary hover:bg-light-primary-container",
    buttonText: "Enquire for Co-Sponsor",
    subject: "Co-Sponsor — ₹5 lakh",
    sections: [
      {
        title: "Stall and Print",
        benefits: [
          "One stall, 2x2 metres.",
          "One page in the souvenir book."
        ]
      },
      {
        title: "Venue and Stage",
        benefits: [
          "Branding on entrance gate & entrance passage wall.",
          "Branding on VIP lounge.",
          "Branding on exit gate & wall leading to exit gate.",
          "Branding on front-side frame of the main stage."
        ]
      },
      {
        title: "Stage and Digital",
        benefits: [
          "Branding on backdrop (LED screen) on main stage.",
          "Branding on backdrop of Alma Latifi Hall.",
          "Verbal advertisement by anchor on stage at regular intervals.",
          "After-event movie will be regularly pitched on social media after the event, so your brand will be seen by thousands regularly."
        ]
      }
    ]
  },
  {
    name: "Donor",
    badge: "Donor Package",
    badgeStyle: "bg-light-surface-container text-light-on-surface",
    cardStyle: "border border-light-outline-variant",
    buttonStyle: "border border-light-primary text-light-primary hover:bg-light-primary-container",
    buttonText: "Enquire as Donor",
    subject: "Donor — ₹50,000 Onwards",
    sections: [
      {
        title: "Print and Digital",
        benefits: [
          "One-page advertisement in Souvenir book.",
          "After-event movie will be regularly pitched on social media after the event, so your brand will be seen by thousands regularly."
        ]
      },
      {
        title: "Venue and Stage",
        benefits: [
          "Branding in VIP Lounge.",
          "Branding (logo) on main stage.",
          "Branding on the backdrop of Alma Latifi Hall.",
          "Branding on front-side frame of the main stage."
        ]
      },
      {
        title: "Announcements",
        benefits: [
          "Verbal advertisement by anchor on stage periodically."
        ]
      }
    ]
  }
];

// const email = "partnerships@kokanculturalfoundation.org";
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
      <section className="bg-light-surface-container-low py-10 md:py-14">
  <ScrollReveal
    direction="up"
    className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl"
  >
    {/* Package grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">

      {sponsorshipPackages.map((pkg, index) => (
        <article
          key={pkg.name}
          data-component-id="card-action"
          data-component-type="card"
          data-component-variant="action"
          className={`min-w-0 bg-light-surface rounded-xl ${pkg.cardStyle} p-5 md:p-6 flex flex-col shadow-sm transition-all duration-200 hover:shadow-md`}
        >
          {/* Card heading */}
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-light-outline-variant">
            <div className="min-w-0">
              <span className={`inline-flex px-3 py-1 rounded-full font-label text-label-sm uppercase ${pkg.badgeStyle}`}>
                {pkg.badge}
              </span>

              <h2 className="font-headline text-headline-lg text-light-primary mt-2">
                {pkg.name}
              </h2>
            </div>

            <span className="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-light-primary-container text-light-primary font-label text-label-md">
              0{index + 1}
            </span>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 py-5 flex-1 content-start">

            {pkg.sections.map((section, sectionIndex) => (
              <div
                key={section.title}
                className={`${sectionIndex === 2 ? "sm:col-span-2" : ""}`}
              >
                <h3 className="font-label text-label-sm uppercase tracking-wide text-light-primary mb-3">
                  {section.title}
                </h3>

                <ul className="flex flex-col gap-2">
                  {section.benefits.map((benefit, benefitIndex) => (
                    <li
                      key={benefitIndex}
                      className="flex items-start gap-2.5 font-body text-body-sm text-light-on-surface-variant leading-relaxed"
                    >
                      <span className="material-symbols-outlined text-light-primary text-base shrink-0 mt-0.5" aria-hidden="true">
                        check_circle
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          </div>

          {/* Enquiry button */}
          <footer className="pt-4 mt-auto border-t border-light-outline-variant">
            <a
              // href={`mailto:${email}?subject=${encodeURIComponent(`Enquiry for ${pkg.subject}`)}`}
              href="/contact"
              aria-label={pkg.buttonText}
              className={`inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-full font-label text-label-md transition duration-200 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${pkg.buttonStyle}`}
            >
              {pkg.buttonText}
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </footer>
        </article>
      ))}

    </div>

    {/* Closing message */}
    <div className="mt-6 bg-light-surface rounded-xl border border-light-outline-variant p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div className="flex items-center w-[75%] gap-6">
        <span className="material-symbols-outlined text-light-primary text-2xl shrink-0">
          handshake
        </span>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-3xl text-pretty">
          Apart from whatever is offered in the packages, if any specific requirement or suggestion is there, it can be discussed and taken into consideration. Every contribution helps bring the festival to life.
        </p>
      </div>

      <span className="font-label w-[25%] text-center text-label-sm uppercase tracking-wide text-light-primary shrink-0">
        HERITAGE · COMMUNITY · OPPORTUNITY
      </span>
    </div>

  </ScrollReveal>
</section>

      {/* PARTNER WITH THE VISION */}
      <section id="partner-invitation" className="bg-light-surface-container-low text-light-on-surface py-section-lg border-t border-light-outline-variant overflow-x-clip">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <ScrollReveal direction="left" className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-light-secondary animate-rule-expand" aria-hidden="true" />
                <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-secondary">
                  The Invitation
                </span>
              </div>
              <h2 data-design-text-token="display-lg" className="font-display text-display-lg-mobile sm:text-display-lg text-light-primary text-balance">
                Partner with the Vision
              </h2>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant text-pretty leading-relaxed">
                Let’s make the International Kokan Festival a grand celebration of our heritage — bringing Kokani people together from across the globe, shaping our future, and creating memories that will last for generations.
              </p>
            </div>

            <ol className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
              <li className="group relative py-4 px-3 -mx-3 rounded-lg grid grid-cols-12 gap-gutter-md items-baseline transition-colors duration-150 hover:bg-light-surface before:absolute before:left-0 before:top-3 before:bottom-3 before:w-0.5 before:bg-light-primary before:scale-y-0 before:origin-top hover:before:scale-y-100 before:transition-transform before:duration-200">
                <span className="col-span-2 sm:col-span-1 font-display text-headline-sm text-light-primary tabular-nums transition-transform duration-150 group-hover:translate-x-0.5">
                  01
                </span>
                <div className="col-span-10 sm:col-span-11 flex flex-col gap-0.5">
                  <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-primary">
                    One Vision
                  </span>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                    Celebrating our heritage · Connecting our people · Creating our future.
                  </p>
                </div>
              </li>
              <li className="group relative py-4 px-3 -mx-3 rounded-lg grid grid-cols-12 gap-gutter-md items-baseline transition-colors duration-150 hover:bg-light-surface before:absolute before:left-0 before:top-3 before:bottom-3 before:w-0.5 before:bg-light-primary before:scale-y-0 before:origin-top hover:before:scale-y-100 before:transition-transform before:duration-200">
                <span className="col-span-2 sm:col-span-1 font-display text-headline-sm text-light-primary tabular-nums transition-transform duration-150 group-hover:translate-x-0.5">
                  02
                </span>
                <div className="col-span-10 sm:col-span-11 flex flex-col gap-0.5">
                  <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-primary">
                    One Promise
                  </span>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                    Use resources responsibly, deliver agreed benefits, and report outcomes transparently.
                  </p>
                </div>
              </li>
              <li className="group relative py-4 px-3 -mx-3 rounded-lg grid grid-cols-12 gap-gutter-md items-baseline transition-colors duration-150 hover:bg-light-surface before:absolute before:left-0 before:top-3 before:bottom-3 before:w-0.5 before:bg-light-primary before:scale-y-0 before:origin-top hover:before:scale-y-100 before:transition-transform before:duration-200">
                <span className="col-span-2 sm:col-span-1 font-display text-headline-sm text-light-primary tabular-nums transition-transform duration-150 group-hover:translate-x-0.5">
                  03
                </span>
                <div className="col-span-10 sm:col-span-11 flex flex-col gap-0.5">
                  <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-primary">
                    Next Step
                  </span>
                  <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">
                    Discuss partnership objectives, support areas, deliverables, and a suitable package.
                  </p>
                </div>
              </li>
            </ol>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                // href="mailto:partnerships@kokanculturalfoundation.org?subject=General%20Partnership%20Enquiry"
                href="/contact"
                data-component-id="button-with-icon"
                data-component-type="button"
                data-component-variant="with-icon"
                className="btn-wipe group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg active:scale-[0.98] transition-transform duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">handshake</span>
                <span data-design-text-token="label-lg">Request Partnership Discussion</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={80} className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface shadow-sm">
              <img
                loading="lazy"
                src="/images/support_auditorium.jpg"
                alt="Packed auditorium of community leaders and families at Kokan Mela"
                className="w-full h-80 sm:h-[440px] object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B0E3D]/90 via-[#0B0E3D]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 inset-x-0 p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-xs text-light-on-primary">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-px bg-light-tertiary" aria-hidden="true" />
                  <span className="font-label text-label-md uppercase tracking-wider text-light-tertiary">
                    Partnership Desk
                  </span>
                </div>
                <p className="font-headline text-headline-sm text-light-on-primary">
                  25–27 December 2026 · Saboo Siddik College Ground, Byculla
                </p>
                <p className="font-body text-body-sm text-light-on-primary/80">
                  Direct enquiries: partnerships@kokanculturalfoundation.org
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
