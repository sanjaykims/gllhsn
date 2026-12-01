import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Slide from "@/components/Slide";
import EmptyState from "@/components/EmptyState";
import { site } from "@/data/site";
import { gallery } from "@/data/gallery";
import { chunk } from "@/lib/chunk";

export const metadata: Metadata = {
  title: `사진 갤러리 | ${site.choirName}`,
};

/** Six photos per slide. */
export default function GalleryPage() {
  return (
    <>
      <PageHeader title="사진 갤러리" description="성가대가 함께한 순간들입니다.">
        {gallery.length === 0 && (
          <EmptyState title="아직 올라온 사진이 없습니다" description="행사와 예배 사진이 올라오면 이곳에서 보실 수 있습니다." />
        )}
      </PageHeader>
      {chunk(gallery, 6).map((group, g) => (
        <Slide key={g} aria-label={`사진 ${g + 1}`}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {group.map((p) => (
              <figure key={p.id}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-mist sm:aspect-square">
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 50vw, 33vw" className="object-cover" />
                </div>
                {p.caption && <figcaption className="mt-1.5 text-sm text-ink-2">{p.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </Slide>
      ))}
    </>
  );
}
