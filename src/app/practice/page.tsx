import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Slide from "@/components/Slide";
import PartPractice from "@/components/PartPractice";
import EmptyState from "@/components/EmptyState";
import { currentPracticeSong, practiceSongs } from "@/data/practice";

export const metadata: Metadata = {
  title: "찬양연습",
  description: "내 파트를 선택하고 이번 주일 찬양을 연습하는 곳입니다.",
};

export default function PracticePage() {
  const current = currentPracticeSong();
  const past = practiceSongs.filter((s) => s !== current);
  return (
    <>
      <PageHeader
        title="찬양연습"
        description="내 파트를 먼저 선택하면 그 파트의 연습 영상이 나옵니다. 파트는 이 기기에 기억됩니다."
      />
      <Slide aria-label="이번 주일 연습곡">
        {current ? (
          <PartPractice song={current} />
        ) : (
          <EmptyState
            title="아직 연습곡이 올라오지 않았어요"
            description="지휘자님이 공유해 주시면 이곳에 올라옵니다."
          />
        )}
      </Slide>
      {past.map((song) => (
        <Slide key={song.serviceDate} aria-label={`지난 연습곡 ${song.title}`}>
          <p className="t-label text-ink-2">지난 연습곡</p>
          <div className="mt-3">
            <PartPractice song={song} />
          </div>
        </Slide>
      ))}
    </>
  );
}
