export function soundcloudEmbedSrc(soundcloudUrl: string, autoPlay = false) {
  const params = new URLSearchParams({
    url: soundcloudUrl,
    color: "6b2233", // stole, matches --stole
    auto_play: autoPlay ? "true" : "false",
    show_user: "true",
    show_comments: "false",
    show_reposts: "false",
    visual: "false",
  });
  return `https://w.soundcloud.com/player/?${params.toString()}`;
}

export default function SoundCloudPlayer({
  url,
  title,
  height = 300,
  autoPlay = false,
}: {
  url: string;
  title: string;
  height?: number;
  autoPlay?: boolean;
}) {
  // The note sits behind a transparent iframe: visible while the player
  // loads (or if it is blocked), covered once the player draws itself.
  return (
    <div className="relative bg-canvas" style={{ height }}>
      <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-ink-2">
        「{title}」 플레이어를 불러오는 중입니다
      </p>
      <iframe
        key={url}
        title={`${title} — 사운드클라우드 플레이어`}
        className="relative block h-full w-full bg-transparent"
        height={height}
        allow="autoplay"
        loading="lazy"
        src={soundcloudEmbedSrc(url, autoPlay)}
      />
    </div>
  );
}
