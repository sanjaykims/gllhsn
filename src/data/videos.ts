// Worship videos. youtubeId is the part after v= (or after youtu.be/) in the YouTube URL.
// e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ  ->  youtubeId: "dQw4w9WgXcQ"
export type VideoItem = {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  youtubeId: string;
  description?: string;
};

export const videos: VideoItem[] = [
  // No videos yet. Add entries in the format above.
];
