import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata = {
  title: "About & Vision — Kokan Cultural Foundation",
  description:
    "The institution, purpose, and long-term vision behind the International Kokan Festival 2026 in Mumbai.",
};

const VISION_PILLARS = [
  {
    number: "01",
    eyebrow: "The Purpose",
    title: "Celebrating Our Heritage",
    description:
      "Kokan’s heritage lives in its language, literature, cuisine, architecture, coastal traditions, music, and stories passed from one generation to the next. The International Kokan Festival brings these expressions into one shared public platform — so they can be experienced, respected, and carried forward.",
    focusAreas: ["Language & Literature", "Culinary Traditions", "Coastal History & Arts"],
    image: "/images/vision_heritage.png",
    imageAlt: "Traditional bullock cart amidst lush Konkan fields",
    caption: "Agrarian and coastal lifeways across the Konkan belt.",
  },
  {
    number: "02",
    eyebrow: "The Platform",
    title: "Connecting Our People",
    description:
      "The festival brings families, youth, professionals, entrepreneurs, artists, and institutions into one shared conversation — creating space to meet, exchange ideas, celebrate together, and build relationships that endure well beyond the three-day gathering.",
    focusAreas: ["Families & Youth", "Professionals & Entrepreneurs", "Associations & Institutions"],
    image: "/images/vision_people.jpg",
    imageAlt: "Multi-generational Konkani community members in conversation",
    caption: "Multi-generational dialogue at community gatherings.",
  },
  {
    number: "03",
    eyebrow: "The Opportunity",
    title: "Creating Our Future",
    description:
      "By bringing people together under one roof, the International Kokan Festival creates practical pathways for the next generation — connecting young people with mentors, employers, entrepreneurs, and educational institutions.",
    focusAreas: ["Youth & Mentorship", "Job Fair & Enterprise", "Institutions & Diaspora"],
    image: "/images/vision_future.jpg",
    imageAlt: "Youth and mentors connecting at the community job fair",
    caption: "Career guidance and mentorship sessions for Konkani youth.",
  },
];

const LONG_TERM_OBJECTIVES = [
  {
    number: "01",
    title: "Recurring Cultural Platform",
    description: "Build a recurring, trusted platform for Konkan culture and community life.",
  },
  {
    number: "02",
    title: "Living Regional Archive",
    description: "Create a living archive of Konkan history, literature, language, and heritage.",
  },
  {
    number: "03",
    title: "Youth & Mentorship",
    description: "Connect young people with mentors, employers, and experienced professionals.",
  },
  {
    number: "04",
    title: "Diaspora Enterprise",
    description: "Grow business links across Konkan enterprises and the global diaspora.",
  },
  {
    number: "05",
    title: "Institutional Collaboration",
    description: "Keep Konkan associations and institutions working together in shared purpose.",
  },
];

