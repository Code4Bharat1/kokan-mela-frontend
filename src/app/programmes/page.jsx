import { AnimatedFootfall } from "@/components/AnimatedFootfall";
import { ScrollReveal } from "@/components/ScrollReveal";

const PROGRAMMES = [
  {
    id: "programme-01",
    code: "01",
    number: "Programme 01",
    shortTitle: "Kokan Village",
    title: "Kokan Village — Kokan Ki Pehchan",
    subtitle: "Life, Architecture, Customs",
    description:
      "An immersive recreation of Konkani village life, traditional coastal architecture, everyday customs, and living regional traditions.",
    image: "/images/prog_village.jpg",
    alt: "Kokan Village traditional architecture and rural life",
  },
  {
    id: "programme-02",
    code: "02",
    number: "Programme 02",
    shortTitle: "Food Pavilion",
    title: "Kokani Food Pavilion",
    subtitle: "Regional Cuisine",
    description:
      "Celebrating authentic coastal flavours, heirloom recipes, and culinary craftsmanship from across the Konkan belt.",
    image: "/images/prog_food_pavilion.jpg",
    alt: "Traditional Konkani coastal thali spread at the festival food pavilion",
  },
  {
    id: "programme-03",
    code: "03",
    number: "Programme 03",
    shortTitle: "Business Forum",
    title: "Employment and Business Forum",
    subtitle: "Economic Opportunity",
    description:
      "Connecting young people, job seekers, and entrepreneurs directly with mentors, employers, and business institutions.",
    image: "/images/vision_future.jpg",
    alt: "Youth and mentors connecting at the festival Employment and Business Forum",
  },
  {
    id: "programme-04",
    code: "04",
    number: "Programme 04",
    shortTitle: "Excellence Awards",
    title: "Kokan Excellence Awards",
    subtitle: "Role Models for tomorrow",
    description:
      "Honouring accomplished individuals and community changemakers whose work inspires the next generation of Konkani youth.",
    image: "/images/mela_award_felicitation.jpg",
    alt: "Dignitary presenting the Kokan Excellence Award memento on stage",
  },
    {
    id: "programme-05",
    code: "05",
    number: "Programme 05",
    shortTitle: "Job Fair",
    title: "Kokan Employment & Job Fair",
    subtitle: "Career Opportunities",
    description:
      "Creating a bridge between job seekers and employers by bringing companies, recruiters, and industry professionals together to connect talent with meaningful employment opportunities.",
    image: "/images/jobfair.png",
    alt: "Employers and job seekers connecting at the Kokan Employment and Job Fair",
  },
  {
    id: "programme-06",
    code: "06",
    number: "Programme 06",
    shortTitle: "Doctor Meet",
    title: "Kokan Doctors Meet",
    subtitle: "Healthcare & Professional Networking",
    description:
      "Bringing together doctors, medical practitioners, and healthcare professionals from the Konkani community to exchange knowledge, build professional relationships, and explore opportunities to improve community healthcare.",
    image: "/images/doctormeet.png",
    alt: "Doctors and healthcare professionals gathering at the Kokan Doctors Meet",
  },
  {
    id: "programme-07",
    code: "07",
    number: "Programme 07",
    shortTitle: "Lawyer Meet",
    title: "Kokan Lawyers Meet",
    subtitle: "Legal Networking & Guidance",
    description:
      "Connecting advocates, legal experts, and law professionals from the Konkani community to share expertise, strengthen professional networks, encourage young legal talent, and promote greater awareness of legal rights.",
    image: "/images/lawyermeet.png",
    alt: "Advocates and legal professionals participating in the Kokan Lawyers Meet",
  },
  {
    id: "programme-08",
    code: "08",
    number: "Programme 08",
    shortTitle: "CA Meet",
    title: "Kokan Chartered Accountants Meet",
    subtitle: "Finance, Business & Professional Growth",
    description:
      "Uniting chartered accountants, finance professionals, and business advisors from the Konkani community to exchange industry insights, build meaningful connections, mentor aspiring professionals, and explore business and career opportunities.",
    image: "/images/cameet.png",
    alt: "Chartered accountants and finance professionals networking at the Kokan CA Meet",
  },
];

const SUPPORT_REASONS = [
  {
    icon: "diversity_3",
    badgeClass: "bg-light-primary text-light-on-primary",
    title: "Connect the community",
    description:
      "Bring families, professionals, business owners, students, and the global Kokani diaspora together through participation, shared experiences, and relationships.",
  },
  {
    icon: "work",
    badgeClass: "bg-light-secondary text-light-on-secondary",
    title: "Create opportunity",
    description:
      "Connect young people with employers, entrepreneurs, mentors, and institutions through the festival’s programmes and Job Fair.",
  },
  {
    icon: "workspace_premium",
    badgeClass: "bg-light-tertiary text-light-on-tertiary",
    title: "Build lasting value",
    description:
      "Strengthen heritage, community participation, and partnerships that continue beyond the three-day festival.",
  },
];

