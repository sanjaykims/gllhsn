import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";
import { leadership, parts } from "@/data/members";

export const metadata: Metadata = {
  title: `성가대 소개 | ${site.choirName}`,
};

function LeaderRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
      <dt className="shrink-0 text-base text-ink-2">{label}</dt>
      <dd className="text-right text-lg font-semibold text-ink">{value}</dd>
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

      <div className="mx-auto grid max-w-6xl gap-16 px-5 lg:grid-cols-2">
        <section aria-labelledby="leaders">
          <SectionHeading id="leaders" title="섬기는 사람들" />
          <dl className="mt-6 border-t border-ink">
            {leadership.map((l) => (
              <LeaderRow key={l.role} label={l.role} value={l.name} />
            ))}
          </dl>
        </section>

        <section aria-labelledby="rehearsal">
          <SectionHeading id="rehearsal" title="정기 연습" />
          <dl className="mt-6 border-t border-ink">
            <LeaderRow label="요일" value={site.rehearsal.day} />
            <LeaderRow label="시간" value={site.rehearsal.time} />
            <LeaderRow label="장소" value={site.rehearsal.place} />
          </dl>
        </section>
      </div>

      <section aria-labelledby="parts" className="mx-auto mt-24 max-w-6xl px-5">
        <SectionHeading
          id="parts"
          title="파트 구성"
          description={hasCounts ? `전체 대원 ${totalMembers}명` : "네 파트가 함께 화음을 이룹니다."}
        />
        <ol className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {parts.map((p) => (
            <li key={p.name} className="rounded-xl bg-celadon-soft px-6 py-7">
              <p className="text-2xl font-semibold tracking-[-0.02em]">{p.name}</p>
              {hasCounts && <p className="mt-1 text-sm text-ink-2">{p.count}명</p>}
              {p.leader && <p className="mt-1 text-sm text-ink-2">파트장 {p.leader}</p>}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
