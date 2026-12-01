export default function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl bg-celadon-soft px-7 py-12 sm:px-10 sm:py-16">
      <p className="text-xl font-semibold text-ink">{title}</p>
      {description && (
        <p className="mt-2 max-w-md text-base text-ink-2">{description}</p>
      )}
    </div>
  );
}
