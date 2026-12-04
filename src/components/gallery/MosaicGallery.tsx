"use client";

import Image from "next/image";
import type { GalleryPhoto, MosaicPhoto } from "@/data/galleryData";

interface MosaicGalleryProps {
  photos: MosaicPhoto[];
  onSelectPhoto: (photos: GalleryPhoto[], index: number) => void;
}

interface MosaicFigureProps {
  photo: MosaicPhoto;
  aspectClass: string;
  sizes: string;
  titleSize?: "large" | "default";
  onClick: () => void;
}

function MosaicFigure({
  photo,
  aspectClass,
  sizes,
  titleSize = "default",
  onClick,
}: MosaicFigureProps) {
  return (
    <figure className="m-0">
      <button
        type="button"
        onClick={onClick}
        className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-blue"
      >
        <div
          className={`relative w-full ${aspectClass} overflow-hidden rounded-[4px] bg-soft-background`}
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
            className="absolute inset-0 bg-navy-blue/15 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
        </div>

        <figcaption className="mt-8 flex flex-col gap-1.5">
          <span className="font-editorial-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-coastal-cyan transition-colors duration-200 group-hover:text-navy-blue">
            {photo.context}
          </span>
          <span
            className={
              titleSize === "large"
                ? "font-editorial-serif font-medium text-[24px] lg:text-[28px] leading-[1.2] text-navy-blue"
                : "font-editorial-serif font-medium text-[20px] lg:text-[22px] leading-[1.25] text-navy-blue"
            }
          >
            {photo.title}
          </span>
        </figcaption>
      </button>
    </figure>
  );
}

export function MosaicGallery({ photos, onSelectPhoto }: MosaicGalleryProps) {
  const dominant = photos[0];
  const stackTop = photos[1];
  const stackBottom = photos[2];
  const wideBand = photos[3];
  const bottomRow = photos.slice(4, 8);

  return (
    <section
      id="curated-mosaic"
      aria-labelledby="mosaic-heading"
      className="bg-white py-14 md:py-20 lg:py-[160px]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Heading with oversized 2020 typographic watermark */}
        <div className="relative grid grid-cols-12 gap-6 mb-12 lg:mb-16">
          <span
            aria-hidden="true"
            className="font-editorial-serif font-bold text-[120px] sm:text-[170px] lg:text-[220px] leading-none text-navy-blue/[0.08] select-none pointer-events-none absolute -top-8 lg:-top-14 left-0"
          >
            2020
          </span>
          <div className="relative z-10 col-span-12 lg:col-span-8 flex flex-col gap-3">
            <span className="font-editorial-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-coastal-cyan">
              Curated Editorial Selection
            </span>
            <h2
              id="mosaic-heading"
              className="font-editorial-serif font-medium text-[36px] md:text-[48px] lg:text-[56px] leading-[1.08] tracking-[-0.015em] text-navy-blue text-balance"
            >
              Signature Moments of Kokan Mela 2020
            </h2>
          </div>
        </div>

        {/* Row 1: 7-col dominant frame + 5-col stacked pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-6 items-start">
          {dominant && (
            <div className="md:col-span-2 lg:col-span-7">
              <MosaicFigure
                photo={dominant}
                aspectClass="aspect-[4/5] md:aspect-[4/3] lg:aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 58vw"
                titleSize="large"
                onClick={() => onSelectPhoto(photos, 0)}
              />
            </div>
          )}

          <div className="md:col-span-2 lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-12">
            {stackTop && (
              <MosaicFigure
                photo={stackTop}
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                onClick={() => onSelectPhoto(photos, 1)}
              />
            )}
            {stackBottom && (
              <MosaicFigure
                photo={stackBottom}
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                onClick={() => onSelectPhoto(photos, 2)}
              />
            )}
          </div>
        </div>

        {/* Row 2: Wide 12-col cinematic letterbox band (48px gap above) */}
        {wideBand && (
          <div className="mt-12 grid grid-cols-12 gap-6">
            <div className="col-span-12">
              <MosaicFigure
                photo={wideBand}
                aspectClass="aspect-[16/9] md:aspect-[21/9]"
                sizes="100vw"
                titleSize="large"
                onClick={() => onSelectPhoto(photos, 3)}
              />
            </div>
          </div>
        )}

        {/* Row 3: 4 smaller frames at 3-col each (48px gap above) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {bottomRow.map((photo, idx) => (
            <div key={photo.id} className="lg:col-span-3">
              <MosaicFigure
                photo={photo}
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                onClick={() => onSelectPhoto(photos, 4 + idx)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
