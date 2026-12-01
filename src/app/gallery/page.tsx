import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import { site } from "@/data/site";
import { gallery } from "@/data/gallery";

export const metadata: Metadata = {
  title: `사진 갤러리 | ${site.choirName}`,
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="사진 갤러리" description="성가대가 함께한 순간들입니다." />
      <div className="mx-auto max-w-6xl px-5">
        {gallery.length === 0 ? (
          <EmptyState
            title="아직 올라온 사진이 없습니다"
            description="행사와 예배 사진이 올라오면 이곳에서 보실 수 있습니다."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {gallery.map((g) => (
              <figure key={g.id}>
                <div className="relative aspect-square overflow-hidden rounded-lg bg-celadon-soft">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                {g.caption && (
                  <figcaption className="mt-1.5 text-sm text-ink-2">{g.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
