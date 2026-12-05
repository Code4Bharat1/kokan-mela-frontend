"use client";

import { useCallback, useState } from "react";
import { ArchiveGallery } from "@/components/gallery/ArchiveGallery";
import { ClosingCTA } from "@/components/gallery/ClosingCTA";
import { Lightbox } from "@/components/gallery/Lightbox";
import { MelaHero } from "@/components/gallery/MelaHero";
import { MosaicGallery } from "@/components/gallery/MosaicGallery";
import { PullQuote } from "@/components/gallery/PullQuote";
import { ARCHIVE_PHOTOS, MOSAIC_PHOTOS } from "@/data/galleryData";

export default function GalleryPage() {
  const [lightboxPhotos, setLightboxPhotos] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = useCallback((photos, index) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <>
      <MelaHero />
      <MosaicGallery photos={MOSAIC_PHOTOS} onSelectPhoto={openLightbox} />
      <PullQuote />
      <ArchiveGallery photos={ARCHIVE_PHOTOS} onSelectPhoto={openLightbox} />
      <ClosingCTA />
      <Lightbox
        photos={lightboxPhotos}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
