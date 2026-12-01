export default function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="border-y border-rule py-12">
      <p className="font-myeongjo text-lg font-semibold text-ink">{title}</p>
      {description && (
        <p className="mt-1.5 max-w-md text-[15px] text-ink-2">{description}</p>
      )}
    </div>
  );
}
