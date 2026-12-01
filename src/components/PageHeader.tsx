/** Title block for inner pages: the page's one h1 on a quiet celadon wash. */
export default function PageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-14 bg-gradient-to-b from-celadon-soft to-canvas">
      <div className="mx-auto max-w-6xl px-5 pb-6 pt-16 sm:pt-24">
        <h1 className="t-title text-ink">{title}</h1>
        {description && (
          <p className="t-lead mt-5 max-w-2xl text-ink-2">{description}</p>
        )}
      </div>
    </header>
  );
}
