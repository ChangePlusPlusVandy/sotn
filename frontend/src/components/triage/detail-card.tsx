import type { ReactNode } from "react";

export const DetailCard = ({ title, children }: { title: string; children: ReactNode }) => {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-sotn-grey-light bg-white p-8">
      <h2 className="text-2xl font-medium">{title}</h2>
      {children}
    </section>
  );
};
