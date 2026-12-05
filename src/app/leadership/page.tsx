"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type WingFilter = "all" | "executive" | "ladies";

interface Leader {
  id: string;
  name: string;
  role?: string;
  bio: string;
  image: string;
  wing: "Foundation Executive Board" | "Ladies Leadership Team";
}

const PRESIDING_LEADERS: Leader[] = [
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

const FOUNDATION_MEMBERS: Leader[] = [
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

const LADIES_MEMBERS: Leader[] = [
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

const ALL_LEADERS: Leader[] = [...PRESIDING_LEADERS, ...FOUNDATION_MEMBERS, ...LADIES_MEMBERS];

const FILTER_OPTIONS: { id: WingFilter; label: string; count: number }[] = [
  { id: "all", label: "All Leadership", count: 20 },
  { id: "executive", label: "Foundation Team", count: 9 },
  { id: "ladies", label: "Ladies Leadership", count: 11 },
];

export default function LeadershipPage() {
  const [activeWing, setActiveWing] = useState<WingFilter>("all");
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const showExecutive = activeWing === "all" || activeWing === "executive";
  const showLadies = activeWing === "all" || activeWing === "ladies";

  function openProfile(leader: Leader) {
    setSelectedLeader(leader);
    dialogRef.current?.showModal();
  }

  function closeProfile() {
    dialogRef.current?.close();
    setSelectedLeader(null);
  }

  function stepProfile(direction: -1 | 1) {
    if (!selectedLeader) return;
    const idx = ALL_LEADERS.findIndex((l) => l.id === selectedLeader.id);
    if (idx === -1) return;
    const nextIdx = (idx + direction + ALL_LEADERS.length) % ALL_LEADERS.length;
    setSelectedLeader(ALL_LEADERS[nextIdx]);
  }

  return (
    <div className="font-pro-body">
      {/* EDITORIAL SPLIT PAGE HEADER */}
      <section className="bg-gradient-to-r from-[#232578] via-light-primary to-[#153E5C] text-light-on-primary py-16 sm:py-20 border-b border-light-on-primary/15">
        <div className="max-w-6xl mx-auto px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 animate-fade-slide-up">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-pro-display uppercase tracking-[0.16em] text-light-on-primary/70">
              <Link href="/" className="hover:text-light-tertiary transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-light-tertiary font-bold">Leadership</span>
            </nav>

            <h1 className="font-pro-display text-3xl sm:text-5xl font-bold tracking-tight text-light-on-primary text-balance leading-[1.12]">
              Leadership &amp; Stewardship
            </h1>
            <p className="font-pro-body text-base sm:text-lg text-light-on-primary/85 max-w-xl text-pretty leading-relaxed">
              Meet the 9-member Kokan Cultural Foundation Team and the 11-member Ladies Leadership
              Team guiding the International Kokan Festival 2026.
            </p>

            {/* Clean Architectural Metrics Strip */}
            <div className="grid grid-cols-3 gap-6 pt-6 mt-2 border-t border-light-on-primary/15 max-w-md">
              <div>
                <p className="font-pro-display text-2xl sm:text-3xl font-bold text-light-on-primary tabular-nums">
                  09
                </p>
                <p className="font-pro-body text-xs text-light-on-primary/70 uppercase tracking-wider mt-1">
                  Executive Board
                </p>
              </div>
              <div>
                <p className="font-pro-display text-2xl sm:text-3xl font-bold text-light-on-primary tabular-nums">
                  11
                </p>
                <p className="font-pro-body text-xs text-light-on-primary/70 uppercase tracking-wider mt-1">
                  Ladies Team
                </p>
              </div>
              <div>
                <p className="font-pro-display text-2xl sm:text-3xl font-bold text-light-tertiary tabular-nums">
                  20
                </p>
                <p className="font-pro-body text-xs text-light-on-primary/70 uppercase tracking-wider mt-1">
                  Total Leaders
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 animate-fade-slide-up">
            <figure className="group rounded-2xl overflow-hidden border border-light-on-primary/20 bg-light-on-primary/5 shadow-2xl transition-all duration-300 hover:border-light-tertiary/50">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/kcf_press_team.jpg"
                  alt="Kokan Cultural Foundation leadership planning meeting"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-[#191C5E]/90 border-t border-light-on-primary/15 flex items-center justify-between gap-4">
                <span className="font-pro-body text-xs text-light-on-primary/85">
                  Executive Planning &amp; Community Stewardship
                </span>
                <span className="font-pro-display text-xs font-bold uppercase tracking-wider text-light-tertiary shrink-0">
                  IKF 2026
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* TEAM SWITCHER BAR */}
      <section className="bg-light-surface border-b border-light-outline-variant py-6">
        <div className="max-w-6xl mx-auto px-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div
            role="tablist"
            aria-label="Filter leadership teams"
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 max-w-3xl"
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
                      ? "w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-light-primary text-light-on-primary font-pro-display text-base font-bold tracking-tight shadow-[0_10px_24px_-8px_rgba(47,49,146,0.45)] -translate-y-0.5 transition-all duration-200"
                      : "w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface font-pro-display text-base font-bold tracking-tight hover:border-light-primary/50 hover:text-light-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
                  }
                >
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-light-tertiary shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {option.label} ({option.count})
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-pro-body text-sm text-light-on-surface-variant shrink-0">
            {activeWing === "all" && "Showing all 20 leaders · Click any card for profile"}
            {activeWing === "executive" && "Showing 9 Foundation leaders · Click any card for profile"}
            {activeWing === "ladies" && "Showing 11 Ladies leaders · Click any card for profile"}
          </p>
        </div>
      </section>

      {/* FOUNDATION LEADERSHIP (9 PROFILES) */}
      {showExecutive && (
        <section
          key={`exec-${activeWing}`}
          id="foundation-team"
          className="animate-fade-slide-up bg-light-surface-container-low py-28 border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-gutter-xl flex flex-col gap-16">
            <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-light-surface border border-light-outline-variant font-pro-display text-xs font-bold tracking-[0.14em] uppercase text-light-secondary">
                Executive Board · 9 Members
              </span>
              <h2 className="font-pro-display text-2xl sm:text-4xl font-bold tracking-tight text-light-primary mt-1">
                Kokan Cultural Foundation Team
              </h2>
              <p className="font-pro-body text-sm sm:text-base text-light-on-surface-variant text-pretty">
                Presiding officers and executive committee members guiding institutional governance
                and community stewardship.
              </p>
            </div>

            {/* Presiding Officers */}
            <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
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
                  className="group relative cursor-pointer h-full bg-light-surface rounded-2xl border border-light-outline-variant p-4 flex flex-col sm:flex-row items-stretch gap-6 shadow-[0_10px_28px_-12px_rgba(47,49,146,0.14)] hover:-translate-y-1.5 hover:border-light-primary/40 hover:shadow-[0_24px_48px_-14px_rgba(47,49,146,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-300 ease-out"
                >
                  <div className="w-full sm:w-56 h-72 sm:h-auto sm:min-h-[265px] rounded-xl bg-gradient-to-b from-slate-50 to-slate-100 border border-light-outline-variant/80 overflow-hidden shrink-0">
                    <img
                      loading="lazy"
                      src={leader.image}
                      alt={leader.name}
                      className="block w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="py-2 pr-2 flex flex-col justify-between text-center sm:text-left flex-1">
                    <div>
                      <h3 className="font-pro-display text-xl sm:text-2xl font-bold tracking-tight text-light-primary leading-snug">
                        {leader.name}
                      </h3>
                      <p className="font-pro-display text-xs font-bold tracking-[0.12em] uppercase text-light-secondary mt-1.5">
                        {leader.role}
                      </p>
                      <div className="w-8 h-0.5 bg-light-tertiary rounded-full my-3.5 mx-auto sm:mx-0 transition-all duration-300 group-hover:w-16" />
                      <p className="font-pro-body text-sm text-light-on-surface-variant leading-relaxed text-pretty">
                        {leader.bio}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center justify-center sm:justify-start gap-1 font-pro-display text-xs font-bold text-light-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span>View Full Profile</span>
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-light-primary via-light-tertiary to-light-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
                  />
                </article>
              ))}
            </div>

            {/* Executive Committee */}
            <div className="flex flex-wrap justify-center gap-x-10 gap-y-14 items-stretch">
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
                  className="group relative cursor-pointer w-full sm:w-[310px] bg-light-surface rounded-2xl border border-light-outline-variant overflow-hidden flex flex-col shadow-[0_8px_24px_-10px_rgba(27,27,33,0.10)] hover:-translate-y-2 hover:border-light-primary/40 hover:shadow-[0_24px_48px_-14px_rgba(47,49,146,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-300 ease-out"
                >
                  <div className="p-3.5 pb-0">
                    <div className="w-full h-[315px] rounded-xl bg-gradient-to-b from-slate-50 to-slate-100 border border-light-outline-variant/80 overflow-hidden relative">
                      <img
                        loading="lazy"
                        src={leader.image}
                        alt={leader.name}
                        className="block w-full h-full object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-light-primary/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>
                  </div>
                  <div className="px-6 py-6 text-center flex-1 flex flex-col items-center justify-between">
                    <div className="flex flex-col items-center">
                      <h3 className="font-pro-display text-lg font-bold tracking-tight text-light-primary leading-snug">
                        {leader.name}
                      </h3>
                      <p className="font-pro-display text-[11px] font-semibold tracking-[0.10em] uppercase text-light-secondary mt-1">
                        {leader.role}
                      </p>
                      <div className="w-8 h-0.5 bg-light-tertiary/80 rounded-full my-3 transition-all duration-300 group-hover:w-14" />
                      <p className="font-pro-body text-sm text-light-on-surface-variant leading-relaxed text-pretty">
                        {leader.bio}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-pro-display text-xs font-bold text-light-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span>View Profile</span>
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-light-primary via-light-tertiary to-light-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
                  />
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
          className="animate-fade-slide-up bg-light-surface py-28 border-b border-light-outline-variant"
        >
          <div className="max-w-6xl mx-auto px-gutter-xl flex flex-col gap-16">
            <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-pro-display text-xs font-bold tracking-[0.14em] uppercase text-light-secondary">
                Ladies Leadership · 11 Members
              </span>
              <h2 className="font-pro-display text-2xl sm:text-4xl font-bold tracking-tight text-light-primary mt-1">
                Ladies Leadership Team
              </h2>
              <p className="font-pro-body text-sm sm:text-base text-light-on-surface-variant text-pretty">
                Accomplished women leaders across aviation, banking, law, technology, education,
                and community outreach.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-x-10 gap-y-14 items-stretch">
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
                  className="group relative cursor-pointer w-full sm:w-[310px] bg-light-surface-container-low/50 rounded-2xl border border-light-outline-variant overflow-hidden flex flex-col shadow-[0_8px_24px_-10px_rgba(27,27,33,0.10)] hover:bg-light-surface hover:-translate-y-2 hover:border-light-primary/40 hover:shadow-[0_24px_48px_-14px_rgba(47,49,146,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-300 ease-out"
                >
                  <div className="p-3.5 pb-0">
                    <div className="w-full h-[270px] rounded-xl bg-light-surface-container-low border border-light-outline-variant/80 overflow-hidden relative flex items-center justify-center p-2">
                      {/* Ambient Blurred Backdrop so frame fills seamlessly without cropping */}
                      <img
                        aria-hidden="true"
                        loading="lazy"
                        src={leader.image}
                        alt=""
                        className="pointer-events-none absolute inset-0 w-full h-full object-cover blur-2xl scale-125 opacity-45"
                      />
                      {/* Crisp Uncropped Foreground Portrait */}
                      <img
                        loading="lazy"
                        src={leader.image}
                        alt={leader.name}
                        className="relative z-10 h-full w-auto max-w-full object-contain [clip-path:inset(2px_round_8px)] drop-shadow-md"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-light-primary/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>
                  </div>
                  <div className="px-6 py-6 text-center flex-1 flex flex-col items-center justify-between">
                    <div className="flex flex-col items-center">
                      <h3 className="font-pro-display text-lg font-bold tracking-tight text-light-primary leading-snug">
                        {leader.name}
                      </h3>
                      <div className="w-8 h-0.5 bg-light-tertiary/80 rounded-full my-3 transition-all duration-300 group-hover:w-14" />
                      <p className="font-pro-body text-sm text-light-on-surface-variant leading-relaxed text-pretty">
                        {leader.bio}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-pro-display text-xs font-bold text-light-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span>View Profile</span>
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-light-primary via-light-tertiary to-light-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
                  />
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CENTERED CLOSING INVITATION */}
      <section className="bg-light-secondary text-light-on-secondary py-28">
        <div className="max-w-5xl mx-auto px-gutter-xl flex flex-col items-center text-center gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-pro-display text-2xl sm:text-3xl font-bold tracking-tight text-light-on-secondary">
              Partner with the Kokan Cultural Foundation
            </h2>
            <p className="font-pro-body text-base text-light-on-secondary/85">
              International Kokan Festival 2026 · 25–27 December 2026 · Saboo Siddik College
              Ground, Byculla, Mumbai
            </p>
          </div>

          <div className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-2">
            <Link
              href="/sponsorship#partner-invitation"
              className="w-full min-h-[70px] inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-light-tertiary text-light-on-tertiary font-pro-display text-lg sm:text-xl font-bold tracking-tight shadow-lg hover:bg-light-surface hover:text-light-primary hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
            >
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                handshake
              </span>
              <span>Become a Partner</span>
            </Link>
            <Link
              href="/about"
              className="w-full min-h-[70px] inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full border-2 border-light-on-secondary/45 text-light-on-secondary font-pro-display text-lg sm:text-xl font-bold tracking-tight hover:bg-light-on-secondary/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>About the Foundation</span>
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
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
                  <div className="w-full aspect-[4/5] rounded-xl bg-gradient-to-b from-slate-50 to-slate-100 border border-light-outline-variant overflow-hidden">
                    <img
                      src={selectedLeader.image}
                      alt={selectedLeader.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="w-full h-64 rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden relative flex items-center justify-center p-2">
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
