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

/*
  The page alternates full-width bands, like a concert programme: the choir
  film on ink, this week's hymn as a burgundy card laid over its corner, the
  verse on paper, the gathering on burgundy beside a photo, the four-part
  Amen on ink, notices on paper, and the invitation over a burgundy-washed
  photo of the choir.
*/
export default function Home() {
  const recentNotices = notices.slice(0, 3);
  const latestTrack = audioTracks[0];

  const schedule = [
    { label: "예배", value: site.service },
    { label: "정기 연습", value: site.rehearsal.day },
    { label: "연습 시간", value: site.rehearsal.time },
    { label: "연습 장소", value: site.rehearsal.place },
  ];

  const actions = (
    <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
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
        singer is on the first screen. Wide screens: the name sits over the
        bottom of the film, on a fade that stays below the faces.
      */}
      <section className="on-dark relative overflow-hidden bg-night text-canvas">
        <div className="px-5 pb-6 pt-9 sm:pb-8 sm:pt-12 lg:hidden">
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
            <div className="absolute bottom-0 left-0 z-20 hidden max-w-[52%] px-10 pb-10 lg:block xl:px-16 xl:pb-14">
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
        <div className="px-5 pb-14 pt-7 sm:pb-16 lg:hidden">{actions}</div>
      </section>

      {/* This week's hymn: a programme card laid over the film's corner. */}
      {latestTrack && (
        <section aria-labelledby="this-week" className="relative z-30 px-5 lg:px-10 xl:px-16">
          <div className="on-dark -mt-8 rounded-md bg-stole p-6 text-canvas shadow-[0_28px_60px_-24px_rgba(14,42,53,0.6)] sm:p-9 lg:-mt-28 lg:ml-auto lg:w-[min(44rem,48%)]">
            <p id="this-week" className="t-label text-canvas/75">
              이번 주 찬양
            </p>
            <p className="t-title mt-2">{latestTrack.title}</p>
            <p className="num mt-2 text-base text-canvas/80">{latestTrack.dateLabel} 주일</p>
            <div className="mt-6 overflow-hidden rounded-[4px] bg-canvas">
              <SoundCloudPlayer url={latestTrack.soundcloudUrl} title={latestTrack.title} height={166} />
            </div>
            <Link
              href="/audio"
              className="-my-2 mt-3 inline-flex min-h-11 items-center py-2 text-[15px] font-medium text-canvas underline decoration-canvas/60 decoration-[1.5px] underline-offset-4 transition-colors hover:decoration-canvas"
            >
              지난 찬양 {audioTracks.length - 1}곡 더 듣기
            </Link>
          </div>
        </section>
      )}

      {/* The verse the choir is named for, lit word by word as it is read. */}
      <section aria-label="찬양대 말씀" className="mx-auto max-w-6xl px-5 py-20 sm:py-32">
        <VerseScroll text={site.tagline} cite={site.verseRef} />
      </section>

      {/* When and where, beside the singers. */}
      <section aria-labelledby="gather" className="on-dark grid bg-stole text-canvas lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]">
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
        <div className="px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <h2 id="gather" className="t-title">
            모임 안내
          </h2>
          <div className="mt-4">
            <NextGathering onDark />
          </div>
          <dl className="mt-8 max-w-lg">
            {schedule.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 border-t border-canvas/25 py-4 last:border-b"
              >
                <dt className="t-label text-canvas/75">{row.label}</dt>
                <dd className="text-lg font-semibold leading-snug">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Play the four voice parts. */}
      <section aria-labelledby="harmony" className="on-dark bg-night text-canvas">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-16">
          <div>
            <p className="t-label text-canvas/70">네 목소리, 하나의 찬양</p>
            <h2 id="harmony" className="t-title mt-3">
              줄을 눌러
              <br />
              화음을 만들어 보세요
            </h2>
            <p className="t-lead mt-5 max-w-md text-canvas/80">
              소프라노, 알토, 테너, 베이스. 서로 다른 소리가 만나 하나의 아멘이 됩니다.
            </p>
          </div>
          <Reveal>
            <Harmony />
          </Reveal>
        </div>
      </section>

      {recentNotices.length > 0 && (
        <section aria-labelledby="notices" className="mx-auto max-w-6xl px-5 pt-20 sm:pt-28">
          <SectionHeading id="notices" title="공지사항" action={{ href: "/notices", label: "전체 보기" }} />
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

      {/* The invitation, over the choir washed in the stole's burgundy. */}
      <section
        aria-labelledby="invite"
        className={`on-dark relative isolate -mb-16 overflow-hidden bg-stole text-canvas sm:-mb-28 ${recentNotices.length > 0 ? "mt-20 sm:mt-28" : ""}`}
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
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--stole)_15%,transparent_75%)] lg:bg-[linear-gradient(to_right,var(--stole)_25%,transparent_80%)]"
        />
        <Reveal className="mx-auto max-w-6xl px-5 pb-20 pt-48 sm:pb-28 sm:pt-64 lg:py-36">
          <h2 id="invite" className="t-display">
            함께
            <br />
            찬양해요
          </h2>
          <p className="t-lead mt-6 max-w-md text-canvas/90">
            {site.churchName} 성도라면 누구나 함께하실 수 있습니다. 주일 점심식사 후{" "}
            {site.rehearsal.place}로 오세요.
          </p>
          <p className="mt-3 text-base text-canvas/80">{parts.map((p) => p.name).join(" · ")}</p>
          <Link
            href="/join"
            className="mt-8 inline-flex h-12 items-center rounded-full bg-canvas px-7 text-base font-semibold text-stole transition-colors hover:bg-mist active:bg-mist"
          >
            새가족 안내 보기
          </Link>
        </Reveal>
      </section>
    </>
  );
}
