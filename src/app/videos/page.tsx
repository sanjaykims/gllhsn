import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Slide from "@/components/Slide";
import EmptyState from "@/components/EmptyState";
import { site } from "@/data/site";
import { videos } from "@/data/videos";

export const metadata: Metadata = {
  title: `찬양 영상 | ${site.choirName}`,
};

/** One video per slide. */
export default function VideosPage() {
  return (
    <>
      <PageHeader title="찬양 영상" description="지난 예배의 찬양 영상을 다시 보실 수 있습니다.">
        {videos.length === 0 && (
          <EmptyState title="아직 올라온 영상이 없습니다" description="예배 찬양 영상이 올라오면 이곳에서 보실 수 있습니다." />
        )}
      </PageHeader>
      {videos.map((v, i) => (
        <Slide key={v.id} tone={i % 2 ? "paper" : "ink"} aria-label={v.title}>
          <div className="mx-auto aspect-video w-full max-w-4xl overflow-hidden rounded-md bg-mist">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${v.youtubeId}`}
              title={v.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="mx-auto mt-5 w-full max-w-4xl">
            <p className="t-section">{v.title}</p>
            <p className={`num mt-1 text-sm ${i % 2 ? "text-ink-2" : "text-canvas/75"}`}>{v.date}</p>
            {v.description && <p className={`mt-2 text-base ${i % 2 ? "text-ink-2" : "text-canvas/80"}`}>{v.description}</p>}
          </div>
        </Slide>
      ))}
    </>
  );
}
