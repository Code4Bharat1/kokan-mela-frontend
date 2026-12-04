"use client";

import { useRef, useState } from "react";

type Category = "all" | "inauguration" | "stage" | "stalls" | "youth";

interface CuratedPhoto {
  id: string;
  category: Exclude<Category, "all">;
  caption: string;
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  spanClass?: string;
  imgClass?: string;
}

const CURATED_PHOTOS: CuratedPhoto[] = [
  {
    id: "stage-confetti",
    category: "stage",
    caption: "Grand Main Stage Celebration — Kokan Mela 2020",
    src: "/images/mela_stage_confetti.jpg",
    alt: "Kokan Mela 2020 main stage celebration with confetti",
    subtitle: "Stage & Awards",
    title: "Grand Main Stage Celebration",
    spanClass: "sm:col-span-2 lg:row-span-2",
    imgClass: "w-full flex-1 min-h-80 object-cover transition-transform duration-surface-enter group-hover:scale-105",
  },
  {
    id: "ribbon-cutting",
    category: "inauguration",
    caption: "Official Ribbon-Cutting Inauguration — Kokan Mela 2020",
    src: "/images/mela_ribbon_cutting.jpg",
    alt: "Dignitaries cutting ribbon at Kokan Mela 2020 inauguration",
    title: "Inaugural Ribbon Cutting",
  },
  {
    id: "hall-overhead",
    category: "stalls",
    caption: "Exhibition Hall & Community Pavilions Overview",
    src: "/images/mela_hall_overhead.jpg",
    alt: "Overhead view of Kokan Mela 2020 exhibition hall",
    title: "Exhibition Hall Overview",
  },
  {
    id: "audience-packed",
    category: "stage",
    caption: "Packed Community Auditorium — Kokan Mela 2020",
    src: "/images/mela_audience_packed.jpg",
    alt: "Packed audience gathered at Kokan Mela 2020",
    title: "Packed Community Audience",
  },
  {
    id: "youth-exhibit",
    category: "youth",
    caption: "Students Presenting Architectural & Heritage Models",
    src: "/images/mela_youth_exhibit.jpg",
    alt: "Students presenting architectural models at Kokan Mela",
    title: "Youth Heritage Exhibits",
  },
  {
    id: "martial-arts",
    category: "youth",
    caption: "Youth Martial Arts & Cultural Showcase on Stage",
    src: "/images/mela_martial_arts.jpg",
    alt: "Youth martial arts demonstration on stage",
    title: "Youth Stage Showcase",
  },
  {
    id: "stalls-textiles",
    category: "stalls",
    caption: "Artisanal Textiles & Family Shopping Stalls",
    src: "/images/mela_stalls_textiles.jpg",
    alt: "Families visiting textile and craft stalls",
    title: "Artisanal Stalls",
  },
  {
    id: "award-felicitation",
    category: "stage",
    caption: "Award Felicitation & Community Honours",
    src: "/images/mela_award_felicitation.jpg",
    alt: "Dignitary presenting memento award on stage",
    title: "Community Honours & Felicitations",
    spanClass: "sm:col-span-2",
  },
  {
    id: "vip-tour",
    category: "inauguration",
    caption: "Leadership & Guests Touring Exhibition Stalls",
    src: "/images/mela_vip_tour.jpg",
    alt: "Leadership touring exhibition pavilions",
    title: "Pavilion Tour",
  },
  {
    id: "tech-booth",
    category: "stalls",
    caption: "Technology & Banking Community Desk",
    src: "/images/mela_tech_booth.jpg",
    alt: "Community banking and technology booth",
    title: "Enterprise & Banking Desk",
  },
  {
    id: "dignitary-welcome",
    category: "inauguration",
    caption: "Welcoming Guests & Well-Wishers at Kokan Mela 2020",
    src: "/images/mela_dignitary_welcome.jpg",
    alt: "Welcoming community elders and guests",
    title: "Welcoming Community Leaders",
    spanClass: "sm:col-span-2",
  },
];

