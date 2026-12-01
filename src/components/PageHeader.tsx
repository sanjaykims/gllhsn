/** Title block for inner pages: the page's one h1 above a thin rule. */
export default function PageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-12 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 pb-6 pt-16 sm:pt-24">
        <h1 className="t-title text-ink">{title}</h1>
        {description && (
          <p className="t-lead mt-5 max-w-2xl text-ink-2">{description}</p>
        )}
      </div>
    </header>
  );
}
