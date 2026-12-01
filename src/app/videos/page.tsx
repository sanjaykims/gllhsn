import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import { site } from "@/data/site";
import { videos } from "@/data/videos";

export const metadata: Metadata = {
  title: `찬양 영상 | ${site.choirName}`,
};

export default function VideosPage() {
  return (
    <>
      <PageHeader title="찬양 영상" description="지난 예배의 찬양 영상을 다시 보실 수 있습니다." />
      <div className="mx-auto max-w-6xl px-5">
        {videos.length === 0 ? (
          <EmptyState
            title="아직 올라온 영상이 없습니다"
            description="예배 찬양 영상이 올라오면 이곳에서 보실 수 있습니다."
          />
        ) : (
          <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {videos.map((v) => (
              <figure key={v.id}>
                <div className="aspect-video w-full bg-paper-2">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube.com/embed/${v.youtubeId}`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <figcaption className="mt-3 border-t border-ink pt-3">
                  <p className="font-myeongjo text-lg font-bold">{v.title}</p>
                  <p className="text-sm text-ink-2">{v.date}</p>
                  {v.description && <p className="mt-1 text-[15px] text-ink-2">{v.description}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
