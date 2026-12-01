import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Slide from "@/components/Slide";
import { site } from "@/data/site";
import { leadership, parts } from "@/data/members";

export const metadata: Metadata = {
  title: `성가대 소개 | ${site.choirName}`,
};

function Row({ label, value, dark = false }: { label: string; value: string; dark?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-6 border-b py-5 ${dark ? "border-canvas/25" : "border-line"}`}>
      <dt className={`shrink-0 text-base ${dark ? "text-canvas/75" : "text-ink-2"}`}>{label}</dt>
      <dd className="text-right text-xl font-semibold">{value}</dd>
    </div>
  );
}

export default function AboutPage() {
  const totalMembers = parts.reduce((sum, p) => sum + p.count, 0);
  const hasCounts = totalMembers > 0;

  return (
    <>
      <PageHeader
        title="성가대 소개"
        description={`${site.choirName}는 ${site.churchName} ${site.service}에서 찬양으로 섬기는 성가대입니다.`}
      />

      <Slide split aria-labelledby="leaders">
        <h2 id="leaders" className="t-title">
          섬기는 사람들
        </h2>
        <dl className="mt-8 max-w-2xl border-t border-ink lg:mt-0">
          {leadership.map((l) => (
            <Row key={l.role} label={l.role} value={l.name} />
          ))}
        </dl>
      </Slide>

      <Slide split tone="ink" aria-labelledby="rehearsal">
        <h2 id="rehearsal" className="t-title">
          정기 연습
        </h2>
        <dl className="mt-8 max-w-2xl border-t border-canvas/40 lg:mt-0">
          <Row dark label="요일" value={site.rehearsal.day} />
          <Row dark label="시간" value={site.rehearsal.time} />
          <Row dark label="장소" value={site.rehearsal.place} />
        </dl>
      </Slide>

      <Slide split tone="stole" aria-labelledby="parts">
        <div>
          <h2 id="parts" className="t-title">
            파트 구성
          </h2>
          <p className="t-lead mt-4 text-canvas/85">
            {hasCounts ? `전체 대원 ${totalMembers}명` : "네 파트가 함께 화음을 이룹니다."}
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:mt-0 lg:grid-cols-2">
          {parts.map((p) => (
            <li key={p.name} className="border-t border-canvas/40 pt-4">
              <p className="t-section">{p.name}</p>
              {hasCounts && <p className="num mt-1 text-canvas/80">{p.count}명</p>}
            </li>
          ))}
        </ul>
      </Slide>
    </>
  );
}
