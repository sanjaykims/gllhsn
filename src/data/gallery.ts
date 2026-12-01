// Photo gallery. Put images in public/gallery and point `src` at them.
// e.g. public/gallery/2026-summer.jpg -> src: "/gallery/2026-summer.jpg"
export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
};

export const gallery: GalleryItem[] = [
  // No photos yet. Add entries in the format above.
];
