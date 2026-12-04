"use client";

import { useRef, useState } from "react";

export default function SponsorshipPage() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedTier, setSelectedTier] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function openEnquiryModal(tierName: string) {
    setSelectedTier(tierName);
    setSubmitted(false);
    dialogRef.current?.showModal();
  }

  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-light-primary text-light-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-sm">
          <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-tertiary">Sponsorship Packages</span>
          <h1 data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-primary text-balance">
            Partner Packages &amp; Community Support
          </h1>
          <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-primary/85 max-w-2xl text-pretty">
            Every contribution helps bring the festival to life. Review full print, venue, stage, and digital deliverables across all four tiers.
          </p>
        </div>
      </section>

      {/* FOUR SPONSORSHIP PACKAGES */}
      <section className="bg-light-surface-container-low py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">

            {/* Event Partner */}
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-light-surface rounded-xl border-2 border-light-primary p-gutter-xl flex flex-col justify-between gap-gutter-lg shadow-sm">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
                  <div>
                    <span className="px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm uppercase">Premier Partner Package</span>
                    <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-sm">Event Partner</h2>
                  </div>
                  <p data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-secondary tabular-nums shrink-0">₹20 lakh</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Print</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding on invitation card.</li>
                      <li>Branding in International Kokan Festival advertisements in newspaper.</li>
                      <li>Branding on social media.</li>
                      <li>Three coloured pages for advertisement in the souvenir book.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Venue and Stage</h3>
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

                <div className="pt-gutter-sm border-t border-light-outline-variant">
                  <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Live and Digital</h3>
                  <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                    <li>Branding on backdrop of stage (LED screen).</li>
                    <li>Promotional video clip of approximately 1.5 minutes, provided by the sponsor, on LED screen at regular intervals.</li>
                    <li>Verbal advertisement by the anchor on stage at regular intervals; script provided by the sponsor.</li>
                    <li>Branding on volunteer T-shirts, if provided by the Event Partner.</li>
                    <li>After-event movie will be regularly pitched on social media, so your brand will be seen by thousands.</li>
                  </ul>
                </div>
              </div>

              <footer>
                <button type="button" onClick={() => openEnquiryModal("Event Partner — ₹20 lakh")} className="w-full px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change">
                  <span data-design-text-token="label-lg">Enquire for Event Partner</span>
                </button>
              </footer>
            </article>

            {/* Sponsor */}
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
                  <div>
                    <span className="px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm uppercase">Sponsor Package</span>
                    <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-sm">Sponsor</h2>
                  </div>
                  <p data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-secondary tabular-nums shrink-0">₹10 lakh</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Print</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding on invitation letter.</li>
                      <li>Two coloured pages for advertisement in the souvenir book.</li>
                      <li>Branding on social media.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Venue and Stage</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding on entrance gate &amp; entrance passage wall.</li>
                      <li>Branding on front-side frame of the main stage.</li>
                      <li>Branding on VIP lounge.</li>
                      <li>Branding on wall leading to exit gate &amp; exit gate.</li>
                      <li>Branding on backdrop of stage in Alma Latifi Hall.</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-gutter-sm border-t border-light-outline-variant">
                  <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Stalls, Stage and Digital</h3>
                  <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                    <li>Two stalls of 2x2 metres.</li>
                    <li>Branding on backdrop of main stage (LED screen).</li>
                    <li>Promotional video clip of about 1 minute, provided by the sponsor, on LED screen at regular intervals.</li>
                    <li>Verbal advertisement by the anchor on stage at regular intervals; script to be provided by the sponsor.</li>
                    <li>After-event movie regularly pitched on social media after the event, so your brand will be seen by thousands.</li>
                  </ul>
                </div>
              </div>

              <footer>
                <button type="button" onClick={() => openEnquiryModal("Sponsor — ₹10 lakh")} className="w-full px-gutter-lg py-gutter-md rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change">
                  <span data-design-text-token="label-lg">Enquire for Sponsor</span>
                </button>
              </footer>
            </article>

            {/* Co-Sponsor */}
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
                  <div>
                    <span className="px-gutter-md py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm uppercase">Co-Sponsor Package</span>
                    <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-sm">Co-Sponsor</h2>
                  </div>
                  <p data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-secondary tabular-nums shrink-0">₹5 lakh</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Stall and Print</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>One stall, 2x2 metres.</li>
                      <li>One page in the souvenir book.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Venue and Stage</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding on entrance gate &amp; entrance passage wall.</li>
                      <li>Branding on VIP lounge.</li>
                      <li>Branding on exit gate &amp; wall leading to exit gate.</li>
                      <li>Branding on front-side frame of the main stage.</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-gutter-sm border-t border-light-outline-variant">
                  <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Stage and Digital</h3>
                  <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                    <li>Branding on backdrop (LED screen) on main stage.</li>
                    <li>Branding on backdrop of Alma Latifi Hall.</li>
                    <li>Verbal advertisement by anchor on stage at regular intervals.</li>
                    <li>After-event movie will be regularly pitched on social media after the event, so your brand will be seen by thousands regularly.</li>
                  </ul>
                </div>
              </div>

              <footer>
                <button type="button" onClick={() => openEnquiryModal("Co-Sponsor — ₹5 lakh")} className="w-full px-gutter-lg py-gutter-md rounded-full border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">
                  <span data-design-text-token="label-lg">Enquire for Co-Sponsor</span>
                </button>
              </footer>
            </article>

            {/* Donor */}
            <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
                  <div>
                    <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm uppercase">Donor Package</span>
                    <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-primary mt-gutter-sm">Donor</h2>
                  </div>
                  <p data-design-text-token="headline-md" className="font-headline text-headline-md text-light-secondary tabular-nums text-right shrink-0">₹50,000 Onwards</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div>
                    <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Print and Digital</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>One-page advertisement in Souvenir book.</li>
                      <li>After-event movie will be regularly pitched on social media after the event, so your brand will be seen by thousands regularly.</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Venue and Stage</h3>
                    <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                      <li>Branding in VIP Lounge.</li>
                      <li>Branding (logo) on main stage.</li>
                      <li>Branding on the backdrop of Alma Latifi Hall.</li>
                      <li>Branding on front-side frame of the main stage.</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-gutter-sm border-t border-light-outline-variant">
                  <h3 className="font-label text-label-md uppercase text-light-primary mb-gutter-xs">Announcements</h3>
                  <ul className="font-body text-body-sm text-light-on-surface-variant flex flex-col gap-gutter-xs list-disc pl-4">
                    <li>Verbal advertisement by anchor on stage periodically.</li>
                  </ul>
                </div>
              </div>

              <footer>
                <button type="button" onClick={() => openEnquiryModal("Donor — ₹50,000 onwards")} className="w-full px-gutter-lg py-gutter-md rounded-full border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">
                  <span data-design-text-token="label-lg">Enquire as Donor</span>
                </button>
              </footer>
            </article>
          </div>

          <div className="bg-light-surface rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant max-w-3xl text-pretty">
              Apart from whatever is offered in the packages, if any specific requirement or suggestion is there, it can be discussed and taken into consideration. Every contribution helps bring the festival to life.
            </p>
            <span data-design-text-token="label-md" className="font-label text-label-md uppercase text-light-primary shrink-0">HERITAGE · COMMUNITY · OPPORTUNITY</span>
          </div>
        </div>
      </section>

      {/* PARTNER WITH THE VISION */}
      <section id="partner-invitation" className="bg-light-secondary text-light-on-secondary py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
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
            <button type="button" onClick={() => openEnquiryModal("General Partnership Enquiry")} data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg hover:bg-light-surface hover:text-light-primary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">handshake</span>
              <span data-design-text-token="label-lg">Request Partnership Discussion</span>
            </button>
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        id="enquiry-modal"
        aria-labelledby="enquiry-title"
        className="rounded-xl bg-light-surface text-light-on-surface border border-light-outline-variant p-gutter-lg max-w-lg w-full shadow-2xl"
      >
        <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
          <div>
            <h2 id="enquiry-title" className="font-headline text-headline-sm text-light-primary">
              Partnership Enquiry
            </h2>
            <p className="font-body text-body-sm text-light-secondary mt-gutter-xs">
              Selected Package: {selectedTier}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container text-light-on-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        {submitted ? (
          <div className="py-gutter-xl flex flex-col gap-gutter-md text-center">
            <p className="font-headline text-headline-sm text-light-primary">
              Thank you for your interest!
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Our partnership desk has noted your enquiry for <strong>{selectedTier}</strong>.
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="self-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary"
            >
              Close
            </button>
          </div>
        ) : (
          <form
            className="py-gutter-lg flex flex-col gap-gutter-md"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="org-name" className="font-label text-label-md text-light-on-surface">
                Organisation / Full Name
              </label>
              <input
                id="org-name"
                type="text"
                required
                placeholder="e.g. Kokan Enterprises Ltd."
                className="rounded-lg border-light-outline bg-light-surface text-light-on-surface font-body text-body-md"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="org-contact" className="font-label text-label-md text-light-on-surface">
                Email or Phone
              </label>
              <input
                id="org-contact"
                type="text"
                required
                placeholder="name@organisation.org"
                className="rounded-lg border-light-outline bg-light-surface text-light-on-surface font-body text-body-md"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="org-notes" className="font-label text-label-md text-light-on-surface">
                Specific Requirements or Notes
              </label>
              <textarea
                id="org-notes"
                rows={3}
                placeholder="Share preferred support areas or deliverable questions..."
                className="rounded-lg border-light-outline bg-light-surface text-light-on-surface font-body text-body-md"
              />
            </div>
            <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="px-gutter-lg py-gutter-sm rounded-full border border-light-outline text-light-on-surface font-label text-label-lg hover:bg-light-surface-container"
              >
                <span>Cancel</span>
              </button>
              <button
                type="submit"
                className="px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-secondary"
              >
                <span>Submit Enquiry</span>
              </button>
            </footer>
          </form>
        )}
      </dialog>
    </>
  );
}
