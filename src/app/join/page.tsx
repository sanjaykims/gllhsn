import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";
import { leadership } from "@/data/members";

export const metadata: Metadata = {
  title: `새가족 안내 | ${site.choirName}`,
};

const steps = [
  {
    title: "문의하기",
    desc: "연습 시간에 직접 오시거나 성가대장님께 말씀해 주시면 자세히 안내해 드립니다.",
  },
  {
    title: "정기 연습 참관",
    desc: `${site.rehearsal.day} ${site.rehearsal.time}, ${site.rehearsal.place}에서 진행되는 정기 연습에 편하게 오셔서 함께해 보세요.`,
  },
  {
    title: "파트 배정",
    desc: "지휘자님과 상담 후 소프라노·알토·테너·베이스 중 파트를 배정받습니다.",
  },
  {
    title: "함께 찬양하기",
    desc: `${site.service} 찬양으로 함께 섬기게 됩니다.`,
  },
];

export default function JoinPage() {
  const leader = leadership.find((l) => l.role === "성가대장");
  const hasContact = site.contactEmail || site.kakaoChannel;

  return (
    <>
      <PageHeader
        title="새가족 안내"
        description={`노래를 사랑하고 찬양으로 하나님께 영광 돌리고 싶은 ${site.churchName} 성도님이라면 누구나 ${site.choirName}에 함께하실 수 있습니다.`}
      />

      <div className="mx-auto grid max-w-6xl gap-16 px-5 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="steps">
          <SectionHeading id="steps" title="함께하는 순서" />
          <ol className="mt-6 border-t border-ink">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5 border-b border-line py-6">
                <span className="num flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stole text-base font-semibold text-canvas">
                  {i + 1}
                </span>
                <div>
                  <p className="text-lg font-semibold">{s.title}</p>
                  <p className="mt-1 text-base text-ink-2">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <aside aria-labelledby="contact" className="lg:pt-0">
          <div className="rounded-2xl bg-celadon-soft p-7 text-ink sm:p-8 lg:sticky lg:top-24">
            <h2 id="contact" className="text-xl font-semibold">
              문의
            </h2>
            <dl className="mt-5 space-y-3 text-base">
              <div>
                <dt className="text-ink-2">연습 장소</dt>
                <dd className="font-medium">{site.rehearsal.place}</dd>
              </div>
              <div>
                <dt className="text-ink-2">연습 시간</dt>
                <dd className="font-medium">
                  {site.rehearsal.day}, {site.rehearsal.time}
                </dd>
              </div>
              {leader && (
                <div>
                  <dt className="text-ink-2">{leader.role}</dt>
                  <dd className="font-medium">{leader.name}</dd>
                </div>
              )}
              {site.contactEmail && (
                <div>
                  <dt className="text-ink-2">이메일</dt>
                  <dd className="font-medium">
                    <a href={`mailto:${site.contactEmail}`} className="underline underline-offset-4 text-stole">
                      {site.contactEmail}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            {hasContact && site.kakaoChannel && (
              <a
                href={site.kakaoChannel}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-12 items-center rounded-md bg-stole px-6 text-base font-semibold text-canvas transition-colors hover:bg-stole-deep"
              >
                카카오톡으로 문의하기
              </a>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
