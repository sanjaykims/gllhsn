import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import { site } from "@/data/site";
import { notices } from "@/data/notices";

export const metadata: Metadata = {
  title: `공지사항 | ${site.choirName}`,
};

export default function NoticesPage() {
  return (
    <>
      <PageHeader title="공지사항" />
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
        {notices.length === 0 ? (
          <EmptyState
            title="새 공지가 없습니다"
            description="성가대 일정과 소식이 생기면 이곳에 올라옵니다."
          />
        ) : (
          <div className="rule-double pt-2">
            {notices.map((n) => (
              <details key={n.id} className="group border-b border-rule">
                <summary className="flex cursor-pointer list-none items-baseline gap-3 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="shrink-0 text-sm font-semibold text-wine">{n.category}</span>
                  <span className="font-myeongjo text-[17px] font-semibold group-hover:text-wine">
                    {n.title}
                  </span>
                  <span aria-hidden className="leader" />
                  <span className="shrink-0 text-sm tabular-nums text-ink-2">{n.date}</span>
                </summary>
                <p className="whitespace-pre-line pb-6 pl-0 text-[15px] leading-relaxed text-ink-2 sm:pl-12">
                  {n.body}
                </p>
              </details>
            ))}
          </div>
        )}
        </div>
      </div>
    </>
  );
}
