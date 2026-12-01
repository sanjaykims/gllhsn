import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import AudioPlaylist from "@/components/AudioPlaylist";
import { site } from "@/data/site";
import { audioTracks } from "@/data/audio";

export const metadata: Metadata = {
  title: `주간 찬양 | ${site.choirName}`,
};

export default function AudioPage() {
  return (
    <>
      <PageHeader
        title="주간 찬양"
        description="주일 예배에서 드린 찬양입니다. 찬양 목록에서 곡 제목을 누르면 플레이어에 담겨 재생됩니다."
      />
      <div className="mx-auto max-w-6xl px-5">
        {audioTracks.length === 0 ? (
          <EmptyState
            title="아직 올라온 음원이 없습니다"
            description="주일 찬양 음원이 올라오면 이곳에서 들으실 수 있습니다."
          />
        ) : (
          <AudioPlaylist tracks={audioTracks} />
        )}
      </div>
    </>
  );
}
