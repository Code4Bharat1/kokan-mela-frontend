import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-light-primary text-light-on-primary py-section-sm border-t border-light-on-primary/15">
      <div className="max-w-7xl mx-auto px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <img
              src="/images/kcf_logo_white.png"
              alt="Kokan Cultural Foundation White Emblem"
              loading="lazy"
              className="h-14 w-auto object-contain"
            />
            <div>
              <p className="font-headline text-headline-sm text-light-on-primary">
                Kokan Cultural Foundation
              </p>
              <p className="font-body text-body-sm text-light-tertiary">
                International Kokan Festival 2026
              </p>
            </div>
          </div>
          <p className="font-body text-body-sm text-light-on-primary/80 max-w-sm">
            25–27 December 2026 • Saboo Siddik College Ground, Byculla, Mumbai
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md uppercase text-light-tertiary">Pages</h3>
          <Link href="/" className="font-body text-body-sm text-light-on-primary/85 hover:text-light-tertiary">
            Home
          </Link>
          <Link href="/about" className="font-body text-body-sm text-light-on-primary/85 hover:text-light-tertiary">
            About &amp; Vision
          </Link>
          <Link href="/programmes" className="font-body text-body-sm text-light-on-primary/85 hover:text-light-tertiary">
            Programmes &amp; Reach
          </Link>
          <Link href="/gallery" className="font-body text-body-sm text-light-on-primary/85 hover:text-light-tertiary">
            Previous Kokan Mela
          </Link>
          <Link href="/sponsorship" className="font-body text-body-sm text-light-on-primary/85 hover:text-light-tertiary">
            Sponsorship Packages
          </Link>
          <Link href="/leadership" className="font-body text-body-sm text-light-on-primary/85 hover:text-light-tertiary">
            Leadership Teams
          </Link>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md uppercase text-light-tertiary">
            Partnership &amp; Venue Desk
          </h3>
          <p className="font-body text-body-sm text-light-on-primary/85">
            Saboo Siddik College Ground, Byculla, Mumbai
          </p>
          <p className="font-body text-body-sm text-light-on-primary/85">
            Email: partnerships@kokanculturalfoundation.org (placeholder)
          </p>
          <p className="font-body text-body-sm text-light-on-primary/85">
            Phone: +91 22 0000 0000 (placeholder)
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-xl mt-gutter-xl pt-gutter-lg border-t border-light-on-primary/15 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-light-on-primary/75">
        <p className="font-body text-body-sm">© 2026 Kokan Cultural Foundation. All rights reserved.</p>
        <p className="font-label text-label-sm uppercase">Heritage · Community · Opportunity</p>
      </div>
    </footer>
  );
}

