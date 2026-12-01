import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-8 pt-20 sm:pt-28">
      <p className="t-label num text-celadon-deep">404</p>
      <h1 className="t-title mt-3 text-ink">페이지를 찾을 수 없습니다</h1>
      <p className="t-lead mt-4 max-w-xl text-ink-2">
        주소가 바뀌었거나 없어진 페이지입니다. 첫 화면에서 다시 찾아 주세요.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center rounded-md bg-stole px-6 text-base font-semibold text-canvas transition-colors hover:bg-stole-deep"
      >
        첫 화면으로
      </Link>
    </section>
  );
}
