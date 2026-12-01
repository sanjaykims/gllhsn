import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-night pb-[calc(3.5rem+env(safe-area-inset-bottom))] text-canvas sm:pb-0">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <blockquote>
          <p className="scripture max-w-2xl text-2xl leading-snug text-canvas sm:text-[1.75rem]">
            새 노래로 여호와께 노래하라
            <br />
            온 땅이여 여호와께 노래할지어다
          </p>
          <footer className="mt-3 text-[13px] text-canvas/60">시편 96:1</footer>
        </blockquote>
        <div className="mt-14 flex flex-col gap-6 border-t border-canvas/15 pt-8 text-[13px] text-canvas/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-semibold text-canvas">{site.choirName}</span>
            <span className="mx-2">·</span>
            {site.churchName} {site.service}
          </p>
          <a
            href={site.churchUrl}
            target="_blank"
            rel="noreferrer"
            className="-my-2 py-2 text-canvas/80 underline decoration-canvas/30 underline-offset-4 transition-colors hover:text-canvas hover:decoration-canvas"
          >
            {site.churchName} 홈페이지
          </a>
        </div>
      </div>
    </footer>
  );
}
