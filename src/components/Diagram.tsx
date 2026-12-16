import { useId, type ReactNode } from "react";

export function Diagram({
  title,
  description,
  height,
  children,
}: {
  title: string;
  description: string;
  height: number;
  children: ReactNode;
}) {
  const descriptionId = useId();
  return (
    <svg
      role="img"
      aria-label={title}
      aria-describedby={descriptionId}
      viewBox={`0 0 300 ${height}`}
      className="block h-auto w-full max-w-[450px] fill-current font-sans text-ink"
      fontSize="14"
    >
      <title>{title}</title>
      <desc id={descriptionId}>{description}</desc>
      {children}
    </svg>
  );
}

export function Figure({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-rule bg-paper-raised">
      <figcaption className="border-b border-rule px-4 py-3 font-serif text-xl text-ink">
        {title}
      </figcaption>
      <div className="space-y-4 px-4 py-4 font-sans text-sm text-ink-soft">
        {children}
      </div>
    </figure>
  );
}
