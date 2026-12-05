"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const PRESIDING_LEADERS = [
  {
    id: "aziz-sawant",
    name: "Dr. Aziz Sawant",
    role: "Chairman",
    bio: "Doctor; Social Worker with Darul Masakin Association and WSEL Night School.",
    image: "/images/leader_1_aziz_sawant.png",
    wing: "Foundation Executive Board",
  },
  {
    id: "kamal-mandlekar",
    name: "Kamal Mandlekar",
    role: "President",
    bio: "Founder and Vice Chairman, Kokan Mela Team; Director, KSUMS HBJ ITI Dabhol. Social Worker.",
    image: "/images/leader_2_kamal_mandlekar.png",
    wing: "Foundation Executive Board",
  },
];

const FOUNDATION_MEMBERS = [
  {
    id: "imran-alvi",
    name: "Imran Alvi",
    role: "Vice President",
    bio: "MD, Alvi Forex Pvt. Ltd. and Alvi Tour & Travels; President, Alvi Foundation. Social Worker.",
    image: "/images/leader_3_imran_alvi.png",
    wing: "Foundation Executive Board",
  },
  {
    id: "rehan-khatib",
    name: "Rehan Khatib",
    role: "Vice President",
    bio: "Entrepreneur; Social Worker.",
    image: "/images/leader_4_rehan_khatib.png",
    wing: "Foundation Executive Board",
  },
  {
    id: "imran-mulla",
    name: "Imran M. Mulla",
    role: "General Secretary",
    bio: "Entrepreneur; Politician; Social Worker.",
    image: "/images/leader_5_imran_mulla.png",
    wing: "Foundation Executive Board",
  },
  {
    id: "shafi-khan",
    name: "Mohd. Shafi Khan",
    role: "Joint General Secretary",
    bio: "Retired Superintendent of Customs & Central Excise; former Intelligence Officer, Narcotics Control Bureau. Social Worker.",
    image: "/images/leader_6_shafi_khan.png",
    wing: "Foundation Executive Board",
  },
  {
    id: "asif-khalifey",
    name: "Asif Khalifey",
    role: "Treasurer",
    bio: "GST, Central Excise & Customs practitioner and auditor; Social Worker.",
    image: "/images/leader_7_asif_khalifey.png",
    wing: "Foundation Executive Board",
  },
  {
    id: "rizwan-lala",
    name: "Rizwan Lala",
    role: "Joint Treasurer",
    bio: "Former banker, Kokan Mercantile Bank; affiliated with trusts, NGOs and societies. Social Worker.",
    image: "/images/leader_8_rizwan_lala.png",
    wing: "Foundation Executive Board",
  },
  {
    id: "zafar-shamsi",
    name: "Zafar Shamsi",
    role: "Joint General Secretary",
    bio: "Senior Executive – Aviation, Tourism & Business Development; CEO, ZAS Enterprises. Social Worker.",
    image: "/images/leader_9_zafar_shamsi.png",
    wing: "Foundation Executive Board",
  },
];

