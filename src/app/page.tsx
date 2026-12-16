import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ChoirFilm from "@/components/ChoirFilm";
import AudioPlayer from "@/components/AudioPlayer";
import NextGathering from "@/components/NextGathering";
import Slide from "@/components/Slide";
import { site } from "@/data/site";
import { notices } from "@/data/notices";
import { audioTracks } from "@/data/audio";
import { parts } from "@/data/members";
import { currentPracticeSong, PARTS } from "@/data/practice";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/*
  Seven slides, one screen each, alternating like a concert programme: the
  choir film on ink, this week's hymn on burgundy, the gathering on ink
  beside a photo, notices on paper (when there are any), a fellowship
  photo, and the invitation over a burgundy-washed photo of the choir.
*/
export default function Home() {
  const recentNotices = notices.slice(0, 3);
  const latestTrack = audioTracks[0];
  const practiceSong = currentPracticeSong();

  const schedule = [
    { label: "예배", value: site.service },
    { label: "정기 연습", value: site.rehearsal.day },
    { label: "연습 시간", value: site.rehearsal.time },
    { label: "연습 장소", value: site.rehearsal.place },
  ];

  const actions = (
    <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
      <Link
        href="/practice"
        className="inline-flex h-12 items-center justify-center rounded-full bg-stole px-6 text-base font-semibold text-canvas transition-colors hover:bg-stole-deep active:bg-stole-deep"
      >
        이번 주 찬양연습
      </Link>
      <Link
        href="/audio"
        className="inline-flex h-12 items-center justify-center rounded-full bg-canvas px-6 text-base font-semibold text-ink transition-colors hover:bg-mist active:bg-mist"
      >
        이번 주 찬양 듣기
      </Link>
      <Link
        href="/join"
        className="inline-flex h-12 items-center justify-center rounded-full border border-canvas/50 px-6 text-base font-medium text-canvas transition-colors hover:border-canvas hover:bg-canvas/10 active:bg-canvas/10"
      >
        새가족 안내
      </Link>
    </div>
  );

  return (
    <>
      {/*
        The choir, edge to edge. Phones: the name above the film so every
        singer is on screen. Wide screens: the name sits over the bottom of
        the film, on a fade that stays below the faces.
      */}
      <Slide tone="ink" bare className="overflow-hidden">
        <div className="px-5 pb-6 pt-6 sm:pb-8 xl:hidden">
          <p className="rise t-label text-canvas/70">
            {site.churchName} · {site.service}
          </p>
          <h1 className="rise t-display mt-2" style={delay(100)}>
            {site.choirName}
          </h1>
        </div>
        <div className="rise" style={delay(200)}>
          <ChoirFilm alt="버건디 영대와 아이보리 가운을 입고 악보를 들고 찬양하는 호산나찬양대 대원 전체">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 hidden bg-[linear-gradient(to_top,var(--night)_0%,color-mix(in_srgb,var(--night)_55%,transparent)_20%,transparent_40%)] lg:block"
            />
            <div className="absolute bottom-0 left-0 z-20 hidden max-w-[60%] px-10 pb-10 xl:block xl:px-16 xl:pb-14">
              <p className="rise t-label text-canvas/80" style={delay(300)}>
                {site.churchName} · {site.service}
              </p>
              <h1 className="rise t-display mt-2" style={delay(400)}>
                {site.choirName}
              </h1>
              <div className="rise mt-6" style={delay(550)}>
                {actions}
              </div>
            </div>
          </ChoirFilm>
        </div>
        <div className="px-5 pb-6 pt-7 xl:hidden">{actions}</div>
      </Slide>

      {practiceSong && (
        <Slide split aria-labelledby="practice">
          <div>
            <p id="practice" className="t-label text-stole">
              찬양연습
            </p>
            <p className="t-display mt-2 max-w-4xl lg:text-[clamp(3rem,5vw,5rem)]">
              {practiceSong.title}
            </p>
            <p className="num mt-3 text-lg text-ink-2">
              {practiceSong.serviceDate.replace(/(\d+)-(\d+)-(\d+)/, (_, y, m, d) => `${y}년 ${Number(m)}월 ${Number(d)}일 주일`)}
              {practiceSong.composer ? ` · ${practiceSong.composer}` : ""}
            </p>
          </div>
          <div className="mt-8 lg:mt-0">
            <p className="text-lg">
              내 파트를 선택하면 그 파트의 연습 영상이 나옵니다.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {PARTS.map((part) => (
                <Link
                  key={part.key}
                  href={`/practice?part=${part.key}`}
                  className="flex min-h-16 items-center justify-center rounded-md border-2 border-ink-2/40 px-4 py-3 text-[22px] font-bold transition-colors hover:border-stole hover:text-stole"
                >
                  {part.label}
                </Link>
              ))}
            </div>
            <Link
              href="/practice"
              className="mt-5 inline-flex min-h-12 items-center rounded-full bg-stole px-6 text-base font-semibold text-canvas"
            >
              찬양연습으로 가기
            </Link>
          </div>
        </Slide>
      )}

      {latestTrack && (
        <Slide split tone="stole" aria-labelledby="this-week">
          <div>
            <p id="this-week" className="t-label text-canvas/75">
              이번 주 찬양
            </p>
            <p className="t-display mt-2 max-w-4xl lg:text-[clamp(3rem,5vw,5rem)]">
              {latestTrack.title}
            </p>
            <p className="num mt-3 text-lg text-canvas/80">
              {latestTrack.dateLabel} 주일
            </p>
            <Link
              href="/audio"
              className="mt-3 inline-flex min-h-11 items-center text-base font-medium text-canvas underline decoration-canvas/60 decoration-[1.5px] underline-offset-4 transition-colors hover:decoration-canvas"
            >
              지난 찬양 {audioTracks.length - 1}곡 더 듣기
            </Link>
          </div>
          <div className="mt-8 overflow-hidden rounded-[4px] bg-canvas lg:mt-0">
            <AudioPlayer
              src={latestTrack.src}
              title={latestTrack.title}
              artist={site.choirName}
            />
          </div>
        </Slide>
      )}


      {/* When and where, beside the singers. */}
      <Slide
        tone="ink"
        bare
        aria-labelledby="gather"
        className="lg:grid lg:grid-cols-2"
      >
        <div className="relative h-[24svh] shrink-0 lg:h-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/media/choir-centre-20261201.jpg"
            alt="악보를 펼쳐 들고 노래하는 테너와 소프라노 대원들"
            width={780}
            height={810}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
          />
        </div>
        <div className="slide-inner flex flex-1 flex-col justify-center px-5 py-8 sm:px-10 lg:px-16">
          <h2 id="gather" className="t-title">
            모임 안내
          </h2>
          <div className="mt-3">
            <NextGathering onDark />
          </div>
          <dl className="mt-6 max-w-lg">
            {schedule.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 border-t border-canvas/25 py-3 last:border-b sm:py-4"
              >
                <dt className="t-label text-canvas/75">{row.label}</dt>
                <dd className="text-lg font-semibold leading-snug">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Slide>

      {recentNotices.length > 0 && (
        <Slide split aria-labelledby="notices">
          <SectionHeading
            id="notices"
            title="공지사항"
            action={{ href: "/notices", label: "전체 보기" }}
          />
          <ul className="mt-8 border-t border-ink">
            {recentNotices.map((n) => (
              <li
                key={n.id}
                className="flex items-baseline gap-4 border-b border-line py-4"
              >
                <span className="shrink-0 text-sm font-semibold text-stole">
                  {n.category}
                </span>
                <span className="min-w-0 flex-1 font-medium">{n.title}</span>
                <span className="num shrink-0 text-sm text-ink-2">
                  {n.date}
                </span>
              </li>
            ))}
          </ul>
        </Slide>
      )}

      {/* Fellowship after the service, before the invitation. */}
      <Slide tone="ink" bare aria-labelledby="fellowship" className="overflow-hidden">
        <div className="px-5 pb-6 pt-6 sm:px-10 lg:px-16">
          <p className="t-label text-canvas/70">2026년 12월 13일 주일</p>
          <h2 id="fellowship" className="t-title mt-2">
            찬양 후, 함께 나누는 시간
          </h2>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/fellowship-20261213.jpg"
          alt="커피와 선물이 놓인 긴 탁자 양쪽에 모여 웃고 있는 호산나찬양대 대원들"
          width={880}
          height={660}
          loading="lazy"
          className="min-h-0 w-full flex-1 object-cover object-[50%_35%]"
        />
      </Slide>

      {/* The invitation, over the choir washed in the stole's burgundy. */}
      <Slide
        tone="stole"
        bare
        aria-labelledby="invite"
        className="isolate overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/choir-right-20261201.jpg"
          alt=""
          width={880}
          height={760}
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_25%] opacity-70 mix-blend-multiply grayscale"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--stole)_20%,transparent_80%)] lg:bg-[linear-gradient(to_right,var(--stole)_25%,transparent_80%)]"
        />
        <div className="slide-inner mx-auto mt-auto w-full max-w-6xl px-5 py-12 sm:py-16 lg:my-auto">
          <h2 id="invite" className="t-display">
            함께
            <br />
            찬양해요
          </h2>
          <p className="t-lead mt-6 max-w-md text-canvas/90">
            {site.churchName} 성도라면 누구나 함께하실 수 있습니다. 주일
            점심식사 후 {site.rehearsal.place}로 오세요.
          </p>
          <p className="mt-3 text-base text-canvas/80">
            {parts.map((p) => p.name).join(" · ")}
          </p>
          <div>
            <Link
              href="/join"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-canvas px-7 text-base font-semibold text-stole transition-colors hover:bg-mist active:bg-mist"
            >
              새가족 안내 보기
            </Link>
          </div>
        </div>
      </Slide>
    </>
  );
}
