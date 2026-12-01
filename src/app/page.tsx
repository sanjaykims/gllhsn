import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ChoirFilm from "@/components/ChoirFilm";
import SoundCloudPlayer from "@/components/SoundCloudPlayer";
import { site } from "@/data/site";
import { notices } from "@/data/notices";
import { audioTracks } from "@/data/audio";
import { parts } from "@/data/members";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Home() {
  const recentNotices = notices.slice(0, 3);
  const latestTrack = audioTracks[0];

  const schedule = [
    { label: "예배", value: site.service },
    { label: "정기 연습", value: site.rehearsal.day },
    { label: "연습 시간", value: site.rehearsal.time },
    { label: "연습 장소", value: site.rehearsal.place },
  ];

  return (
    <>
      {/* The thesis: the name, then the whole choir singing. */}
      <section className="bg-night text-canvas">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pb-10 pt-14 sm:pt-16 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <p className="rise t-label text-canvas/70">
              {site.churchName} · {site.service}
            </p>
            <h1 className="rise t-display mt-3" style={delay(100)}>
              {site.choirName}
            </h1>
          </div>
          <div className="rise flex flex-col gap-6 lg:items-end lg:text-right" style={delay(220)}>
            <blockquote>
              <p className="scripture text-xl leading-relaxed text-canvas">{site.tagline}</p>
              <footer className="mt-1 text-[13px] text-canvas/60">{site.verseRef}</footer>
            </blockquote>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/audio"
                className="inline-flex h-12 items-center rounded-md bg-canvas px-6 text-base font-semibold text-ink transition-colors hover:bg-celadon-soft"
              >
                이번 주 찬양 듣기
              </Link>
              <Link
                href="/join"
                className="inline-flex h-12 items-center rounded-md border border-canvas/40 px-6 text-base font-medium text-canvas transition-colors hover:border-canvas hover:bg-canvas/10"
              >
                새가족 안내
              </Link>
            </div>
          </div>
        </div>
        <div className="rise" style={delay(320)}>
          <ChoirFilm alt="버건디 영대와 아이보리 가운을 입고 악보를 들고 찬양하는 호산나찬양대 대원 전체" />
        </div>
      </section>

      {/* This week's praise, on the chancel's celadon. */}
      {latestTrack && (
        <section aria-labelledby="this-week" className="bg-celadon-soft">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
            <div>
              <p id="this-week" className="t-label text-celadon-deep">
                이번 주 찬양
              </p>
              <p className="t-title mt-4 text-ink">{latestTrack.title}</p>
              <p className="num mt-3 text-base text-ink-2">{latestTrack.dateLabel} 주일</p>
              <Link
                href="/audio"
                className="group mt-8 inline-flex items-center gap-1 text-[15px] font-medium text-stole"
              >
                지난 찬양 {audioTracks.length - 1}곡 더 듣기
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
            <div className="overflow-hidden rounded-xl bg-canvas shadow-[0_24px_48px_-28px_rgb(47_82_87/0.45)]">
              <SoundCloudPlayer
                url={latestTrack.soundcloudUrl}
                title={latestTrack.title}
                height={166}
              />
            </div>
          </div>
        </section>
      )}

      {/* When and where. */}
      <section aria-labelledby="gather" className="mx-auto max-w-6xl px-5 pt-24">
        <SectionHeading id="gather" title="모임 안내" />
        <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {schedule.map((row) => (
            <div key={row.label} className="bg-canvas p-6">
              <dt className="t-label text-ink-2">{row.label}</dt>
              <dd className="mt-2 text-lg font-semibold leading-snug text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Notices if there are any, then the invitation. */}
      {recentNotices.length > 0 && (
        <section aria-labelledby="notices" className="mx-auto max-w-6xl px-5 pt-24">
          <SectionHeading
            id="notices"
            title="공지사항"
            action={{ href: "/notices", label: "전체 보기" }}
          />
          <ul className="mt-8 border-t border-ink">
            {recentNotices.map((n) => (
              <li key={n.id} className="flex items-baseline gap-4 border-b border-line py-4">
                <span className="shrink-0 text-sm font-semibold text-stole">{n.category}</span>
                <span className="min-w-0 flex-1 font-medium">{n.title}</span>
                <span className="num shrink-0 text-sm text-ink-2">{n.date}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="invite" className="mx-auto max-w-6xl px-5 pt-24">
        <div className="grid gap-10 rounded-2xl bg-stole px-7 py-12 text-canvas sm:px-12 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 id="invite" className="t-section text-canvas">
              함께 찬양해요
            </h2>
            <p className="t-lead mt-4 max-w-lg text-canvas/80">
              {site.churchName} 성도라면 누구나 함께하실 수 있습니다. 주일 점심식사 후{" "}
              {site.rehearsal.place}로 오세요.
            </p>
            <Link
              href="/join"
              className="mt-8 inline-flex h-12 items-center rounded-md bg-canvas px-6 text-base font-semibold text-stole transition-colors hover:bg-celadon-soft"
            >
              새가족 안내 보기
            </Link>
          </div>
          <ul aria-label="파트" className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-canvas/15">
            {parts.map((p) => (
              <li key={p.name} className="bg-stole-deep/60 px-5 py-4 text-lg font-medium">
                {p.name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