const LADIES_MEMBERS = [
  {
    id: "ajas-patankar",
    name: "Ajas Fatima Patankar",
    bio: "Social Activist",
    image: "/images/ladies_1_ajas_patankar.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "rubina-dharwar",
    name: "Rubina Dharwar",
    bio: "Founder & Director, Advance Career Technologies Pvt. Ltd. (ACT), Social Activist",
    image: "/images/ladies_2_rubina_dharwar.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "abeda-paloba",
    name: "Abeda Paloba",
    bio: "President – Ladies Wing, Islam Gymkhana",
    image: "/images/ladies_3_abeda_paloba.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "tasneem-kazi",
    name: "Tasneem Kazi",
    bio: "Director – Kokken Mercantile Bank",
    image: "/images/ladies_4_tasneem_kazi.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "samiya-mulla",
    name: "Samiya Mulla",
    bio: "Assistant Vice President – DCB Bank",
    image: "/images/ladies_5_samiya_mulla.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "shabnam-khan",
    name: "Captain Shabnam Sarguru Khan",
    bio: "Commercial Pilot – SpiceJet",
    image: "/images/ladies_6_shabnam_khan.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "faiza-lala",
    name: "Faiza Rizwan Lala",
    bio: "Business Development Associate, K12 Techno Services – ORCHIDS The International School",
    image: "/images/ladies_7_faiza_lala.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "tazeen-kapdi",
    name: "Tazeen Kapdi",
    bio: "IT Professional",
    image: "/images/ladies_8_tazeen_kapdi.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "rutu-koli",
    name: "Rutu Koli",
    bio: "Advocate",
    image: "/images/ladies_9_rutu_koli.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "sangeeta-kore",
    name: "Mrs. Sangeeta Kore",
    bio: "Social Activist",
    image: "/images/ladies_10_sangeeta_kore.jpg",
    wing: "Ladies Leadership Team",
  },
  {
    id: "seema-mulla",
    name: "Seema Imran Mulla",
    bio: "Politician",
    image: "/images/ladies_11_seema_mulla.jpg",
    wing: "Ladies Leadership Team",
  },
];

const ALL_LEADERS = [...PRESIDING_LEADERS, ...FOUNDATION_MEMBERS, ...LADIES_MEMBERS];

const FILTER_OPTIONS = [
  { id: "all", label: "All Leadership", count: 20 },
  { id: "executive", label: "Foundation Team", count: 9 },
  { id: "ladies", label: "Ladies Leadership", count: 11 },
];

const HERO_PILLARS = [
  {
    icon: "shield_person",
    title: "09 Executive Board",
    subtitle: "Office bearers guiding governance & festival vision",
  },
  {
    icon: "diversity_3",
    title: "11 Ladies Leadership",
    subtitle: "Women leaders across banking, aviation, law & civic life",
  },
  {
    icon: "groups",
    title: "20 Stewards",
    subtitle: "Serving Kokan heritage, community & opportunity",
  },
  {
    icon: "calendar_month",
    title: "25–27 Dec 2026",
    subtitle: "Saboo Siddik College Ground, Byculla, Mumbai",
  },
];

