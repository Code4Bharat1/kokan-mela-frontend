"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { GalleryPhoto } from "@/data/galleryData";

interface LightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const [visible, setVisible] = useState(false);
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const currentPhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) {
      setVisible(false);
      return;
    }

    const frame = requestAnimationFrame(() => setVisible(true));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && activeIndex !== null) {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (event.key === "ArrowLeft" && activeIndex !== null) {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  if (!isOpen || !currentPhoto || activeIndex === null) {
    return null;
  }

  const handlePrev = () => {
    onNavigate((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    onNavigate((activeIndex + 1) % photos.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentPhoto.title ?? "Archival photograph viewer"}
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-navy-blue/95 p-4 sm:p-8 transition-opacity duration-200 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Top bar: counter + close */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute top-5 inset-x-5 sm:top-7 sm:inset-x-8 flex items-center justify-between pointer-events-none"
      >
        <span className="pointer-events-auto font-editorial-sans text-[12px] font-medium uppercase tracking-[0.16em] text-white/85 tabular-nums">
          {activeIndex + 1} / {photos.length}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="pointer-events-auto inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-white/25 text-white hover:bg-white hover:text-navy-blue transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-coastal-cyan"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </div>

      {/* Previous arrow */}
      {photos.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous photograph"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-white/25 text-white hover:bg-white hover:text-navy-blue transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-coastal-cyan"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            chevron_left
          </span>
        </button>
      )}

      {/* Photograph + caption below */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-w-5xl w-full flex flex-col items-center justify-center transition-all duration-200 ease-out ${
          visible ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]"
        }`}
      >
        <div className="relative w-full h-[68vh] sm:h-[74vh]">
          <Image
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            fill
            sizes="90vw"
            className="object-contain"
          />
        </div>

        {(currentPhoto.title || currentPhoto.context) && (
          <div className="w-full max-w-3xl mt-6 flex flex-col gap-1 text-left">
            {currentPhoto.context && (
              <span className="font-editorial-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-coastal-cyan">
                {currentPhoto.context}
              </span>
            )}
            {currentPhoto.title && (
              <p className="font-editorial-serif font-medium text-[22px] text-white leading-snug">
                {currentPhoto.title}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Next arrow */}
      {photos.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next photograph"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-white/25 text-white hover:bg-white hover:text-navy-blue transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-coastal-cyan"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            chevron_right
          </span>
        </button>
      )}
    </div>
  );
}
