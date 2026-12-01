// Choir leadership and voice parts.
// `photo`, `note`, part `count` and part `leader` are optional; empty values are not shown.

export type Leader = {
  role: string;
  name: string;
  photo?: string;
  note?: string;
};

export const leadership: Leader[] = [
  { role: "지휘자", name: "이관호 장로", note: "" },
  { role: "반주자", name: "김민지 집사", note: "" },
  { role: "성가대장", name: "양맹식 권사", note: "" },
];

export type Part = {
  name: string;
  count: number;
  leader?: string;
};

export const parts: Part[] = [
  { name: "소프라노", count: 0, leader: "" },
  { name: "알토", count: 0, leader: "" },
  { name: "테너", count: 0, leader: "" },
  { name: "베이스", count: 0, leader: "" },
];
