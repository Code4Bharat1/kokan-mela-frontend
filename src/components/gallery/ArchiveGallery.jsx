"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CATEGORY_DEFINITIONS } from "@/data/galleryData";

const INITIAL_BATCH_SIZE = 12;
const BATCH_INCREMENT = 12;

function getTileLayout(index) {
  const pos = index % 12;

  if (pos === 0) {
    return {
      spanClass: "col-span-2 md:col-span-2 lg:col-span-6",
      aspectClass: "aspect-[16/10]",
      sizes: "(max-width: 1024px) 100vw, 50vw",
    };
  }
  if (pos === 1 || pos === 2) {
    return {
      spanClass: "col-span-1 md:col-span-1 lg:col-span-3",
      aspectClass: "aspect-[4/3] lg:aspect-[4/5]",
      sizes: "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw",
    };
  }
  if (pos === 8) {
    return {
      spanClass: "col-span-2 md:col-span-2 lg:col-span-6",
      aspectClass: "aspect-[16/10]",
      sizes: "(max-width: 1024px) 100vw, 50vw",
    };
  }
  if (pos === 7 || pos === 9) {
    return {
      spanClass: "col-span-1 md:col-span-1 lg:col-span-3",
      aspectClass: "aspect-[4/3] lg:aspect-[4/5]",
      sizes: "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw",
    };
  }
  if (pos === 10 || pos === 11) {
    return {
      spanClass: "col-span-1 md:col-span-1 lg:col-span-6",
      aspectClass: "aspect-[4/3] lg:aspect-[16/10]",
      sizes: "(max-width: 1024px) 50vw, 50vw",
    };
  }

  return {
    spanClass: "col-span-1 md:col-span-1 lg:col-span-3",
    aspectClass: "aspect-[4/3]",
    sizes: "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw",
  };
}

