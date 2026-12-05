import type { ReactNode } from "react";

// The white rounded card with a small uppercase label used on the results page.
export const Panel = ({
  label,
  description,
  children,
}: {
  label: string;
  description?: string;
  children: ReactNode;
}) => {
  return (
    <section className="rounded-2xl border border-line bg-white p-6">
      <h2 className="text-xs leading-4 font-medium text-ink-muted uppercase tracking-wider">
        {label}
      </h2>
      {description && <p className="pt-1 text-sm text-ink-muted">{description}</p>}
      {children}
    </section>
  );
};
