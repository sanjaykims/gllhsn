export function soundcloudEmbedSrc(soundcloudUrl: string, autoPlay = false) {
  const params = new URLSearchParams({
    url: soundcloudUrl,
    color: "6b2233", // stole stole, matches --stole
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
  return (
    <iframe
      key={url}
      title={`${title} — SoundCloud 플레이어`}
      className="block w-full bg-celadon-soft"
      height={height}
      allow="autoplay"
      loading="lazy"
      src={soundcloudEmbedSrc(url, autoPlay)}
    />
  );
}