const CATEGORIES: { id: Category; label: string }[] = [
  { id: "all", label: "All Moments" },
  { id: "inauguration", label: "Inauguration" },
  { id: "stage", label: "Stage & Awards" },
  { id: "stalls", label: "Stalls & Exhibits" },
  { id: "youth", label: "Youth & Culture" },
];

const ARCHIVE_PHOTOS = Array.from({ length: 49 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    id: `archive-${num}`,
    src: `/images/archive/kokan-mela-${num}.jpg`,
    alt: `Kokan Mela 2020 archive photograph ${i + 1}`,
    caption: `Kokan Mela Archive Moment #${num}`,
    label: `Archive Moment #${num}`,
  };
});

export default function GalleryPage() {
  const [filter, setFilter] = useState<Category>("all");
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption: string } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visiblePhotos =
    filter === "all" ? CURATED_PHOTOS : CURATED_PHOTOS.filter((p) => p.category === filter);

  function openLightbox(src: string, alt: string, caption: string) {
    setLightbox({ src, alt, caption });
    dialogRef.current?.showModal();
  }

  return (
    <>
      <section className="bg-light-primary text-light-on-primary py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-tertiary">
            Moments of Excellence · Kokan Mela 2020
          </span>
          <h1 className="font-display text-display-lg text-light-on-primary text-balance">
            Previous Kokan Mela Gallery
          </h1>
          <p className="font-body text-body-lg text-light-on-primary/85 max-w-2xl text-pretty">
            Authentic archival photographs from Kokan Mela 2020 — inauguration ceremonies, community halls, artisanal stalls, youth showcases, and stage awards.
          </p>
        </div>
      </section>

      <section className="bg-light-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap gap-gutter-xs" role="tablist" aria-label="Gallery categories">
            {CATEGORIES.map((cat) => {
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat.id)}
                  className={
                    active
                      ? "px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change"
                      : "px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change"
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {visiblePhotos.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openLightbox(item.src, item.alt, item.caption)}
                className={`${item.spanClass ?? ""} group flex flex-col bg-light-surface rounded-xl overflow-hidden border border-light-outline-variant text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className={
                    item.imgClass ??
                    "w-full h-44 object-cover transition-transform duration-surface-enter group-hover:scale-105"
                  }
                />
                {item.subtitle ? (
                  <div className="p-gutter-md bg-light-surface border-t border-light-outline-variant">
                    <span className="font-label text-label-sm uppercase text-light-secondary">
                      {item.subtitle}
                    </span>
                    <p className="font-title text-title-md text-light-primary">{item.title}</p>
                  </div>
                ) : (
                  <div className="p-gutter-sm bg-light-surface border-t border-light-outline-variant">
                    <p className="font-label text-label-md text-light-primary">{item.title}</p>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light-surface-container-low py-section-lg border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-secondary">
              Complete Event Collection
            </span>
            <h2 className="font-headline text-headline-lg text-light-primary">
              Full Kokan Mela Photo Archive ({ARCHIVE_PHOTOS.length} Photos)
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
              Click any photograph to view it in full resolution.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-gutter-md">
            {ARCHIVE_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openLightbox(photo.src, photo.alt, photo.caption)}
                className="group flex flex-col bg-light-surface rounded-xl overflow-hidden border border-light-outline-variant text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-44 object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                <div className="p-gutter-sm bg-light-surface border-t border-light-outline-variant">
                  <p className="font-label text-label-md text-light-primary">{photo.label}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        id="lightbox-modal"
        className="rounded-xl bg-light-surface text-light-on-surface border border-light-outline-variant p-0 max-w-3xl w-full shadow-2xl"
      >
        <div className="flex items-center justify-between p-gutter-md border-b border-light-outline-variant">
          <p className="font-title text-title-md text-light-primary">{lightbox?.caption}</p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close lightbox"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container text-light-on-surface"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div className="p-gutter-md bg-light-surface-container-low flex items-center justify-center">
          {lightbox && (
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[70vh] w-auto rounded-lg object-contain"
            />
          )}
        </div>
      </dialog>
    </>
  );
}

