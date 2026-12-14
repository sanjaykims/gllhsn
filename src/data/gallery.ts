// Photo gallery. Put images in public/gallery and point `src` at them.
// e.g. public/gallery/2026-summer.jpg -> src: "/gallery/2026-summer.jpg"
export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "fellowship-20261213",
    src: "/media/fellowship-20261213.jpg",
    alt: "커피와 선물이 놓인 긴 탁자 양쪽에 모여 웃고 있는 호산나찬양대 대원들",
    caption: "2026년 12월 13일 · 찬양 후 함께 나누는 시간",
  },
];
