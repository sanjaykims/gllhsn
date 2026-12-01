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
          <ol className="mt-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5 border-b border-rule py-5">
                <span className="numeral w-8 shrink-0 text-3xl font-bold leading-none">
                  {i + 1}
                </span>
                <div>
                  <p className="font-myeongjo text-lg font-bold">{s.title}</p>
                  <p className="mt-1 text-[15px] text-ink-2">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <aside aria-labelledby="contact" className="lg:pt-0">
          <div className="bg-wine p-7 text-paper sm:p-8">
            <h2 id="contact" className="font-myeongjo text-xl font-bold">
              문의
            </h2>
            <dl className="mt-5 space-y-3 text-[15px]">
              <div>
                <dt className="text-paper/70">연습 장소</dt>
                <dd>{site.rehearsal.place}</dd>
              </div>
              <div>
                <dt className="text-paper/70">연습 시간</dt>
                <dd>
                  {site.rehearsal.day}, {site.rehearsal.time}
                </dd>
              </div>
              {leader && (
                <div>
                  <dt className="text-paper/70">{leader.role}</dt>
                  <dd>{leader.name}</dd>
                </div>
              )}
              {site.contactEmail && (
                <div>
                  <dt className="text-paper/70">이메일</dt>
                  <dd>
                    <a href={`mailto:${site.contactEmail}`} className="underline underline-offset-4">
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
                className="mt-6 inline-block bg-paper px-5 py-2.5 text-[15px] font-semibold text-wine transition-colors hover:bg-paper-2"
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
