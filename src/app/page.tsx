import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ChoirFilm from "@/components/ChoirFilm";
import SoundCloudPlayer from "@/components/SoundCloudPlayer";
import { site } from "@/data/site";
import { notices } from "@/data/notices";
import { audioTracks } from "@/data/audio";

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
      {/* Masthead: the name set large, verse to the side, then the choir itself. */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-10 pt-12 sm:pt-20 md:grid-cols-[1.5fr_1fr] md:items-end">
        <div>
          <p className="enter text-sm text-ink-2">
            {site.churchName} · {site.service}
          </p>
          <h1
            className="enter font-myeongjo mt-3 text-[clamp(3.25rem,11vw,6.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink"
            style={{ "--d": "80ms" } as React.CSSProperties}
          >
            {site.choirName}
          </h1>
        </div>
        <blockquote
          className="enter border-t border-ink pt-4 md:mb-3"
          style={{ "--d": "160ms" } as React.CSSProperties}
        >
          <p className="font-myeongjo text-lg leading-relaxed text-ink sm:text-xl">
            {site.tagline}
          </p>
          <footer className="mt-1 text-sm text-wine">{site.verseRef}</footer>
        </blockquote>
      </section>

      <div className="enter" style={{ "--d": "240ms" } as React.CSSProperties}>
        <ChoirFilm
          alt="버건디 영대와 아이보리 가운을 입고 악보를 들고 찬양하는 호산나찬양대"
          caption="「주 은혜 감사」를 부르는 호산나찬양대"
        />
      </div>

      {/* This week's praise */}
      {latestTrack && (
        <section
          aria-labelledby="this-week"
          className="mx-auto mt-20 grid max-w-6xl gap-8 px-5 lg:grid-cols-[1fr_1.3fr] lg:gap-16"
        >
          <div>
            <SectionHeading
              id="this-week"
              title="이번 주 찬양"
              action={{ href: "/audio", label: "지난 찬양 모두 듣기" }}
            />
            <div className="mt-8 flex items-baseline gap-4">
              <span className="numeral text-5xl font-bold">{audioTracks.length}</span>
              <div>
                <p className="font-myeongjo text-2xl font-bold leading-snug">
                  {latestTrack.title}
                </p>
                <p className="mt-0.5 text-sm text-ink-2">{latestTrack.dateLabel}</p>
              </div>
            </div>
          </div>
          <div className="lg:pt-6">
            <SoundCloudPlayer
              url={latestTrack.soundcloudUrl}
              title={latestTrack.title}
              height={166}
            />
          </div>
        </section>
      )}

      {/* Bulletin: schedule on the left; notices (or the invitation) on the right. */}
      <section className="mx-auto mt-20 grid max-w-6xl gap-16 px-5 lg:grid-cols-2">
        <div>
          <SectionHeading title="모임 안내" />
          <dl className="mt-6">
            {schedule.map((row) => (
              <div key={row.label} className="flex items-baseline border-b border-rule py-3.5">
                <dt className="shrink-0 text-[15px] text-ink-2">{row.label}</dt>
                <span aria-hidden className="leader" />
                <dd className="text-right text-[15px] font-medium text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {recentNotices.length > 0 ? (
          <div>
            <SectionHeading title="공지사항" action={{ href: "/notices", label: "전체 보기" }} />
            <ul className="mt-6">
              {recentNotices.map((n) => (
                <li key={n.id} className="flex items-baseline gap-3 border-b border-rule py-3.5">
                  <span className="shrink-0 text-sm font-semibold text-wine">{n.category}</span>
                  <span className="font-medium">{n.title}</span>
                  <span aria-hidden className="leader" />
                  <span className="shrink-0 text-sm tabular-nums text-ink-2">{n.date}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div>
            <SectionHeading title="함께 찬양해요" />
            <p className="mt-6 max-w-md text-[15px] text-ink-2">
              {site.churchName} 성도라면 누구나 {site.choirName}에 함께하실 수
              있습니다. 주일 점심식사 후 {site.rehearsal.place}로 오시면 됩니다.
            </p>
            <Link
              href="/join"
              className="mt-6 inline-block bg-wine px-6 py-3 text-[15px] font-semibold text-paper transition-colors hover:bg-wine-2 active:bg-wine-2"
            >
              새가족 안내
            </Link>
          </div>
        )}
      </section>

      {/* The stole: one full-bleed band in the robe's burgundy. */}
      <section className="-mb-24 mt-24 bg-wine text-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <p className="font-myeongjo max-w-3xl text-2xl font-semibold leading-snug sm:text-[2.1rem]">
            새 노래로 여호와께 노래하라
            <br />
            온 땅이여 여호와께 노래할지어다
          </p>
          <p className="mt-4 text-sm text-paper/75">시편 96:1</p>
        </div>
      </section>
    </>
  );
}
