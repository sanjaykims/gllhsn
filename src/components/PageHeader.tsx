/** Title block for inner pages: the page's one h1, set like a hymnal section opener. */
export default function PageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:pt-16">
      <h1 className="font-myeongjo text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mt-4 max-w-xl text-base text-ink-2 sm:text-lg">
          {description}
        </p>
      )}
    </header>
  );
}
