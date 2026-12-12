
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ContactForm } from "@/components/ContactForm";

export const metadata = {
  title: "Contact Us — Kokan Cultural Foundation",
  description:
    "Reach the Kokan Cultural Foundation team for International Kokan Festival 2026 enquiries, sponsorships, stalls, cultural participation, and volunteering.",
};

const CONTACT_CHANNELS = [
  {
    icon: "location_on",
    label: "Festival Venue",
    value: "Saboo Siddik College Ground, Byculla, Mumbai",
    subtext: "25–27 December 2026 · 3-day celebration",
  },
  {
    icon: "mail",
    label: "Direct Email",
    value: "Kokanculturalfoundation@gmail.com",
    href: "mailto:Kokanculturalfoundation@gmail.com",
    subtext: "Partnerships, stalls, media, and general enquiries",
  },
  {
    icon: "call",
    label: "Festival Desk",
    phones: [
      {
        number: "+91 9867666325",
        href: "tel:+919867666325",
      },
      {
        number: "+91 9820148386",
        href: "tel:+919820148386",
      },
    ],
    subtext: "Monday – Saturday · 10:00 AM – 6:00 PM IST",
  },
];

const QUICK_DESKS = [
  {
    number: "01",
    title: "Sponsorship & Partners",
    description:
      "Discuss Event Partner, Sponsor, Co-Sponsor, or Donor deliverables.",
  },
  {
    number: "02",
    title: "Stalls & Exhibitions",
    description:
      "Reserve 2x2m exhibition booths for Konkan cuisine, crafts, or enterprise.",
  },
  {
    number: "03",
    title: "Cultural & Youth Programmes",
    description:
      "Participate in stage performances, literary sessions, or the career & job fair.",
  },
];

export default async function ContactPage({ searchParams }) {
  const resolvedParams = await searchParams;

  const defaultTopic =
    typeof resolvedParams?.topic === "string"
      ? resolvedParams.topic
      : "general";

  return (
    <div className="overflow-x-hidden">
      {/* PAGE HEADER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F124A] via-light-primary to-[#104D59] text-white py-section-sm">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
        >
          <defs>
            <pattern
              id="contact-coastal-lattice"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 56 28 L 28 56 L 0 28 Z"
                fill="none"
                stroke="#5EC2EB"
                strokeWidth="0.8"
              />
              <circle
                cx="28"
                cy="28"
                r="2"
                fill="#FFFFFF"
                fillOpacity="0.6"
              />
            </pattern>
          </defs>

          <rect
            width="100%"
            height="100%"
            fill="url(#contact-coastal-lattice)"
          />
        </svg>

        <ScrollReveal
          direction="left"
          className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-sm"
        >
          <span className="font-label text-label-md uppercase text-light-tertiary">
            Contact &amp; Enquiries
          </span>

          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-primary text-balance">
            Connect with the Foundation
          </h1>

          <p className="font-body text-body-lg text-light-on-primary/85 max-w-2xl text-pretty">
            Whether you are exploring a partnership, booking a stall,
            nominating an artist, or planning your visit to the International
            Kokan Festival 2026, our team is ready to help.
          </p>
        </ScrollReveal>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="bg-light-surface-container-low py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">

          {/* LEFT COLUMN: CONTACT CHANNELS & DESKS */}
          <ScrollReveal
            direction="left"
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* CONTACT INFORMATION */}
            <div className="bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1 pb-4 border-b border-light-outline-variant">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                  Festival Office
                </span>

                <h2 className="font-headline text-headline-md text-light-primary">
                  Reach Us Directly
                </h2>
              </div>

              <div className="flex flex-col gap-5">
                {CONTACT_CHANNELS.map((channel) => (
                  <div
                    key={channel.label}
                    className="flex items-start gap-3.5"
                  >
                    {/* ICON */}
                    <div className="w-10 h-10 rounded-lg bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-[20px]"
                        aria-hidden="true"
                      >
                        {channel.icon}
                      </span>
                    </div>

                    {/* DETAILS */}
                    <div className="min-w-0">
                      <p className="font-label text-label-sm uppercase text-light-on-surface-variant">
                        {channel.label}
                      </p>

                      {/* PHONE NUMBERS */}
                      {channel.phones ? (
                        <div className="flex flex-col gap-1 mt-1">
                          {channel.phones.map((phone) => (
                            <a
                              key={phone.number}
                              href={phone.href}
                              className="font-body text-body-md font-semibold text-light-primary hover:text-light-secondary transition-colors duration-150"
                            >
                              {phone.number}
                            </a>
                          ))}
                        </div>
                      ) : channel.href ? (
                        <a
                          href={channel.href}
                          className="font-body text-body-md font-semibold text-light-primary hover:text-light-secondary transition-colors duration-150 break-all"
                        >
                          {channel.value}
                        </a>
                      ) : (
                        <p className="font-body text-body-md font-semibold text-light-on-surface">
                          {channel.value}
                        </p>
                      )}

                      <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                        {channel.subtext}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* QUICK DESKS */}
            <div className="bg-light-surface rounded-xl border border-light-outline-variant shadow-sm p-6 flex flex-col gap-4">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                How We Can Help
              </span>

              <ol className="divide-y divide-light-outline-variant">
                {QUICK_DESKS.map((desk) => (
                  <li
                    key={desk.number}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3"
                  >
                    <span className="font-display text-headline-sm text-light-primary tabular-nums shrink-0 leading-none pt-0.5">
                      {desk.number}
                    </span>

                    <div>
                      <h3 className="font-title text-title-md font-semibold text-light-primary">
                        {desk.title}
                      </h3>

                      <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                        {desk.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="pt-2 border-t border-light-outline-variant">
                <Link
                  href="/sponsorship"
                  className="inline-flex items-center gap-1.5 font-label text-label-md font-semibold text-light-primary hover:text-light-secondary transition-colors duration-150"
                >
                  <span>View Sponsorship Packages</span>

                  <span
                    className="material-symbols-outlined text-[16px]"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT COLUMN: INTERACTIVE FORM */}
          <ScrollReveal
            direction="right"
            delay={80}
            className="lg:col-span-7"
          >
            <ContactForm defaultTopic={defaultTopic} />
          </ScrollReveal>

        </div>
      </section>
    </div>
  );
}
