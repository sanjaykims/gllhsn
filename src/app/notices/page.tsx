import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Slide from "@/components/Slide";
import EmptyState from "@/components/EmptyState";
import { site } from "@/data/site";
import { notices } from "@/data/notices";
import { chunk } from "@/lib/chunk";

export const metadata: Metadata = {
  title: `공지사항 | ${site.choirName}`,
};

export default function NoticesPage() {
  return (
    <>
      <PageHeader title="공지사항" description="성가대 일정과 소식을 알려 드립니다.">
        {notices.length === 0 && (
          <EmptyState title="새 공지가 없습니다" description="성가대 일정과 소식이 생기면 이곳에 올라옵니다." />
        )}
      </PageHeader>
      {chunk(notices, 4).map((group, g) => (
        <Slide key={g} tone={g % 2 ? "mist" : "paper"} aria-label={`공지 ${g + 1}`}>
          <div className="max-w-3xl border-t border-ink">
            {group.map((n) => (
              <details key={n.id} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-baseline gap-3 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="shrink-0 text-sm font-semibold text-stole">{n.category}</span>
                  <span className="text-lg font-semibold">{n.title}</span>
                  <span className="ml-auto shrink-0 text-sm tabular-nums text-ink-2">{n.date}</span>
                  <span aria-hidden className="shrink-0 text-lg leading-none text-ink-2 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="whitespace-pre-line pb-5 text-base leading-relaxed text-ink-2 sm:pl-12">{n.body}</p>
              </details>
            ))}
          </div>
        </Slide>
      ))}
    </>
  );
}
