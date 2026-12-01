import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ChoirFilm from "@/components/ChoirFilm";
import SoundCloudPlayer from "@/components/SoundCloudPlayer";
import Harmony from "@/components/Harmony";
import VerseScroll from "@/components/VerseScroll";
import NextGathering from "@/components/NextGathering";
import Reveal from "@/components/Reveal";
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
      {/*
        The thesis: the name, then the whole choir singing. On phones the film
        comes straight after the name so the choir is on the first screen; on
        wide screens the verse and actions move up beside the name.
      */}
      <section className="on-dark relative grid overflow-hidden bg-night text-canvas lg:grid-cols-[1fr_minmax(0,36rem)_minmax(0,36rem)_1fr]">
        <div className="px-5 pb-7 pt-10 sm:pb-10 sm:pt-16 lg:col-start-2 lg:row-start-1">
          <p className="rise t-label text-canvas/70">
            {site.churchName} · {site.service}
          </p>
          <h1 className="rise t-display mt-2 sm:mt-3" style={delay(100)}>
            {site.choirName}
          </h1>
        </div>
        <div className="rise lg:col-span-full lg:row-start-2" style={delay(200)}>
          <ChoirFilm alt="버건디 영대와 아이보리 가운을 입고 악보를 들고 찬양하는 호산나찬양대 대원 전체" />
        </div>
        <div
          className="rise flex flex-col gap-6 px-5 pb-10 pt-7 sm:pb-14 lg:col-start-3 lg:row-start-1 lg:items-end lg:self-end lg:pb-12 lg:pt-16 lg:text-right"
          style={delay(300)}
        >
          <p className="t-lead max-w-sm text-canvas/80">주일 2부 예배에서 하나님을 찬양하는 갈릴리교회 성가대입니다.</p>
          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <Link
              href="/audio"
              className="inline-flex h-12 items-center justify-center rounded-md bg-canvas px-5 text-base font-semibold text-ink transition-colors hover:bg-mist active:bg-mist sm:px-6"
            >
              이번 주 찬양 듣기
            </Link>
            <Link
              href="/join"
              className="inline-flex h-12 items-center justify-center rounded-md border border-canvas/40 px-5 text-base font-medium text-canvas transition-colors hover:border-canvas hover:bg-canvas/10 active:bg-canvas/10 sm:px-6"
            >
              새가족 안내
            </Link>
          </div>
        </div>
      </section>

      {/* The verse the choir is named for, lit word by word as it is read. */}
      <section aria-label="찬양대 말씀" className="mx-auto max-w-6xl px-5 py-20 sm:py-32">
        <VerseScroll text={site.tagline} cite={site.verseRef} />
      </section>

      {/* This week's praise. */}
      {latestTrack && (
        <section aria-labelledby="this-week" className="border-y border-line bg-mist/60">
          <Reveal className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:gap-10 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
            <div>
              <p id="this-week" className="t-label text-ink-2">
                이번 주 찬양
              </p>
              <p className="t-title mt-3 text-ink sm:mt-4">{latestTrack.title}</p>
              <p className="num mt-3 text-base text-ink-2">{latestTrack.dateLabel} 주일</p>
              <Link
                href="/audio"
                className="-my-2 mt-4 inline-flex min-h-11 items-center py-2 text-[15px] font-medium text-stole underline decoration-stole/60 decoration-[1.5px] underline-offset-4 transition-colors hover:decoration-stole sm:mt-6"
              >
                지난 찬양 {audioTracks.length - 1}곡 더 듣기
              </Link>
            </div>
            <div className="overflow-hidden rounded-md border border-line bg-canvas">
              <SoundCloudPlayer
                url={latestTrack.soundcloudUrl}
                title={latestTrack.title}
                height={166}
              />
            </div>
          </Reveal>
        </section>
      )}

      {/* Play the four voice parts. */}
      <section aria-labelledby="harmony" className="on-dark bg-night text-canvas">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="t-label text-canvas/70">네 목소리, 하나의 찬양</p>
            <h2 id="harmony" className="t-title mt-3">
              줄을 눌러
              <br />
              화음을 만들어 보세요
            </h2>
            <p className="t-lead mt-5 max-w-md text-canvas/80">
              소프라노, 알토, 테너, 베이스. 서로 다른 소리가 만나 하나의 아멘이 됩니다.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <Harmony />
          </Reveal>
        </div>
      </section>

      {/* When and where. */}
      <section aria-labelledby="gather" className="mx-auto max-w-6xl px-5 pt-16 sm:pt-24">
        <SectionHeading id="gather" title="모임 안내" />
        <div className="mt-4">
          <NextGathering />
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden border-y border-line bg-line sm:mt-10 lg:grid-cols-4">
          {schedule.map((row) => (
            <div key={row.label} className="bg-canvas p-4 transition-colors hover:bg-mist sm:p-6">
              <dt className="t-label text-ink-2">{row.label}</dt>
              <dd className="mt-1.5 text-base font-semibold leading-snug text-ink sm:mt-2 sm:text-lg">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Notices if there are any, then the invitation. */}
      {recentNotices.length > 0 && (
        <section aria-labelledby="notices" className="mx-auto max-w-6xl px-5 pt-16 sm:pt-24">
          <SectionHeading
            id="notices"
            title="공지사항"
            action={{ href: "/notices", label: "전체 보기" }}
          />
          <ul className="mt-8 border-t border-ink">
            {recentNotices.map((n) => (
              <li key={n.id} className="flex items-baseline gap-4 border-b border-line py-4 transition-[padding] duration-300 hover:pl-2">
                <span className="shrink-0 text-sm font-semibold text-ink">{n.category}</span>
                <span className="min-w-0 flex-1 font-medium">{n.title}</span>
                <span className="num shrink-0 text-sm text-ink-2">{n.date}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="invite" className="on-dark -mb-16 mt-20 bg-stole text-canvas sm:-mb-28 sm:mt-28">
        <Reveal className="mx-auto max-w-6xl px-5 py-20 sm:py-28 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <h2 id="invite" className="t-display">
            함께
            <br />
            찬양해요
          </h2>
          <div className="mt-8 lg:mt-0">
            <p className="t-lead max-w-lg text-canvas/85">
              {site.churchName} 성도라면 누구나 함께하실 수 있습니다. 주일 점심식사 후{" "}
              {site.rehearsal.place}로 오세요.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {parts.map((p) => (
                <li key={p.name} className="rounded-full border border-canvas/35 px-3.5 py-1 text-sm text-canvas/90">
                  {p.name}
                </li>
              ))}
            </ul>
            <Link
              href="/join"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-canvas px-6 text-base font-semibold text-stole transition-colors hover:bg-mist active:bg-mist"
            >
              새가족 안내 보기
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
