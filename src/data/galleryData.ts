export type ArchiveCategory = "all" | "inauguration" | "stage" | "stalls" | "youth";

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category: Exclude<ArchiveCategory, "all">;
  title?: string;
  context?: string;
}

export interface MosaicPhoto extends GalleryPhoto {
  title: string;
  context: string;
  slot: "dominant" | "stack-1" | "stack-2" | "wide" | "row";
}

export const MOSAIC_PHOTOS: MosaicPhoto[] = [
  {
    id: "audience-packed",
    src: "/images/mela_audience_packed.jpg",
    alt: "Packed community auditorium during the Kokan Mela 2020 evening programme",
    category: "stage",
    title: "Packed Community Auditorium",
    context: "Evening Cultural Session · Full House",
    slot: "dominant",
  },
  {
    id: "ribbon-cutting",
    src: "/images/mela_ribbon_cutting.jpg",
    alt: "Community elders and dignitaries cutting the inaugural ribbon at Kokan Mela 2020",
    category: "inauguration",
    title: "Inaugural Ribbon Cutting",
    context: "Opening Ceremony · Main Entrance",
    slot: "stack-1",
  },
  {
    id: "hall-overhead",
    src: "/images/mela_hall_overhead.jpg",
    alt: "Overhead view of the Kokan Mela 2020 exhibition hall and community pavilions",
    category: "stalls",
    title: "Exhibition Hall Overview",
    context: "Main Pavilion · Saboo Siddik Ground",
    slot: "stack-2",
  },
  {
    id: "award-felicitation",
    src: "/images/mela_award_felicitation.jpg",
    alt: "Dignitaries and community elders gathered for honours on the Kokan Mela 2020 stage",
    category: "stage",
    title: "Community Honours & Felicitations",
    context: "Felicitation Ceremony · Main Stage",
    slot: "wide",
  },
  {
    id: "martial-arts",
    src: "/images/mela_martial_arts.jpg",
    alt: "Youth martial arts and cultural demonstration on the Kokan Mela stage",
    category: "youth",
    title: "Youth Stage Showcase",
    context: "Cultural Performance · Youth Wing",
    slot: "row",
  },
  {
    id: "stalls-textiles",
    src: "/images/mela_stalls_textiles.jpg",
    alt: "Families browsing artisanal textiles and regional craft stalls at Kokan Mela 2020",
    category: "stalls",
    title: "Artisanal Stalls",
    context: "Konkan Crafts & Textiles Bazaar",
    slot: "row",
  },
  {
    id: "vip-tour",
    src: "/images/mela_vip_tour.jpg",
    alt: "Foundation leadership and guests touring the exhibition pavilions",
    category: "inauguration",
    title: "Pavilion Tour",
    context: "Leadership Walkthrough · Day One",
    slot: "row",
  },
  {
    id: "tech-booth",
    src: "/images/mela_tech_booth.jpg",
    alt: "Community banking and technology pavilion desk at Kokan Mela 2020",
    category: "stalls",
    title: "Enterprise & Banking Desk",
    context: "Community Services · Exhibition Hall",
    slot: "row",
  },
];

export const CATEGORY_DEFINITIONS: { id: ArchiveCategory; label: string }[] = [
  { id: "all", label: "All Moments" },
  { id: "inauguration", label: "Inauguration" },
  { id: "stage", label: "Stage & Awards" },
  { id: "stalls", label: "Stalls & Exhibits" },
  { id: "youth", label: "Youth & Culture" },
];

/**
 * Category distribution across the 49 archival photographs:
 * - Inauguration: 10
 * - Stage & Awards: 14
 * - Stalls & Exhibits: 13
 * - Youth & Culture: 12
 */
const ARCHIVE_CATEGORY_MAP: Exclude<ArchiveCategory, "all">[] = [
  "inauguration", "inauguration", "inauguration", "inauguration", "inauguration",
  "inauguration", "inauguration", "inauguration", "inauguration", "inauguration",
  "stage", "stage", "stage", "stage", "stage", "stage", "stage",
  "stage", "stage", "stage", "stage", "stage", "stage", "stage",
  "stalls", "stalls", "stalls", "stalls", "stalls", "stalls", "stalls",
  "stalls", "stalls", "stalls", "stalls", "stalls", "stalls",
  "youth", "youth", "youth", "youth", "youth", "youth",
  "youth", "youth", "youth", "youth", "youth", "youth",
];

const CATEGORY_ALT_CONTEXT: Record<Exclude<ArchiveCategory, "all">, string> = {
  inauguration: "Kokan Mela 2020 inauguration ceremony photograph",
  stage: "Kokan Mela 2020 main stage and community awards photograph",
  stalls: "Kokan Mela 2020 exhibition stalls and community pavilions photograph",
  youth: "Kokan Mela 2020 youth and cultural showcase photograph",
};

export const ARCHIVE_PHOTOS: GalleryPhoto[] = Array.from({ length: 49 }, (_, index) => {
  const num = String(index + 1).padStart(2, "0");
  const category = ARCHIVE_CATEGORY_MAP[index];
  return {
    id: `kokan-mela-2020-${num}`,
    src: `/images/archive/kokan-mela-${num}.jpg`,
    alt: CATEGORY_ALT_CONTEXT[category],
    category,
  };
});
