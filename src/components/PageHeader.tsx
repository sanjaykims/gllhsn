import Slide from "@/components/Slide";

/** The first slide of an inner page: the page's one h1 and a short lead. */
export default function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <Slide hint split>
      <h1 className="t-display text-ink">{title}</h1>
      {description && <p className="t-lead mt-6 max-w-2xl text-ink-2">{description}</p>}
      {children && <div className="mt-8">{children}</div>}
    </Slide>
  );
}
