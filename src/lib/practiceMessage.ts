import { PARTS, type PartKey, type PracticeSong } from "@/data/practice";

const YT_RE =
  /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/g;

/**
 * Parse the conductor's KakaoTalk message, e.g.
 *   2026.12.20 주를 찬양하라-Don Besig
 *   소프라노 https://youtu.be/…  알토 …  테너 …  베이스 …
 * Part links are assigned by the nearest preceding part label; unlabelled
 * links fall back to soprano→alto→tenor→bass order.
 */
export function parsePracticeMessage(text: string): PracticeSong | null {
  const dateMatch = text.match(/(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})/);
  if (!dateMatch) return null;
  const serviceDate = `${dateMatch[1]}-${dateMatch[2].padStart(2, "0")}-${dateMatch[3].padStart(2, "0")}`;

  const dateLine =
    text.split("\n").find((l) => l.includes(dateMatch[0])) ?? "";
  const afterDate = dateLine.slice(dateLine.indexOf(dateMatch[0]) + dateMatch[0].length).trim();
  const dash = afterDate.lastIndexOf("-");
  const title = (dash > 0 ? afterDate.slice(0, dash) : afterDate).trim();
  const composer = dash > 0 ? afterDate.slice(dash + 1).trim() : undefined;

  const videos: Partial<Record<PartKey, string>> = {};
  const labelAt: { index: number; key: PartKey }[] = [];
  for (const p of PARTS) {
    let i = text.indexOf(p.label);
    while (i !== -1) {
      labelAt.push({ index: i, key: p.key });
      i = text.indexOf(p.label, i + 1);
    }
  }
  labelAt.sort((a, b) => a.index - b.index);

  const unlabelled: string[] = [];
  for (const m of text.matchAll(YT_RE)) {
    const before = [...labelAt].reverse().find((l) => l.index < m.index);
    if (before && !videos[before.key]) videos[before.key] = m[1];
    else unlabelled.push(m[1]);
  }
  for (const p of PARTS) {
    if (!videos[p.key] && unlabelled.length) videos[p.key] = unlabelled.shift();
  }

  return { serviceDate, title, composer: composer || undefined, videos };
}

/** Render a song as a src/data/practice.ts entry. */
export function practiceEntryCode(song: PracticeSong): string {
  const lines = PARTS.filter((p) => song.videos[p.key]).map(
    (p) => `      ${p.key}: ${JSON.stringify(song.videos[p.key])},`,
  );
  return [
    "  {",
    `    serviceDate: ${JSON.stringify(song.serviceDate)},`,
    `    title: ${JSON.stringify(song.title)},`,
    ...(song.composer ? [`    composer: ${JSON.stringify(song.composer)},`] : []),
    "    videos: {",
    ...lines,
    "    },",
    "  },",
  ].join("\n");
}
