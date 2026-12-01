/**
 * Scripture that lights up word by word when its slide arrives, like a line
 * being read aloud (see `.verse-word` in globals.css).
 */
export default function VerseScroll({ text, cite }: { text: string; cite: string }) {
  const words = text.split(" ");
  return (
    <figure>
      <blockquote className="scripture text-[clamp(2.25rem,8vw,5rem)] font-semibold leading-[1.25] tracking-[-0.03em] text-ink">
        {words.map((w, i) => (
          <span key={i} className="verse-word" style={{ "--w": i } as React.CSSProperties}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </blockquote>
      <figcaption className="t-label mt-6 text-ink-2">{cite}</figcaption>
    </figure>
  );
}
