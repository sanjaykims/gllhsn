import Link from "next/link";

/** Section head in the hymnal style: double rule, myeongjo title, optional link. */
export default function SectionHeading({
  title,
  description,
  action,
  id,
}: {
  title: string;
  description?: string;
  action?: { href: string; label: string };
  id?: string;
}) {
  return (
    <div className="rule-double pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2
          id={id}
          className="font-myeongjo text-2xl font-bold text-ink sm:text-[1.75rem]"
        >
          {title}
        </h2>
        {action && (
          <Link
            href={action.href}
            className="border-b border-wine/40 pb-0.5 text-sm font-medium text-wine transition-colors hover:border-wine"
          >
            {action.label}
          </Link>
        )}
      </div>
      {description && (
        <p className="mt-2 max-w-xl text-[15px] text-ink-2">{description}</p>
      )}
    </div>
  );
}
