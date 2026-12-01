import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-ink pb-24 text-paper sm:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-myeongjo text-2xl font-bold">{site.choirName}</p>
          <p className="mt-1 text-sm text-paper/70">
            {site.churchName} · {site.service}
          </p>
        </div>
        <div className="text-sm text-paper/70 sm:text-right">
          <p className="font-myeongjo text-paper/90">{site.tagline}</p>
          <p className="mt-0.5">{site.verseRef}</p>
          <a
            href={site.churchUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block border-b border-paper/40 pb-0.5 text-paper transition-colors hover:border-paper"
          >
            {site.churchName} 홈페이지
          </a>
        </div>
      </div>
    </footer>
  );
}
