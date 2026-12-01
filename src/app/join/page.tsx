import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Slide from "@/components/Slide";
import { site } from "@/data/site";
import { leadership } from "@/data/members";

export const metadata: Metadata = {
  title: `새가족 안내 | ${site.choirName}`,
};

const steps = [
  {
    title: "문의하기",
    desc: "연습 시간에 오시거나 성가대장님께 말씀해 주세요.",
  },
  {
    title: "정기 연습 참관",
    desc: `${site.rehearsal.day}, ${site.rehearsal.place}에서 함께해 보세요.`,
  },
  {
    title: "파트 배정",
    desc: "지휘자님과 상담 후 파트를 정합니다.",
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

      <Slide split aria-labelledby="steps">
        <h2 id="steps" className="t-title">
          함께하는 순서
        </h2>
        <ol className="mt-4 max-w-2xl border-t border-ink sm:mt-6 lg:mt-0">
          {steps.map((s, i) => (
            <li key={s.title} className="flex items-baseline gap-4 border-b border-line py-3 sm:py-4">
              <span className="num w-6 shrink-0 font-serif text-2xl font-semibold text-stole">{i + 1}</span>
              <div>
                <p className="text-lg font-semibold">{s.title}</p>
                <p className="mt-0.5 text-base text-ink-2">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </Slide>

      <Slide split tone="stole" aria-labelledby="contact">
        <h2 id="contact" className="t-title">
          문의
        </h2>
        <dl className="mt-8 max-w-2xl border-t border-canvas/40 lg:mt-0">
          <ContactRow label="연습 장소" value={site.rehearsal.place} />
          <ContactRow label="연습 시간" value={`${site.rehearsal.day}, ${site.rehearsal.time}`} />
          {leader && <ContactRow label={leader.role} value={leader.name} />}
          {site.contactEmail && (
            <ContactRow
              label="이메일"
              value={
                <a href={`mailto:${site.contactEmail}`} className="underline decoration-canvas/60 underline-offset-4">
                  {site.contactEmail}
                </a>
              }
            />
          )}
        </dl>
        {hasContact && site.kakaoChannel && (
          <div>
            <a
              href={site.kakaoChannel}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-canvas px-7 text-base font-semibold text-stole transition-colors hover:bg-mist"
            >
              카카오톡으로 문의하기
            </a>
          </div>
        )}
      </Slide>
    </>
  );
}

function ContactRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] items-baseline gap-4 border-b border-canvas/25 py-4">
      <dt className="text-base text-canvas/75">{label}</dt>
      <dd className="text-lg font-semibold">{value}</dd>
    </div>
  );
}
