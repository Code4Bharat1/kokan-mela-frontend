"use client";

import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About & Vision" },
  { href: "/programmes", label: "Programmes & Reach" },
  { href: "/gallery", label: "Previous Kokan Mela" },
  { href: "/sponsorship", label: "Sponsorship Packages" },
  { href: "/leadership", label: "Leadership Teams" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-blue text-light-on-primary border-t border-white/15">
      {/* Illustrated Kokan Mela Coastal & Festival Skyline — inside the footer */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[190px] sm:h-[220px] lg:h-[250px] pointer-events-none select-none"
      >
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="xMidYMax slice"
          className="w-full h-full block"
        >
          {/* Layer 1: Distant coastal hills in soft Deep Teal */}
          <path
            d="M0,240 L0,148 C140,116 280,128 420,144 C560,160 690,108 830,118 C970,128 1090,162 1240,134 C1340,116 1400,124 1440,136 L1440,240 Z"
            fill="#104D59"
            fillOpacity="0.45"
          />

          {/* Mela Ferris Wheel (inside footer, right-center) */}
          <g transform="translate(1055, 112)" stroke="#5EC2EB" strokeOpacity="0.28" fill="none">
            <circle cx="0" cy="0" r="52" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="40" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="0" cy="0" r="6" fill="#5EC2EB" fillOpacity="0.45" stroke="none" />
            <line x1="-52" y1="0" x2="52" y2="0" strokeWidth="1.2" />
            <line x1="0" y1="-52" x2="0" y2="52" strokeWidth="1.2" />
            <line x1="-37" y1="-37" x2="37" y2="37" strokeWidth="1.2" />
            <line x1="-37" y1="37" x2="37" y2="-37" strokeWidth="1.2" />
            <line x1="0" y1="0" x2="-28" y2="86" strokeWidth="3" />
            <line x1="0" y1="0" x2="28" y2="86" strokeWidth="3" />
            {/* Glowing gondola lights */}
            <circle cx="0" cy="-52" r="3.5" fill="#5EC2EB" fillOpacity="0.65" stroke="none" />
            <circle cx="52" cy="0" r="3.5" fill="#C8A9E8" fillOpacity="0.65" stroke="none" />
            <circle cx="-52" cy="0" r="3.5" fill="#C8A9E8" fillOpacity="0.65" stroke="none" />
            <circle cx="37" cy="-37" r="3.5" fill="#5EC2EB" fillOpacity="0.65" stroke="none" />
            <circle cx="-37" cy="-37" r="3.5" fill="#5EC2EB" fillOpacity="0.65" stroke="none" />
            <circle cx="37" cy="37" r="3.5" fill="#5EC2EB" fillOpacity="0.65" stroke="none" />
            <circle cx="-37" cy="37" r="3.5" fill="#5EC2EB" fillOpacity="0.65" stroke="none" />
          </g>

          {/* Left Konkan Sea Fort Bastion */}
          <g fill="#1B1D63" fillOpacity="0.72">
            <rect x="64" y="142" width="66" height="58" />
            <rect x="64" y="132" width="11" height="12" />
            <rect x="82" y="132" width="11" height="12" />
            <rect x="100" y="132" width="11" height="12" />
            <rect x="119" y="132" width="11" height="12" />
          </g>

          {/* Coconut Palm Cluster (Left) */}
          <g transform="translate(185, 192)" fill="#1B1D63" fillOpacity="0.75">
            <path d="M-3,0 Q-7,-44 -20,-80 L-14,-81 Q0,-44 4,0 Z" />
            <path d="M-18,-79 Q-44,-88 -56,-66 Q-37,-76 -18,-76 Z" />
            <path d="M-18,-79 Q-36,-104 -18,-114 Q-20,-94 -14,-80 Z" />
            <path d="M-17,-79 Q5,-104 22,-89 Q3,-89 -14,-77 Z" />
            <path d="M-17,-78 Q12,-82 22,-58 Q3,-70 -16,-74 Z" />
          </g>
          <g transform="translate(234, 196)" fill="#1B1D63" fillOpacity="0.65">
            <path d="M-2,0 Q3,-32 12,-58 L16,-57 Q7,-30 3,0 Z" />
            <path d="M14,-57 Q-10,-70 -18,-51 Q-2,-58 13,-53 Z" />
            <path d="M14,-57 Q30,-78 44,-60 Q28,-62 15,-54 Z" />
            <path d="M14,-56 Q40,-56 42,-36 Q28,-48 13,-52 Z" />
          </g>

          {/* Grand Mela Festival Pavilion & Stage Tents (Center) */}
          <g fill="#1B1D63" fillOpacity="0.75">
            {/* Left Artisanal Stall Tent */}
            <polygon points="485,152 545,118 605,152" />
            <rect x="492" y="152" width="106" height="48" />
            <line x1="545" y1="118" x2="545" y2="98" stroke="#5EC2EB" strokeOpacity="0.4" strokeWidth="2" />
            <polygon points="545,98 563,104 545,110" fill="#5EC2EB" fillOpacity="0.55" />

            {/* Center Grand Main Stage Pavilion */}
            <polygon points="628,148 730,94 832,148" />
            <rect x="638" y="148" width="184" height="56" />
            <line x1="730" y1="94" x2="730" y2="68" stroke="#5EC2EB" strokeOpacity="0.45" strokeWidth="2.5" />
            <polygon points="730,68 754,76 730,84" fill="#5EC2EB" fillOpacity="0.6" />
            {/* Stage Arch Glow */}
            <path d="M678,204 L678,168 Q730,142 782,168 L782,204 Z" fill="#5EC2EB" fillOpacity="0.18" />

            {/* Right Cultural Tent */}
            <polygon points="856,154 910,122 964,154" />
            <rect x="862" y="154" width="96" height="46" />
            <line x1="910" y1="122" x2="910" y2="104" stroke="#C8A9E8" strokeOpacity="0.45" strokeWidth="2" />
            <polygon points="910,104 926,110 910,116" fill="#C8A9E8" fillOpacity="0.55" />
          </g>

          {/* Festive Bunting Garlands & Fairy Lights */}
          <path
            d="M360,162 Q422,176 485,152 M545,118 Q586,142 628,146 M832,146 Q871,138 910,122"
            fill="none"
            stroke="#5EC2EB"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          <circle cx="422" cy="168" r="2.5" fill="#C8A9E8" fillOpacity="0.6" />
          <circle cx="586" cy="136" r="2.5" fill="#5EC2EB" fillOpacity="0.6" />
          <circle cx="871" cy="135" r="2.5" fill="#5EC2EB" fillOpacity="0.6" />

          {/* Right Coconut Palm Cluster */}
          <g transform="translate(1268, 194)" fill="#1B1D63" fillOpacity="0.72">
            <path d="M-3,0 Q5,-44 18,-80 L24,-78 Q10,-42 3,0 Z" />
            <path d="M21,-79 Q-4,-96 -16,-74 Q0,-82 18,-76 Z" />
            <path d="M21,-79 Q42,-100 56,-78 Q38,-84 23,-76 Z" />
            <path d="M21,-76 Q52,-70 52,-48 Q38,-62 20,-72 Z" />
          </g>
          <g transform="translate(1340, 198)" fill="#1B1D63" fillOpacity="0.62">
            <path d="M-2,0 Q-5,-28 -14,-52 L-10,-53 Q0,-28 3,0 Z" />
            <path d="M-12,-52 Q-32,-58 -40,-42 Q-26,-48 -12,-48 Z" />
            <path d="M-11,-52 Q10,-66 22,-50 Q5,-52 -10,-48 Z" />
          </g>

          {/* Foreground Dark Indigo Ground Contour */}
          <path
            d="M0,240 L0,190 C180,174 340,200 520,184 C700,168 870,198 1040,182 C1210,166 1330,192 1440,178 L1440,240 Z"
            fill="#1B1D63"
            fillOpacity="0.82"
          />
        </svg>
      </div>

      {/* Main Footer Content (above skyline layer) */}
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg lg:px-gutter-xl pt-12 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <Link
              href="/"
              className="group inline-flex items-center gap-gutter-md w-fit rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coastal-cyan"
            >
              <div className="rounded-xl bg-white p-1.5 shadow-sm shrink-0">
                <img
                  src="/images/kcf_logo_footer.jpg"
                  alt="Kokan Cultural Foundation Logo"
                  loading="lazy"
                  className="h-12 w-auto object-contain rounded-lg"
                />
              </div>
              <div>
                <p className="font-headline text-headline-sm font-semibold text-white leading-tight">
                  Kokan Cultural Foundation
                </p>
                <p className="font-body text-body-sm text-coastal-cyan mt-0.5">
                  International Kokan Festival 2026
                </p>
              </div>
            </Link>
            <p className="font-body text-body-sm text-white/85 max-w-sm leading-relaxed">
              25–27 December 2026 · Celebrating Konkan’s living heritage, community connections, and pathways for the future
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-md font-semibold uppercase tracking-wider text-white pb-2 border-b border-coastal-cyan/40 w-fit">
              Explore
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 pt-1">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 font-body text-body-sm text-white/85 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:text-coastal-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coastal-cyan"
                  >
                    <span className="transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-label-md font-semibold uppercase tracking-wider text-white pb-2 border-b border-coastal-cyan/40 w-fit">
              Partnership &amp; Venue Desk
            </h3>
            <div className="flex flex-col gap-2.5 pt-1 font-body text-body-sm text-white/85">
              <p className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-coastal-cyan shrink-0 mt-0.5" aria-hidden="true">
                  location_on
                </span>
                <span>Saboo Siddik College Ground, Byculla, Mumbai</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-coastal-cyan shrink-0" aria-hidden="true">
                  mail
                </span>
                <a
                  href="mailto:partnerships@kokanculturalfoundation.org"
                  className="hover:text-coastal-cyan transition-colors duration-150 break-all"
                >
                  partnerships@kokanculturalfoundation.org
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-coastal-cyan shrink-0" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums">+91 22 0000 0000</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-white/80">
          <p className="font-body text-body-sm">
            © 2026 Kokan Cultural Foundation · Heritage · Community · Opportunity
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{ "--wipe-color": "rgba(94, 194, 235, 0.22)" }}
            className="btn-wipe group inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-coastal-cyan/45 font-label text-label-sm text-white transition-[border-color,color,transform] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:border-coastal-cyan active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-coastal-cyan"
          >
            <span>Back to top</span>
            <span
              className="material-symbols-outlined text-[16px] text-coastal-cyan transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              arrow_upward
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
