// Weekly hymn recordings, self-hosted in Vercel Blob (store gllhsn-audio).
// Newest first. Upload new tracks via /admin, then add an entry here.
// See docs/weekly-audio-upload.md before adding one.
export type AudioTrack = {
  id: string;
  dateLabel: string; // The date shown on the site, ideally YYYY-MM-DD
  title: string;
  src: string;
  soundcloudUrl?: string; // legacy source, kept for reference
};

export const audioTracks: AudioTrack[] = [
  { id: "2026-12-12", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-12-12.mp3", dateLabel: "2026-12-12", title: "그 크신 하나님의 사랑" },
  { id: "2026-09-20", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-09-20.mp3", dateLabel: "2026-09-20", title: "날 위하여 십자가에", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026_09_20_song" },
  { id: "2026-09-13", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-09-13.mp3", dateLabel: "2026-09-13", title: "주의 사랑 넘치네", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026-09-13" },
  { id: "2026-08-30", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-08-30.mp3", dateLabel: "2026-08-30", title: "강하고 담대하라", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026-08-30" },
  { id: "2026-08-23", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-08-23.mp3", dateLabel: "2026-08-23", title: "오 놀라운 구세주", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026-08-23" },
  { id: "2026-08-16", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-08-16.mp3", dateLabel: "2026-08-16", title: "아무것도 두려워말라", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026-08-16" },
  { id: "2026-08-09", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-08-09.mp3", dateLabel: "2026-08-09", title: "성도여 다함께", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026-08-09" },
  { id: "2026-08-02", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-08-02.mp3", dateLabel: "2026-08-02", title: "나팔불때 나의 이름", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026-08-02" },
  { id: "2026-07-19-2", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-07-19-2.mp3", dateLabel: "2026-07-19", title: "힘써 일하라", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026-07-19-2" },
  { id: "2026-07-19", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-07-19.mp3", dateLabel: "2026-07-19", title: "주일2부예배 봉헌 - 호산나 여성중창", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026-07-19" },
  { id: "2026-07-12", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2026-07-12.mp3", dateLabel: "2026-07-12", title: "2026-07-12", soundcloudUrl: "https://soundcloud.com/sanjaykim/2026-07-12" },
  { id: "8a1", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/8a1.mp3", dateLabel: "2개월 전", title: "새로운 프로젝트-8", soundcloudUrl: "https://soundcloud.com/sanjaykim/8a1" },
  { id: "7a1", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/7a1.mp3", dateLabel: "2개월 전", title: "새로운 프로젝트-7", soundcloudUrl: "https://soundcloud.com/sanjaykim/7a1" },
  { id: "6a1", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/6a1.mp3", dateLabel: "2개월 전", title: "새로운 프로젝트-6", soundcloudUrl: "https://soundcloud.com/sanjaykim/6a1" },
  { id: "5a1", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/5a1.mp3", dateLabel: "2개월 전", title: "새로운 프로젝트-5", soundcloudUrl: "https://soundcloud.com/sanjaykim/5a1" },
  { id: "4a1", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/4a1.mp3", dateLabel: "2개월 전", title: "새로운 프로젝트-4", soundcloudUrl: "https://soundcloud.com/sanjaykim/4a1" },
  { id: "3a1", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/3a1.mp3", dateLabel: "2개월 전", title: "새로운 프로젝트-3", soundcloudUrl: "https://soundcloud.com/sanjaykim/3a1" },
  { id: "2a1", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/2a1.mp3", dateLabel: "2개월 전", title: "새로운 프로젝트-2", soundcloudUrl: "https://soundcloud.com/sanjaykim/2a1" },
  { id: "1a1", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/1a1.mp3", dateLabel: "2개월 전", title: "새로운 프로젝트-1", soundcloudUrl: "https://soundcloud.com/sanjaykim/1a1" },
  { id: "dlbkwsl1x0a3", src: "https://ytgfvdc8bjimeqvr.public.blob.vercel-storage.com/dlbkwsl1x0a3.mp3", dateLabel: "2개월 전", title: "새로운 프로젝트", soundcloudUrl: "https://soundcloud.com/sanjaykim/dlbkwsl1x0a3" },
];
