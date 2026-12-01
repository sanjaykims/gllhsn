// Notices, newest first: add new items at the top of the array.
export type Notice = {
  id: string;
  date: string; // YYYY-MM-DD
  category: "공지" | "모집" | "행사" | "기타";
  title: string;
  body: string;
};

export const notices: Notice[] = [];
