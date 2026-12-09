/*
  Gallery content. This is the only file to edit when photos arrive.

  To add a real photo:
  1. Put the image in public/assets/img/gallery/ (about 1600px on the long side,
     compressed), e.g. public/assets/img/gallery/eld-morning-1.jpg
  2. Set `src` to its public path: "/assets/img/gallery/eld-morning-1.jpg"
  3. Fill in `alt` (what is IN the photo) and, if you like, `caption` and `date`.

  While `src` is empty the card shows a styled placeholder.

  This is static editorial content (like the TEAMS list on the home page), not
  API data — see frontend/docs/decisions.md. If photos later come from the
  backend, move this behind frontend/api/client.ts.
*/

export type GalleryCategoryId =
  "eld" | "outreach" | "training" | "conference" | "movie-night" | "dinner";

export type GalleryCategory = {
  id: GalleryCategoryId;
  label: string;
  /** Placeholder tile colour (a tokens.css variable) */
  color: string;
  /** Text colour on top of `color` */
  onColor: string;
};

export type GalleryItem = {
  id: number;
  src: string;
  alt: string;
  title: string;
  caption?: string;
  date?: string;
  category: GalleryCategoryId;
  size: "normal" | "tall" | "wide";
  featured: boolean;
};

// One filter per ELi event, matching the team's media folders.
export const GALLERY_CATEGORIES: GalleryCategory[] = [
  { id: "eld", label: "Engineering Ladies Day", color: "var(--pink)", onColor: "var(--paper)" },
  { id: "outreach", label: "Pad Outreach", color: "var(--teal)", onColor: "var(--ink)" },
  { id: "training", label: "Training", color: "var(--purple)", onColor: "var(--paper)" },
  { id: "conference", label: "Tech Conference", color: "var(--orange)", onColor: "var(--ink)" },
  { id: "movie-night", label: "Movie Night", color: "var(--peri)", onColor: "var(--ink)" },
  { id: "dinner", label: "Dinner", color: "var(--yellow)", onColor: "var(--ink)" },
];

// All placeholders for now; the team is sourcing photos together.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    src: "",
    alt: "",
    title: "Engineering Ladies Day: morning session",
    category: "eld",
    size: "wide",
    featured: true,
  },
  {
    id: 2,
    src: "",
    alt: "",
    title: "Engineering Ladies Day",
    category: "eld",
    size: "normal",
    featured: false,
  },
  {
    id: 3,
    src: "",
    alt: "",
    title: "Secondary school pad outreach",
    category: "outreach",
    size: "normal",
    featured: true,
  },
  {
    id: 4,
    src: "",
    alt: "",
    title: "Secondary school pad outreach",
    category: "outreach",
    size: "tall",
    featured: false,
  },
  {
    id: 5,
    src: "",
    alt: "",
    title: "Training session",
    category: "training",
    size: "normal",
    featured: false,
  },
  {
    id: 6,
    src: "",
    alt: "",
    title: "Training session",
    category: "training",
    size: "wide",
    featured: false,
  },
  {
    id: 7,
    src: "",
    alt: "",
    title: "Tech conference",
    category: "conference",
    size: "normal",
    featured: true,
  },
  {
    id: 8,
    src: "",
    alt: "",
    title: "Tech conference",
    category: "conference",
    size: "normal",
    featured: false,
  },
  {
    id: 9,
    src: "",
    alt: "",
    title: "Movie night",
    category: "movie-night",
    size: "normal",
    featured: false,
  },
  {
    id: 10,
    src: "",
    alt: "",
    title: "Networking dinner",
    category: "dinner",
    size: "normal",
    featured: false,
  },
];

export function getCategory(id: GalleryCategoryId): GalleryCategory {
  // Every item's category is typed, so this lookup always succeeds.
  return GALLERY_CATEGORIES.find((category) => category.id === id) ?? GALLERY_CATEGORIES[0];
}
