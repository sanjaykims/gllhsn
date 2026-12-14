import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PracticeSongs from "@/components/PracticeSongs";

export const metadata: Metadata = {
  title: "찬양연습",
  description: "내 파트를 선택하고 이번 주일 찬양을 연습하는 곳입니다.",
};

export default function PracticePage() {
  return (
    <>
      <PageHeader
        title="찬양연습"
        description="내 파트를 먼저 선택하면 그 파트의 연습 영상이 나옵니다. 파트는 이 기기에 기억됩니다."
      />
      <PracticeSongs />
    </>
  );
}