export default function AboutPage() {
  return (
    <>
      <style>{`
        @keyframes aboutHeroZoom {
          from {
            opacity: 0.4;
            transform: scale(1.07);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .about-hero-zoom {
          animation: aboutHeroZoom 1000ms cubic-bezier(0.2, 0, 0, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-hero-zoom {
            animation: none;
          }
        }
      `}</style>

      {/* PAGE HEADER */}
      <section className="relative bg-[#0B0E3D] text-light-on-primary overflow-hidden">
        <div className="absolute inset-0 about-hero-zoom">
          <img
            fetchPriority="high"
            src="/images/mela_hall_overhead.jpg"
            alt="Community gathering at the International Kokan Festival exhibition hall"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0E3D]/95 via-[#181D63]/85 to-[#104D59]/75"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl pt-14 pb-20 lg:pt-20 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-light-tertiary animate-rule-expand" aria-hidden="true" />
              <span
                style={{ animationDelay: "40ms" }}
                className="font-label text-label-md uppercase tracking-widest text-light-tertiary animate-fade-slide-up"
              >
                About &amp; Vision
              </span>
            </div>
            <h1
              style={{ animationDelay: "90ms" }}
              className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-primary text-balance animate-fade-slide-up"
            >
              Kokan Cultural Foundation
            </h1>
            <p
              style={{ animationDelay: "150ms" }}
              className="font-body text-body-lg text-light-on-primary/90 max-w-2xl text-pretty leading-relaxed mt-gutter-xs animate-fade-slide-up"
            >
              Celebrating our heritage, connecting our people, and creating lasting pathways for future generations.
            </p>
          </div>

          <ScrollReveal direction="right" delay={120} className="lg:col-span-5 lg:pl-gutter-xl">
            <dl className="bg-[#0B0E3D]/55 backdrop-blur-sm border border-white/15 rounded-lg px-5 py-2 divide-y divide-white/15 font-body text-body-sm transition-[border-color,background-color] duration-200 hover:border-white/30 hover:bg-[#0B0E3D]/70">
              <div className="py-3 flex items-baseline justify-between gap-gutter-md transition-transform duration-150 hover:translate-x-0.5">
                <dt className="font-label text-label-md uppercase text-light-tertiary shrink-0">
                  Flagship Event
                </dt>
                <dd className="text-light-on-primary text-right">
                  International Kokan Festival 2026
                </dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-gutter-md transition-transform duration-150 hover:translate-x-0.5">
                <dt className="font-label text-label-md uppercase text-light-tertiary shrink-0">
                  Dates
                </dt>
                <dd className="text-light-on-primary text-right tabular-nums">
                  25–27 December 2026
                </dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-gutter-md transition-transform duration-150 hover:translate-x-0.5">
                <dt className="font-label text-label-md uppercase text-light-tertiary shrink-0">
                  Venue
                </dt>
                <dd className="text-light-on-primary text-right">
                  Saboo Siddik College Ground, Byculla, Mumbai
                </dd>
              </div>
            </dl>
          </ScrollReveal>
        </div>

        {/* Coastal Wave Transition */}
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" className="relative block w-full h-10 sm:h-12">
          <path d="M0,32 C280,62 560,4 860,30 C1120,52 1300,14 1440,32 L1440,56 L0,56 Z" className="fill-light-surface" />
        </svg>
      </section>

      {/* THE INSTITUTION */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant overflow-x-clip">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <ScrollReveal direction="left" className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-light-secondary animate-rule-expand" aria-hidden="true" />
              <span className="font-label text-label-md uppercase text-light-secondary">
                The Institution
              </span>
            </div>

            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-primary text-balance">
              Rooted in Konkan Heritage, Built for Community Future
            </h2>

            <p className="font-body text-body-lg text-light-on-surface text-pretty leading-relaxed">
              Established as a dedicated cultural and community organisation, the Kokan Cultural Foundation preserves and champions the living traditions of the Konkan coast while building bridges between generations, institutions, and the global Kokani diaspora.
            </p>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed">
              Building on the landmark success of Kokan Mela 2020, the Foundation brings together families, scholars, artisans, entrepreneurs, and youth in Mumbai for the International Kokan Festival 2026 — hosted on 25–27 December 2026 at Saboo Siddik College Ground, Byculla, Mumbai.
            </p>

            <div className="pt-gutter-sm flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-light-outline-variant mt-gutter-xs">
              <Link
                href="/leadership"
                className="group inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-150"
              >
                <span>Meet the leadership</span>
                <span
                  className="material-symbols-outlined text-[18px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1.5"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
              <Link
                href="/programmes"
                className="group inline-flex items-center gap-1.5 font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-150"
              >
                <span>Explore 2026 programmes</span>
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={80} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-start">
            <figure className="sm:col-span-7 flex flex-col gap-gutter-sm group">
              <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low">
                <img
                  loading="lazy"
                  src="/images/about_coastal_fort.jpg"
                  alt="Historic Konkan coastal sea fort and shoreline"
                  className="w-full h-80 sm:h-96 object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="font-body text-body-sm text-light-on-surface-variant transition-colors duration-200 group-hover:text-light-on-surface">
                Historic sea forts and coastal settlements along the Konkan shoreline.
              </figcaption>
            </figure>

            <figure className="sm:col-span-5 flex flex-col gap-gutter-sm group">
              <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low">
                <img
                  loading="lazy"
                  src="/images/kcf_press_team.jpg"
                  alt="Kokan Cultural Foundation leadership planning meeting"
                  className="w-full h-60 sm:h-72 object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="font-body text-body-sm text-light-on-surface-variant transition-colors duration-200 group-hover:text-light-on-surface">
                Foundation leadership addressing community and press representatives in Mumbai.
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>
      </section>

      {/* THREE-PILLAR MANDATE STRIP */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl py-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant">
          <ScrollReveal direction="up" delay={0} className="group pb-6 md:pb-0 md:pr-8 flex flex-col gap-2">
            <span className="h-0.5 w-6 bg-light-secondary transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:w-14" aria-hidden="true" />
            <span className="font-label text-label-md uppercase text-light-secondary">
              Heritage
            </span>
            <p className="font-body text-body-md text-light-on-surface">
              Preserving Konkani language, literature, culinary craft, and coastal history in public life.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={70} className="group py-6 md:py-0 md:px-8 flex flex-col gap-2">
            <span className="h-0.5 w-6 bg-light-secondary transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:w-14" aria-hidden="true" />
            <span className="font-label text-label-md uppercase text-light-secondary">
              Community
            </span>
            <p className="font-body text-body-md text-light-on-surface">
              Uniting families, regional associations, artists, and the global diaspora on one shared ground.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={140} className="group pt-6 md:pt-0 md:pl-8 flex flex-col gap-2">
            <span className="h-0.5 w-6 bg-light-secondary transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:w-14" aria-hidden="true" />
            <span className="font-label text-label-md uppercase text-light-secondary">
              Opportunity
            </span>
            <p className="font-body text-body-md text-light-on-surface">
              Opening practical avenues in mentorship, employment, and enterprise for Konkani youth.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* OUR VISION (3 PILLARS) */}
      <section className="bg-light-surface py-section-lg border-b border-light-outline-variant overflow-x-clip">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <ScrollReveal direction="up" className="max-w-2xl flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-light-secondary animate-rule-expand" aria-hidden="true" />
              <span className="font-label text-label-md uppercase text-light-secondary">
                Our Vision
              </span>
            </div>
            <h2 className="font-display text-display-lg-mobile sm:text-display-lg text-light-primary text-balance">
              Three Pillars of Purpose, Platform, and Opportunity
            </h2>
          </ScrollReveal>

          <div className="flex flex-col divide-y divide-light-outline-variant border-t border-light-outline-variant">
            {VISION_PILLARS.map((pillar, index) => {
              const imageFirst = index % 2 === 0;
              return (
                <article
                  key={pillar.number}
                  className="group py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
                >
                  <ScrollReveal
                    direction={imageFirst ? "left" : "right"}
                    className={`lg:col-span-5 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <figure className="flex flex-col gap-gutter-sm">
                      <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-low">
                        <img
                          loading="lazy"
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          className="w-full h-64 sm:h-72 object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
                        />
                      </div>
                      <figcaption className="font-body text-body-sm text-light-on-surface-variant transition-colors duration-200 group-hover:text-light-on-surface">
                        {pillar.caption}
                      </figcaption>
                    </figure>
                  </ScrollReveal>

                  <ScrollReveal
                    direction={imageFirst ? "right" : "left"}
                    delay={60}
                    className={`lg:col-span-7 flex flex-col gap-gutter-md ${
                      imageFirst ? "lg:order-2 lg:pl-gutter-lg" : "lg:order-1 lg:pr-gutter-lg"
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-headline-md text-light-primary tabular-nums transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-light-secondary">
                        {pillar.number}
                      </span>
                      <span className="font-label text-label-md uppercase text-light-secondary">
                        {pillar.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-primary text-balance">
                      {pillar.title}
                    </h3>

                    <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose leading-relaxed">
                      {pillar.description}
                    </p>

                    <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-gutter-xs border-t border-light-outline-variant/70 transition-colors duration-200 group-hover:border-light-primary/30 font-label text-label-md text-light-primary">
                      {pillar.focusAreas.map((area, areaIdx) => (
                        <li key={area} className="inline-flex items-center gap-4">
                          <span>{area}</span>
                          {areaIdx < pillar.focusAreas.length - 1 && (
                            <span className="text-light-outline" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </ScrollReveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LONG-TERM VISION (5 OBJECTIVES) */}
      <section className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant overflow-x-clip">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <ScrollReveal direction="left" className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <span className="w-6 h-px bg-light-secondary animate-rule-expand" aria-hidden="true" />
              <span className="font-label text-label-md uppercase text-light-secondary">
                The Long View
              </span>
            </div>

            <h2 className="font-display text-display-lg-mobile sm:text-display-lg text-light-primary text-balance">
              A festival that lives beyond three days
            </h2>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed">
              The December gathering in Mumbai is designed as an anchor for year-round cultural documentation, youth guidance, and community enterprise.
            </p>

            <figure className="flex flex-col gap-gutter-sm mt-gutter-xs group">
              <div className="overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface">
                <img
                  loading="lazy"
                  src="/images/longview_dancers.jpg"
                  alt="Traditional Konkani folk dancers in festive attire"
                  className="w-full h-72 object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="font-body text-body-sm text-light-on-surface-variant transition-colors duration-200 group-hover:text-light-on-surface">
                Traditional folk performance showcased during Kokan Mela.
              </figcaption>
            </figure>
          </ScrollReveal>

          <div className="lg:col-span-7 lg:pl-gutter-lg">
            <ol className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
              {LONG_TERM_OBJECTIVES.map((item, idx) => (
                <li key={item.number}>
                  <ScrollReveal
                    direction="up"
                    delay={idx * 55}
                    className="group relative py-6 sm:py-7 px-4 -mx-4 rounded-lg grid grid-cols-12 gap-gutter-md items-baseline transition-colors duration-150 hover:bg-light-surface/80 before:absolute before:left-0 before:top-4 before:bottom-4 before:w-0.5 before:bg-light-primary before:scale-y-0 before:origin-top hover:before:scale-y-100 before:transition-transform before:duration-200 before:ease-[cubic-bezier(0.2,0,0,1)]"
                  >
                    <span className="col-span-2 sm:col-span-1 font-display text-headline-md text-light-primary tabular-nums transition-[transform,color] duration-150 group-hover:translate-x-1 group-hover:text-light-secondary">
                      {item.number}
                    </span>
                    <div className="col-span-10 sm:col-span-11 flex flex-col gap-1">
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CLOSING INVITATION */}
      <section className="bg-light-surface py-section-sm">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-1 max-w-2xl">
            <span className="font-label text-label-md uppercase text-light-secondary">
              Join the 2026 Edition
            </span>
            <h2 className="font-headline text-headline-md text-light-primary text-balance">
              Partner with the Foundation or explore the festival programme
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link
              href="/programmes"
              className="btn-wipe group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg active:scale-[0.98] transition-transform duration-150"
            >
              <span>View programmes</span>
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
            <Link
              href="/sponsorship"
              style={{ "--wipe-color": "#2F3192" }}
              className="btn-wipe inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-light-outline-variant bg-light-surface text-light-primary font-label text-label-lg transition-[border-color,color,transform] duration-200 hover:border-light-primary hover:text-light-on-primary active:scale-[0.98]"
            >
              <span>Become a partner</span>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