const REACH_PILLARS = [
  {
    icon: "groups",
    badgeClass: "bg-light-primary-container text-light-primary",
    label: "People reached",
  },
  {
    icon: "event_note",
    badgeClass: "bg-light-secondary-container text-light-secondary",
    label: "Programmes",
  },
  {
    icon: "trending_up",
    badgeClass: "bg-light-tertiary-container text-light-on-tertiary-container",
    label: "Opportunities",
  },
  {
    icon: "volunteer_activism",
    badgeClass: "bg-light-primary-container text-light-primary",
    label: "Community participation",
  },
];

export default function ProgrammesPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="relative bg-gradient-to-br from-[#0F124A] via-light-primary to-[#104D59] text-white py-section-sm border-b border-light-tertiary/30 overflow-hidden">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
        >
          <defs>
            <pattern id="programmes-coastal-lattice" width="56" height="56" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 56 28 L 28 56 L 0 28 Z"
                fill="none"
                stroke="#5EC2EB"
                strokeWidth="0.8"
              />
              <circle cx="28" cy="28" r="2" fill="#FFFFFF" fillOpacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#programmes-coastal-lattice)" />
        </svg>
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span
              data-design-text-token="label-md"
              className="animate-fade-up font-label text-label-md uppercase text-light-tertiary"
            >
              The Programme &amp; Impact
            </span>
            <h1
              data-design-text-token="display-lg"
              style={{ animationDelay: "70ms" }}
              className="animate-fade-up font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance"
            >
              One festival, many ways to experience Kokan
            </h1>
            <div
              style={{ animationDelay: "140ms" }}
              className="animate-rule-expand w-20 h-0.5 bg-light-tertiary"
              aria-hidden="true"
            />
            <p
              data-design-text-token="body-lg"
              style={{ animationDelay: "180ms" }}
              className="animate-fade-up font-body text-body-md md:text-body-lg text-light-on-primary/85 max-w-xl text-pretty"
            >
              Four major programmes designed to celebrate coastal culture, regional cuisine, youth employment, and community excellence.
            </p>
            <nav
              aria-label="Page sections"
              style={{ animationDelay: "240ms" }}
              className="animate-fade-up flex flex-wrap items-center gap-gutter-sm pt-gutter-xs"
            >
              <a
                href="#programmes"
                className="px-gutter-lg py-gutter-sm rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-md hover:bg-light-surface hover:text-light-primary transition-colors duration-state-change"
              >
                Explore Programmes
              </a>
              <a
                href="#why-support"
                className="px-gutter-lg py-gutter-sm rounded-full border border-light-on-primary/30 font-label text-label-md text-light-on-primary hover:bg-light-on-primary/10 transition-colors duration-state-change"
              >
                Why Support
              </a>
              <a
                href="#projected-reach"
                className="px-gutter-lg py-gutter-sm rounded-full border border-light-on-primary/30 font-label text-label-md text-light-on-primary hover:bg-light-on-primary/10 transition-colors duration-state-change"
              >
                Projected Reach
              </a>
            </nav>
          </div>

          <div
            style={{ animationDelay: "160ms" }}
            className="animate-fade-up lg:col-span-5"
          >
            <div className="rounded-xl border border-light-on-primary/20 bg-light-on-primary/[0.06] overflow-hidden">
              <div className="px-gutter-md py-gutter-sm border-b border-light-on-primary/15 flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-tertiary">
                  25–27 December 2026
                </span>
                <span className="font-label text-label-sm text-light-on-primary/80">
                  Byculla, Mumbai
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-light-on-primary/15">
                {PROGRAMMES.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="group bg-light-primary/90 hover:bg-light-secondary/85 transition-colors duration-state-change p-gutter-md flex flex-col gap-gutter-xs"
                  >
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase text-light-tertiary tabular-nums">
                        {item.code}
                      </span>
                      <span
                        className="material-symbols-outlined text-body-md text-light-tertiary/70 group-hover:text-light-tertiary group-hover:translate-y-0.5 transition-all duration-state-change"
                        aria-hidden="true"
                      >
                        south_east
                      </span>
                    </div>
                    <span className="font-headline text-title-lg text-light-on-primary leading-snug">
                      {item.shortTitle}
                    </span>
                    <span className="font-body text-body-sm text-light-on-primary/75">
                      {item.subtitle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUR MAJOR PROGRAMMES */}
      <section
        id="programmes"
        className="bg-light-surface-container-low py-section-sm border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {PROGRAMMES.map((programme, idx) => (
            <ScrollReveal
              key={programme.id}
              direction="up"
              delay={idx * 70}
              className="flex min-w-0"
            >
              <article
                id={programme.id}
                className="group scroll-mt-24 w-full min-w-0 bg-light-surface rounded-xl border border-light-outline-variant hover:border-light-primary/35 hover:-translate-y-1 hover:shadow-md transition-all duration-surface-enter ease-surface-enter overflow-hidden flex flex-col"
              >
                <div className="w-full aspect-[3/2] bg-light-surface-container overflow-hidden shrink-0">
                  <img
                    loading="lazy"
                    src={programme.image}
                    alt={programme.alt}
                    className="block w-full h-full object-cover object-center transition-transform duration-500 ease-surface-enter group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm flex-1 min-w-0">
                  <span
                    data-design-text-token="label-md"
                    className="font-label text-label-sm uppercase text-light-secondary"
                  >
                    {programme.number}
                  </span>
                  <h2
                    data-design-text-token="headline-sm"
                    className="font-headline text-headline-sm text-light-primary leading-snug sm:min-h-[3.5rem]"
                  >
                    {programme.title}
                  </h2>
                  <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary-container/70 text-light-on-primary-container font-label text-label-sm">
                    {programme.subtitle}
                  </span>
                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-light-on-surface-variant text-pretty mt-gutter-xs"
                  >
                    {programme.description}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* WHY SUPPORT THE FESTIVAL */}
      <section
        id="why-support"
        className="bg-light-surface py-section-sm border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <ScrollReveal direction="up" className="lg:col-span-5">
            <div className="group w-full aspect-[3/2] rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <img
                loading="lazy"
                src="/images/archive/kokan-mela-18.jpg"
                alt="Kokan Cultural Foundation grand organising committee meeting"
                className="block w-full h-full object-cover object-center transition-transform duration-500 ease-surface-enter group-hover:scale-[1.02]"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal
            direction="up"
            delay={100}
            className="lg:col-span-7 min-w-0 flex flex-col gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-sm">
              <span
                data-design-text-token="label-md"
                className="font-label text-label-md uppercase text-light-secondary"
              >
                Sponsors &amp; Donors
              </span>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance"
              >
                Why Partners, Sponsors &amp; Donors Should Support the Festival
              </h2>
              <p
                data-design-text-token="title-md"
                className="font-title text-title-md text-light-secondary"
              >
                The community gains a platform to connect, contribute, learn, and benefit.
              </p>
            </div>

            <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low/60 divide-y divide-light-outline-variant overflow-hidden">
              {SUPPORT_REASONS.map((reason) => (
                <div
                  key={reason.title}
                  className="group p-gutter-lg flex items-start gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change"
                >
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-transform duration-state-change group-hover:scale-105 ${reason.badgeClass}`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {reason.icon}
                    </span>
                  </span>
                  <div className="min-w-0 flex flex-col gap-gutter-xs">
                    <h3
                      data-design-text-token="title-md"
                      className="font-title text-title-md text-light-primary"
                    >
                      {reason.title}
                    </h3>
                    <p
                      data-design-text-token="body-md"
                      className="font-body text-body-md text-light-on-surface-variant text-pretty"
                    >
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* PROJECTED REACH */}
      <section id="projected-reach" className="bg-light-surface-container-low py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <ScrollReveal direction="up" className="lg:col-span-7 min-w-0 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span
                data-design-text-token="label-md"
                className="font-label text-label-md uppercase text-light-secondary"
              >
                Projected Reach
              </span>
              <h2
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance"
              >
                A meaningful platform with a credible reach opportunity
              </h2>
            </div>

            <div className="bg-light-primary text-light-on-primary rounded-xl p-gutter-lg flex flex-col sm:flex-row sm:items-center gap-gutter-md lg:gap-gutter-lg">
              <div className="shrink-0">
                <AnimatedFootfall />
                <p
                  data-design-text-token="label-md"
                  className="font-label text-label-md uppercase text-light-on-primary mt-gutter-sm"
                >
                  Estimated Footfall
                </p>
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:block w-px self-stretch bg-light-on-primary/20"
              />
              <p
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-light-on-primary/80 text-pretty"
              >
                Based on previous experience, subject to final programme development and outreach.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-light-outline-variant rounded-xl border border-light-outline-variant overflow-hidden">
              {REACH_PILLARS.map((pillar) => (
                <div
                  key={pillar.label}
                  className="group bg-light-surface hover:bg-light-surface-container-low/50 transition-colors duration-state-change p-gutter-md flex items-center gap-gutter-md"
                >
                  <span
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-lg shrink-0 transition-transform duration-state-change group-hover:scale-105 ${pillar.badgeClass}`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {pillar.icon}
                    </span>
                  </span>
                  <p
                    data-design-text-token="title-md"
                    className="font-title text-title-md text-light-primary"
                  >
                    {pillar.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100} className="lg:col-span-5">
            <div className="group w-full aspect-[3/2] rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface">
              <img
                loading="lazy"
                src="/images/mela_stalls_textiles.jpg"
                alt="Visitors and families exploring exhibition stalls at Kokan Mela"
                className="block w-full h-full object-cover object-center transition-transform duration-500 ease-surface-enter group-hover:scale-[1.02]"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
