"use client"; // Error boundaries must be Client Components

/** Error inside a page; the header, footer and tab bar stay in place. */
export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-8 pt-20 sm:pt-28">
      <h1 className="t-title text-ink">페이지를 불러오지 못했습니다</h1>
      <p className="t-lead mt-4 max-w-xl text-ink-2">
        잠시 문제가 생겼습니다. 다시 시도해 주세요.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 inline-flex h-12 items-center rounded-md bg-stole px-6 text-base font-semibold text-canvas transition-colors hover:bg-stole-deep"
      >
        다시 시도
      </button>
    </section>
  );
}
