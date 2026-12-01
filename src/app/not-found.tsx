import Link from "next/link";
import Slide from "@/components/Slide";

export default function NotFound() {
  return (
    <Slide>
      <div>
        <p className="t-label num text-ink-2">404</p>
        <h1 className="t-title mt-3 text-ink">페이지를 찾을 수 없습니다</h1>
      </div>
      <p className="t-lead mt-4 max-w-xl text-ink-2">
        주소가 바뀌었거나 없어진 페이지입니다. 첫 화면에서 다시 찾아 주세요.
      </p>
      <div>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-stole px-7 text-base font-semibold text-canvas transition-colors hover:bg-stole-deep"
        >
          첫 화면으로
        </Link>
      </div>
    </Slide>
  );
}
