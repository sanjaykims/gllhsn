export type PartKey = "soprano" | "alto" | "tenor" | "bass";

export const PARTS: { key: PartKey; label: string; short: string }[] = [
  { key: "soprano", label: "소프라노", short: "S" },
  { key: "alto", label: "알토", short: "A" },
  { key: "tenor", label: "테너", short: "T" },
  { key: "bass", label: "베이스", short: "B" },
];

export type PracticeSong = {
  /** Sunday service date, YYYY-MM-DD. */
  serviceDate: string;
  title: string;
  composer?: string;
  note?: string;
  /** YouTube video id per part; omit a part that is not ready yet. */
  videos: Partial<Record<PartKey, string>>;
  /** Optional sheet-music image URL. */
  scoreImageUrl?: string;
};

/**
 * Weekly practice songs, newest first. The conductor shares the material in
 * KakaoTalk; paste that message into /practice/admin to generate an entry,
 * then add it at the top of this list. See docs/practice.md.
 */
export const practiceSongs: PracticeSong[] = [
  {
    serviceDate: "2026-12-25",
    title: "하늘에는 영광이요",
    composer: "J.M.Martin, 편곡 명성철",
    videos: {
      soprano: "yZxvn-tjFrU",
      alto: "Ek_2Ag_-Css",
      tenor: "1QK56Xu1cvs",
      bass: "SeBD6ZyQ8PQ",
    },
  },
  {
    serviceDate: "2026-12-20",
    title: "주를 찬양하라",
    composer: "Don Besig",
    videos: {
      soprano: "4KsgBwaNATI",
      alto: "t-TyHcbD5CY",
      tenor: "YFGWzsiW41k",
      bass: "KW2LKU0ZJU0",
    },
  },
];

/** "2026년 12월 25일 금요일"; a Sunday reads 주일, as the church says it. */
export function serviceDateLabel(date: string): string {
  return new Intl.DateTimeFormat("ko-KR", { dateStyle: "full", timeZone: "UTC" })
    .format(new Date(`${date}T00:00:00Z`))
    .replace(/일요일$/, "주일");
}

/** Earliest song whose service date is today or later (Asia/Seoul), else latest. */
export function currentPracticeSong(now = new Date()): PracticeSong | null {
  if (practiceSongs.length === 0) return null;
  const todayKst = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
  }).format(now);
  const upcoming = [...practiceSongs]
    .filter((s) => s.serviceDate >= todayKst)
    .sort((a, b) => a.serviceDate.localeCompare(b.serviceDate));
  return upcoming[0] ?? practiceSongs[0];
}
