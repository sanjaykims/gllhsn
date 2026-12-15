import type { Metadata } from "next";
import PracticeSongs from "@/components/PracticeSongs";

export const metadata: Metadata = {
  title: "찬양연습",
  description: "내 파트를 선택하고 이번 주일 찬양을 연습하는 곳입니다.",
};

export default function PracticePage() {
  return (
    <>
      <h1 className="sr-only">찬양연습</h1>
      <PracticeSongs />
    </>
  );
}
