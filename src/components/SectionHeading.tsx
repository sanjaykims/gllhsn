import Link from "next/link";

/** Section head: a plain title, an optional line under it, an optional link. */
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
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id={id} className="t-section text-ink">
          {title}
        </h2>
        {action && (
          <Link
            href={action.href}
            className="group inline-flex items-center gap-1 text-[15px] font-medium text-stole"
          >
            {action.label}
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        )}
      </div>
      {description && (
        <p className="mt-2 max-w-xl text-base text-ink-2">{description}</p>
      )}
    </div>
  );
}