export function ArchiveGallery({ photos, onSelectPhoto }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH_SIZE);

  const categoryCounts = useMemo(() => {
    const counts = {
      all: photos.length,
      inauguration: 0,
      stage: 0,
      stalls: 0,
      youth: 0,
    };
    for (const photo of photos) {
      counts[photo.category] += 1;
    }
    return counts;
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === "all") return photos;
    return photos.filter((photo) => photo.category === activeCategory);
  }, [photos, activeCategory]);

  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredPhotos.length - visiblePhotos.length);

  function handleSelectCategory(category) {
    setActiveCategory(category);
    setVisibleCount(INITIAL_BATCH_SIZE);
  }

  function handleRevealMore() {
    setVisibleCount((prev) => Math.min(prev + BATCH_INCREMENT, filteredPhotos.length));
  }

  return (
    <section
      id="photo-archive"
      aria-labelledby="archive-heading"
      className="bg-white py-14 md:py-20 lg:py-[160px]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col gap-10">
        {/* Editorial Exhibition Header */}
        <div className="grid grid-cols-12 gap-6 items-end border-b border-navy-blue/10 pb-8">
          <ScrollReveal direction="left" className="col-span-12 lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-coastal-cyan" aria-hidden="true" />
              <span className="font-body text-[12px] font-semibold uppercase tracking-[0.18em] text-deep-teal">
                Complete Photographic Record
              </span>
            </div>
            <h2
              id="archive-heading"
              className="font-display font-semibold text-[40px] md:text-[54px] lg:text-[64px] leading-[1.04] tracking-[-0.02em] text-navy-blue text-balance"
            >
              The <span className="font-body font-bold tabular-nums tracking-tight">2020</span>{" "}
              <span className="font-semibold text-deep-teal">Collection</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={80} className="col-span-12 lg:col-span-5 flex flex-col gap-2 lg:items-end lg:text-right">
            <p className="font-body text-[15px] leading-[1.6] text-navy-blue/70 max-w-[40ch]">
              Every frame from Saboo Siddik College Ground — filter by chapter or select any photograph to inspect full-screen.
            </p>
            <p className="font-body text-[12px] font-semibold uppercase tracking-[0.14em] text-coastal-cyan tabular-nums">
              Showing {visiblePhotos.length} of {filteredPhotos.length} frames
            </p>
          </ScrollReveal>
        </div>

        {/* Sticky Chapter Filter Bar — docked flush below SiteHeader (h-16 + 1px border = 65px) */}
        <div className="sticky top-[65px] z-30 -mx-6 px-6 lg:-mx-8 lg:px-8 py-3 bg-white border-b border-navy-blue/15 shadow-[0_6px_18px_-10px_rgba(47,49,146,0.16)] flex items-center justify-between gap-6">
          <div
            role="tablist"
            aria-label="Filter archive by category"
            className="flex flex-nowrap items-center gap-2 overflow-x-auto py-0.5"
          >
            {CATEGORY_DEFINITIONS.map((category, idx) => {
              const isSelected = activeCategory === category.id;
              const count = categoryCounts[category.id];
              const chapterNum = String(idx + 1).padStart(2, "0");
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(category.id)}
                  className={
                    isSelected
                      ? "shrink-0 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[4px] bg-navy-blue text-white font-body text-[13px] font-semibold tracking-[0.02em] border-b-2 border-coastal-cyan transition-all duration-150"
                      : "shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-soft-background text-navy-blue/80 font-body text-[13px] font-medium tracking-[0.02em] hover:bg-light-primary-container/60 hover:text-navy-blue transition-all duration-150"
                  }
                >
                  <span
                    className={
                      isSelected
                        ? "text-[11px] font-bold text-coastal-cyan tabular-nums"
                        : "text-[11px] font-semibold text-navy-blue/40 tabular-nums"
                    }
                  >
                    {chapterNum}
                  </span>
                  <span>{category.label}</span>
                  <span
                    className={
                      isSelected
                        ? "text-[11px] font-semibold text-white/75 tabular-nums"
                        : "text-[11px] text-navy-blue/45 tabular-nums"
                    }
                  >
                    · {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-column editorial magazine grid */}
        <div
          key={activeCategory}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-4 sm:gap-6 animate-[fadeIn_250ms_ease-out]"
        >
          {visiblePhotos.map((photo, index) => {
            const { spanClass, aspectClass, sizes } = getTileLayout(index);
            return (
              <figure key={photo.id} className={`m-0 ${spanClass}`}>
                <button
                  type="button"
                  onClick={() => onSelectPhoto(filteredPhotos, index)}
                  aria-label={`Open ${photo.alt}`}
                  className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-blue"
                >
                  <div
                    className={`relative w-full ${aspectClass} overflow-hidden rounded-[4px] bg-soft-background ring-1 ring-navy-blue/10`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={sizes}
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-navy-blue/25 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-[2px] bg-navy-blue/90 text-coastal-cyan font-body text-[11px] font-semibold uppercase tracking-[0.12em] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
                    >
                      View
                    </span>
                  </div>

                  {photo.title && (
                    <figcaption className="mt-4 flex flex-col gap-1">
                      {photo.context && (
                        <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-coastal-cyan transition-colors duration-200 group-hover:text-navy-blue">
                          {photo.context}
                        </span>
                      )}
                      <span className="font-display font-semibold text-[20px] leading-[1.25] text-navy-blue">
                        {photo.title}
                      </span>
                    </figcaption>
                  )}
                </button>
              </figure>
            );
          })}
        </div>

        {/* Batch Reveal Control */}
        <div className="flex flex-col items-center gap-3 pt-6 border-t border-navy-blue/10">
          <p className="font-body text-[13px] text-navy-blue/65 tabular-nums">
            Showing {visiblePhotos.length} of {filteredPhotos.length} photographs
          </p>

          {remainingCount > 0 && (
            <button
              type="button"
              onClick={handleRevealMore}
              style={{ "--wipe-color": "#2F3192" }}
              className="btn-wipe group inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border border-navy-blue/25 bg-white text-navy-blue font-label text-[14px] font-semibold transition-[color,border-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:text-white hover:border-navy-blue hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(47,49,146,0.16)] active:translate-y-0 active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-blue"
            >
              <span>
                {visibleCount === INITIAL_BATCH_SIZE && activeCategory === "all"
                  ? "View full archive"
                  : `Load ${Math.min(BATCH_INCREMENT, remainingCount)} more`}
              </span>
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-y-0.5"
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
