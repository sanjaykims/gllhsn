/**
 * One full-screen "page" of a page. Every page is a stack of slides: each
 * fills the screen between the header and the phone tab bar, scrolling snaps
 * one slide at a time (see Deck and `.slide` in globals.css), and the
 * slide's content rises in when it arrives. Keep a slide's content short
 * enough to fit one phone screen; split longer content into more slides.
 */
const tones = {
  paper: "bg-canvas text-ink",
  mist: "bg-mist text-ink",
  ink: "on-dark bg-night text-canvas",
  stole: "on-dark bg-stole text-canvas",
} as const;

export default function Slide({
  tone = "paper",
  bare = false,
  hint = false,
  split = false,
  className = "",
  innerClassName = "",
  children,
  ...rest
}: {
  tone?: keyof typeof tones;
  /** Lay out the children yourself (no centred column, no rise-in). */
  bare?: boolean;
  /** Show a small "next" cue at the bottom (use on a page's first slide). */
  hint?: boolean;
  /**
   * On wide screens, put the first child (the title) in a left column and
   * the rest beside it, so the slide uses the whole width.
   */
  split?: boolean;
  innerClassName?: string;
} & React.ComponentProps<"section">) {
  return (
    <section className={`slide relative ${tones[tone]} ${className}`} {...rest}>
      {bare ? (
        children
      ) : (
        <div
          className={`slide-inner mx-auto w-full max-w-6xl px-5 py-7 sm:py-14 ${
            split
              ? "lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-x-20 lg:[&>:first-child]:row-span-6 lg:[&>:not(:first-child)]:col-start-2"
              : ""
          } ${innerClassName}`}
        >
          {children}
        </div>
      )}
      {hint && (
        <span
          aria-hidden
          className="slide-hint absolute bottom-4 left-1/2 -translate-x-1/2 opacity-60"
        >
          <svg
            viewBox="0 0 24 24"
            width={26}
            height={26}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      )}
    </section>
  );
}