export default function LeadershipPage() {
  const [activeWing, setActiveWing] = useState("all");
  const [selectedLeader, setSelectedLeader] = useState(null);
  const dialogRef = useRef(null);

  const showExecutive = activeWing === "all" || activeWing === "executive";
  const showLadies = activeWing === "all" || activeWing === "ladies";

  function openProfile(leader) {
    setSelectedLeader(leader);
    dialogRef.current?.showModal();
  }

  function closeProfile() {
    dialogRef.current?.close();
    setSelectedLeader(null);
  }

  function stepProfile(direction) {
    if (!selectedLeader) return;
    const idx = ALL_LEADERS.findIndex((l) => l.id === selectedLeader.id);
    if (idx === -1) return;
    const nextIdx = (idx + direction + ALL_LEADERS.length) % ALL_LEADERS.length;
    setSelectedLeader(ALL_LEADERS[nextIdx]);
  }

  return (
    <div className="bg-[#FAF8FC] font-pro-body">
      {/* SLANTED DEEP NAVY HERO WITH ARCHITECTURAL GRID & SHOWCASE */}
      <section className="relative bg-gradient-to-br from-[#0F124A] via-light-primary to-[#104D59] text-white pt-16 pb-28 lg:pt-20 lg:pb-36 overflow-hidden">
        {/* Subtle Konkan Coastal Diamond Lattice Pattern */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
        >
          <defs>
            <pattern id="hero-coastal-lattice" width="56" height="56" patternUnits="userSpaceOnUse">
              <path
                d="M 28 0 L 56 28 L 28 56 L 0 28 Z"
                fill="none"
                stroke="#5EC2EB"
                strokeWidth="0.8"
              />
              <circle cx="28" cy="28" r="2" fill="#FFFFFF" fillOpacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-coastal-lattice)" />
        </svg>

        {/* Diagonal Slanted Bottom Edge */}
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-12 sm:h-16"
        >
          <polygon points="0,80 1440,0 1440,80" className="fill-[#FAF8FC]" />
        </svg>

        <div className="relative max-w-6xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6 animate-fade-slide-up">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-light-tertiary rounded-full" aria-hidden="true" />
              <span className="font-pro-display text-xs font-bold uppercase tracking-[0.22em] text-light-tertiary">
                Kokan Cultural Foundation
              </span>
            </div>

            <h1 className="font-pro-display font-extrabold text-4xl sm:text-5xl lg:text-[52px] leading-[1.26] tracking-[0.01em] text-white text-balance">
              Leadership &amp;{" "}
              <span className="text-light-tertiary">Stewardship</span>
              <span className="block mt-2 text-2xl sm:text-3xl lg:text-[32px] font-semibold tracking-[0.015em] text-white/90 leading-[1.35]">
                International Kokan Festival 2026
              </span>
            </h1>

            <p className="font-pro-body text-base sm:text-lg text-white/85 max-w-xl text-pretty leading-[1.8] tracking-[0.015em]">
              Meet the 9-member Kokan Cultural Foundation Executive Board and the 11-member Ladies
              Leadership Team uniting heritage, community, and opportunity for generations to come.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#leadership-directory"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-light-tertiary text-light-on-tertiary font-pro-display text-sm sm:text-base font-bold tracking-wide shadow-lg hover:bg-white hover:text-light-primary hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Meet the Leadership</span>
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="#ladies-team"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-white/30 text-white font-pro-display text-sm sm:text-base font-bold tracking-wide hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Ladies Wing</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Architectural Photo & Glass Stat Pair */}
          <div className="lg:col-span-5 flex flex-col gap-4 animate-fade-slide-up">
            <div className="group rounded-2xl overflow-hidden border border-white/20 shadow-[0_24px_54px_-14px_rgba(0,0,0,0.5)] bg-[#141757]">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  fetchPriority="high"
                  src="/images/kcf_press_team.jpg"
                  alt="Kokan Cultural Foundation leadership planning meeting"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-5 py-3.5 bg-[#0F124A]/90 border-t border-white/15 flex items-center justify-between gap-4">
                <span className="font-pro-body text-xs tracking-wide text-white/85">
                  Executive Planning Desk · Mumbai
                </span>
                <span className="font-pro-display text-xs font-bold uppercase tracking-[0.14em] text-light-tertiary shrink-0">
                  Dec 2026
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/15 px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="font-pro-display text-2xl font-bold text-light-tertiary leading-none tabular-nums">
                    09
                  </p>
                  <p className="font-pro-body text-xs text-white/80 tracking-wide mt-1.5">
                    Executive Board
                  </p>
                </div>
                <span className="material-symbols-outlined text-2xl text-white/45" aria-hidden="true">
                  shield_person
                </span>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/15 px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="font-pro-display text-2xl font-bold text-light-tertiary leading-none tabular-nums">
                    11
                  </p>
                  <p className="font-pro-body text-xs text-white/80 tracking-wide mt-1.5">
                    Ladies Wing
                  </p>
                </div>
                <span className="material-symbols-outlined text-2xl text-white/45" aria-hidden="true">
                  diversity_3
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING WHITE 4-PILLAR CREDENTIAL BAR */}
      <div className="relative z-20 max-w-6xl mx-auto px-gutter-xl -mt-14">
        <div className="bg-white rounded-2xl border border-light-outline-variant/80 shadow-[0_20px_50px_-16px_rgba(47,49,146,0.18)] px-6 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-light-outline-variant">
          {HERO_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col items-center text-center px-4 gap-2"
            >
              <span
                className="material-symbols-outlined text-3xl text-light-primary"
                aria-hidden="true"
              >
                {pillar.icon}
              </span>
              <h2 className="font-pro-display text-sm font-bold text-light-primary">
                {pillar.title}
              </h2>
              <p className="font-pro-body text-xs text-light-on-surface-variant leading-relaxed max-w-[22ch]">
                {pillar.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* DIRECTORY HEADER & TEAM SWITCHER */}
      <section id="leadership-directory" className="pt-20 pb-8">
        <div className="max-w-6xl mx-auto px-gutter-xl flex flex-col items-center text-center gap-8">
          <div className="max-w-2xl flex flex-col items-center gap-3">
            <h2 className="font-pro-display font-bold text-3xl sm:text-4xl leading-[1.25] tracking-normal text-light-primary text-balance">
              Dedicated Leadership Guiding{" "}
              <span className="text-light-secondary">Heritage &amp; Community</span>
            </h2>
            <p className="font-pro-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
              Select a wing below or click any leader to view their full profile.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter leadership teams"
            className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeWing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveWing(option.id)}
                  className={
                    isActive
                      ? "w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-light-primary text-white font-pro-display text-sm sm:text-base font-bold tracking-tight shadow-[0_12px_26px_-8px_rgba(47,49,146,0.45)] -translate-y-0.5 transition-all duration-200"
                      : "w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-white border border-light-outline-variant text-light-on-surface font-pro-display text-sm sm:text-base font-bold tracking-tight hover:border-light-primary/50 hover:text-light-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
                  }
                >
                  <span>{option.label}</span>
                  <span
                    className={
                      isActive
                        ? "px-2.5 py-0.5 rounded-full bg-light-tertiary text-light-on-tertiary text-xs font-bold tabular-nums"
                        : "px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-secondary text-xs font-bold tabular-nums"
                    }
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOUNDATION LEADERSHIP (9 PROFILES) */}
      {showExecutive && (
        <section
          key={`exec-${activeWing}`}
          id="foundation-team"
          className="animate-fade-slide-up py-16"
        >
          <div className="max-w-6xl mx-auto px-gutter-xl flex flex-col gap-14">
            <div className="flex flex-col items-center text-center gap-2">
              <span className="font-pro-display text-xs font-bold tracking-[0.18em] uppercase text-light-secondary">
                Executive Board · 09 Members
              </span>
              <h3 className="font-pro-display font-bold text-2xl sm:text-4xl leading-[1.25] tracking-normal text-light-primary">
                Kokan Cultural Foundation Team
              </h3>
            </div>

            {/* Presiding Officers (Chairman & President) */}
            <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10">
              {PRESIDING_LEADERS.map((leader) => (
                <article
                  key={leader.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openProfile(leader)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openProfile(leader);
                    }
                  }}
                  aria-label={`View profile for ${leader.name}`}
                  className="group cursor-pointer flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-white rounded-2xl p-5 border border-light-outline-variant/80 shadow-[0_12px_30px_-14px_rgba(47,49,146,0.16)] hover:-translate-y-1.5 hover:border-light-primary/40 hover:shadow-[0_24px_48px_-14px_rgba(47,49,146,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-300"
                >
                  {/* Navy KCF Branded Frame */}
                  <div className="relative w-44 aspect-[4/5] p-2 rounded-2xl bg-gradient-to-br from-[#16195E] via-light-primary to-[#104D59] shadow-md shrink-0 overflow-hidden">
                    <img
                      aria-hidden="true"
                      src="/images/kcf_logo_white.png"
                      alt=""
                      className="pointer-events-none absolute -right-4 -bottom-4 w-24 h-24 object-contain opacity-15"
                    />
                    <div className="relative z-10 w-full h-full rounded-xl overflow-hidden bg-white">
                      <img
                        loading="lazy"
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center text-center sm:text-left py-2">
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-light-tertiary shrink-0" aria-hidden="true" />
                      <h4 className="font-pro-display text-xl font-bold text-light-primary leading-snug">
                        {leader.name}
                      </h4>
                    </div>
                    <p className="font-pro-display text-xs font-bold uppercase tracking-[0.14em] text-light-secondary mt-1">
                      {leader.role}
                    </p>
                    <p className="font-pro-body text-sm text-light-on-surface-variant leading-relaxed mt-3 text-pretty">
                      {leader.bio}
                    </p>
                    <span className="mt-4 inline-flex items-center justify-center sm:justify-start gap-1 font-pro-display text-xs font-bold uppercase tracking-wider text-light-primary group-hover:text-light-secondary transition-colors">
                      <span>View Profile</span>
                      <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Executive Committee (7 Members) — Reference Navy Framed Portrait Pattern */}
            <div className="flex flex-wrap justify-center gap-x-10 gap-y-12">
              {FOUNDATION_MEMBERS.map((leader) => (
                <article
                  key={leader.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openProfile(leader)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openProfile(leader);
                    }
                  }}
                  aria-label={`View profile for ${leader.name}`}
                  className="group cursor-pointer w-full sm:w-[270px] flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-2xl"
                >
                  {/* Rounded Navy/Teal KCF Watermark Portrait Box */}
                  <div className="relative w-full h-[290px] p-2.5 rounded-2xl bg-gradient-to-br from-[#16195E] via-light-primary to-[#104D59] shadow-[0_14px_32px_-12px_rgba(47,49,146,0.32)] group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_44px_-12px_rgba(47,49,146,0.42)] transition-all duration-300 overflow-hidden">
                    <img
                      aria-hidden="true"
                      src="/images/kcf_logo_white.png"
                      alt=""
                      className="pointer-events-none absolute -right-5 -bottom-5 w-28 h-28 object-contain opacity-15"
                    />
                    <div className="relative z-10 w-full h-full rounded-xl overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100">
                      <img
                        loading="lazy"
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  {/* Clean Editorial Typography Below Box (Reference Pattern) */}
                  <div className="pt-4 px-1 flex flex-col items-start text-left flex-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-light-tertiary shrink-0" aria-hidden="true" />
                      <h4 className="font-pro-display text-base font-bold text-light-primary leading-snug">
                        {leader.name}
                      </h4>
                    </div>
                    <p className="font-pro-display text-[11px] font-bold uppercase tracking-[0.12em] text-light-secondary mt-0.5 pl-4">
                      {leader.role}
                    </p>
                    <p className="font-pro-body text-xs sm:text-sm text-light-on-surface-variant leading-relaxed mt-2 pl-4 text-pretty">
                      {leader.bio}
                    </p>
                    <span className="mt-3 pl-4 inline-flex items-center gap-1 font-pro-display text-xs font-bold uppercase tracking-wider text-light-primary group-hover:text-light-secondary transition-colors">
                      <span>View Profile</span>
                      <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LADIES LEADERSHIP TEAM (11 PROFILES) */}
      {showLadies && (
        <section
          key={`ladies-${activeWing}`}
          id="ladies-team"
          className="animate-fade-slide-up py-20 border-t border-light-outline-variant/70"
        >
          <div className="max-w-6xl mx-auto px-gutter-xl flex flex-col gap-14">
            <div className="flex flex-col items-center text-center gap-2">
              <span className="font-pro-display text-xs font-bold tracking-[0.18em] uppercase text-light-secondary">
                Ladies Wing · 11 Members
              </span>
              <h3 className="font-pro-display font-bold text-2xl sm:text-4xl leading-[1.25] tracking-normal text-light-primary">
                Ladies Leadership Team
              </h3>
            </div>

            <div className="flex flex-wrap justify-center gap-x-10 gap-y-12">
              {LADIES_MEMBERS.map((leader) => (
                <article
                  key={leader.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openProfile(leader)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openProfile(leader);
                    }
                  }}
                  aria-label={`View profile for ${leader.name}`}
                  className="group cursor-pointer w-full sm:w-[270px] flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-2xl"
                >
                  {/* Rounded Navy/Teal Frame + Uncropped Ambient-Backdrop Portrait */}
                  <div className="relative w-full h-[270px] p-2.5 rounded-2xl bg-gradient-to-br from-[#16195E] via-light-primary to-[#104D59] shadow-[0_14px_32px_-12px_rgba(47,49,146,0.32)] group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_44px_-12px_rgba(47,49,146,0.42)] transition-all duration-300 overflow-hidden">
                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-light-surface-container-low flex items-center justify-center p-1.5">
                      <img
                        aria-hidden="true"
                        loading="lazy"
                        src={leader.image}
                        alt=""
                        className="pointer-events-none absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-45"
                      />
                      <img
                        loading="lazy"
                        src={leader.image}
                        alt={leader.name}
                        className="relative z-10 h-full w-auto max-w-full object-contain [clip-path:inset(2px_round_8px)] drop-shadow-md"
                      />
                    </div>
                  </div>

                  {/* Clean Editorial Typography Below Box */}
                  <div className="pt-4 px-1 flex flex-col items-start text-left flex-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-light-tertiary shrink-0" aria-hidden="true" />
                      <h4 className="font-pro-display text-base font-bold text-light-primary leading-snug">
                        {leader.name}
                      </h4>
                    </div>
                    <p className="font-pro-body text-xs sm:text-sm text-light-on-surface-variant leading-relaxed mt-2 pl-4 text-pretty">
                      {leader.bio}
                    </p>
                    <span className="mt-3 pl-4 inline-flex items-center gap-1 font-pro-display text-xs font-bold uppercase tracking-wider text-light-primary group-hover:text-light-secondary transition-colors">
                      <span>View Profile</span>
                      <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* OUTLINED WATERMARK & FESTIVAL HERITAGE FEATURE CARD (Reference Middle Showcase) */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-5xl mx-auto px-gutter-xl relative">
          {/* Large Outlined Background Typography */}
          <p
            aria-hidden="true"
            style={{ WebkitTextStroke: "1.5px rgba(47, 49, 146, 0.14)", color: "transparent" }}
            className="pointer-events-none select-none font-pro-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-center -mb-6 sm:-mb-9"
          >
            heritage &amp; future
          </p>

          <div className="relative max-w-3xl mx-auto pt-4 pb-6 px-4">
            {/* Geometric Coastal Cyan Accents */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-0 left-0 w-32 h-32 rounded-3xl bg-light-tertiary/65"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute bottom-0 right-0 w-24 h-24 rounded-full bg-light-tertiary/75"
            />

            <div className="relative z-10 rounded-2xl overflow-hidden shadow-[0_28px_60px_-16px_rgba(15,18,74,0.45)] border border-light-outline-variant">
              <img
                loading="lazy"
                src="/images/mela_audience_packed.jpg"
                alt="Packed community auditorium at Kokan Mela"
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0F124A]/95 via-[#0F124A]/55 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h3 className="font-pro-display text-2xl sm:text-3xl font-bold tracking-normal text-white leading-[1.25]">
                    Celebrating{" "}
                    <span className="text-light-tertiary">Heritage</span> &amp;{" "}
                    <span className="text-light-tertiary">Community</span>
                  </h3>
                  <p className="font-pro-body text-xs sm:text-sm text-white/85 mt-2 max-w-md leading-relaxed">
                    Relive the milestones of Kokan Mela 2020 as we prepare for December 2026 in Mumbai.
                  </p>
                </div>
                <Link
                  href="/gallery"
                  className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-tertiary text-light-on-tertiary font-pro-display text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-light-primary transition-colors"
                >
                  <span>Explore Gallery</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLANTED DEEP NAVY CLOSING INVITATION */}
      <section className="relative bg-gradient-to-br from-[#0F124A] via-light-primary to-[#104D59] text-white pt-28 pb-24 overflow-hidden">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 w-full h-12 sm:h-16"
        >
          <polygon points="0,0 1440,0 0,72" className="fill-[#FAF8FC]" />
        </svg>

        <div className="relative max-w-4xl mx-auto px-gutter-xl flex flex-col items-center text-center gap-7">
          <h2 className="font-pro-display font-bold text-3xl sm:text-4xl text-white text-balance leading-[1.25] tracking-normal">
            Partner With the{" "}
            <span className="text-light-tertiary">Kokan Cultural</span>{" "}
            Foundation
          </h2>
          <p className="font-pro-body text-base text-white/85 max-w-xl">
            International Kokan Festival 2026 · 25–27 December 2026 · Saboo Siddik College Ground,
            Byculla, Mumbai
          </p>

          <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <Link
              href="/sponsorship#partner-invitation"
              className="w-full min-h-[64px] inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-light-tertiary text-light-on-tertiary font-pro-display text-base sm:text-lg font-bold tracking-tight shadow-lg hover:bg-white hover:text-light-primary hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                handshake
              </span>
              <span>Become a Partner</span>
            </Link>
            <Link
              href="/about"
              className="w-full min-h-[64px] inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/40 text-white font-pro-display text-base sm:text-lg font-bold tracking-tight hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>About the Foundation</span>
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* EXECUTIVE PROFILE SPOTLIGHT MODAL */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeProfile();
        }}
        className="p-0 rounded-2xl border border-light-outline-variant shadow-2xl max-w-2xl w-[92vw] bg-light-surface text-light-on-surface backdrop:bg-black/60 backdrop:backdrop-blur-xs"
      >
        {selectedLeader && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant bg-light-surface-container-low/70">
              <span className="font-pro-display text-xs font-bold uppercase tracking-[0.14em] text-light-secondary">
                {selectedLeader.wing}
              </span>
              <button
                type="button"
                onClick={closeProfile}
                aria-label="Close profile dialog"
                className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary transition-colors"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5">
                {selectedLeader.wing === "Foundation Executive Board" ? (
                  <div className="w-full aspect-[4/5] p-2 rounded-2xl bg-gradient-to-br from-[#16195E] via-light-primary to-[#104D59]">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100">
                      <img
                        src={selectedLeader.image}
                        alt={selectedLeader.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-64 p-2 rounded-2xl bg-gradient-to-br from-[#16195E] via-light-primary to-[#104D59]">
                    <div className="w-full h-full rounded-xl bg-light-surface-container-low overflow-hidden relative flex items-center justify-center p-2">
                      <img
                        aria-hidden="true"
                        src={selectedLeader.image}
                        alt=""
                        className="pointer-events-none absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-45"
                      />
                      <img
                        src={selectedLeader.image}
                        alt={selectedLeader.name}
                        className="relative z-10 h-full w-auto max-w-full object-contain [clip-path:inset(2px_round_8px)] drop-shadow-md"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="sm:col-span-7 flex flex-col gap-3 text-center sm:text-left">
                <h3 className="font-pro-display text-2xl sm:text-3xl font-bold tracking-tight text-light-primary">
                  {selectedLeader.name}
                </h3>
                {selectedLeader.role && (
                  <p className="font-pro-display text-xs font-bold uppercase tracking-[0.14em] text-light-secondary">
                    {selectedLeader.role}
                  </p>
                )}
                <div className="w-12 h-0.5 bg-light-tertiary rounded-full mx-auto sm:mx-0 my-1" />
                <p className="font-pro-body text-base text-light-on-surface-variant leading-relaxed text-pretty">
                  {selectedLeader.bio}
                </p>
                <p className="font-pro-body text-xs text-light-outline pt-2">
                  International Kokan Festival 2026 · 25–27 December 2026 · Mumbai
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-light-outline-variant bg-light-surface-container-low/50 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => stepProfile(-1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-light-outline-variant bg-light-surface font-pro-display text-sm font-bold text-light-primary hover:border-light-primary transition-colors"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_back
                </span>
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => stepProfile(1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary font-pro-display text-sm font-bold text-light-on-primary hover:bg-light-secondary transition-colors"
              >
                <span>Next</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
