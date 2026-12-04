import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { demoProfile, type PortalProgram } from "../portal-data";

const navigation = [
  { label: "Home", href: "/portal" },
  { label: "Programs", href: "/portal/programs" },
  { label: "Resources", href: null },
  { label: "Events", href: null },
  { label: "Messages", href: null },
  { label: "My profile", href: null },
] as const;

export const panelClass = "rounded-xl border border-[#bcbec0] bg-white p-5";
export const mutedClass = "text-sm leading-4 text-[#636359]";
export const sectionHeadingClass = "text-2xl leading-7 font-medium tracking-[-0.48px]";

export function PortalShell({
  current,
  children,
}: {
  current: "/portal" | "/portal/programs";
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-black lg:flex-row">
      <aside className="flex shrink-0 flex-col justify-between gap-6 bg-[#eceadb] px-6 py-8 lg:w-[323px] lg:px-8 lg:py-12">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="relative h-20 w-[142px]">
              <Image
                src="/portal/sotn-logo.png"
                alt="Special Olympics Tennessee"
                fill
                sizes="142px"
                className="object-contain"
              />
            </div>
            <p className="text-2xl font-medium tracking-[-0.48px]">Resource Portal</p>
            <p className={mutedClass}>Your programs, materials, and next steps.</p>
          </div>
          <nav aria-label="Resource portal" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:flex-col">
            {navigation.map(({ label, href }) => {
              const active = href === current;
              const style = cn(
                "rounded-xl border px-3 py-3 text-sm leading-4",
                active ? "border-black bg-black text-white" : "border-[#bcbec0] bg-white text-black",
              );
              return href ? (
                <Link key={label} href={href} aria-current={active ? "page" : undefined} className={cn(style, !active && "hover:bg-[#f7f6ef]")}>
                  {label}
                </Link>
              ) : (
                <span key={label} aria-disabled="true" className={cn(style, "cursor-not-allowed")} title="This page is not implemented yet">
                  {label}
                </span>
              );
            })}
          </nav>
        </div>
        <div className="rounded-xl border border-[#bcbec0] bg-white p-3 text-sm leading-4">
          <p>{demoProfile.name}</p>
          <p className={cn(mutedClass, "mt-1")}>{demoProfile.role} · {demoProfile.region}</p>
        </div>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col gap-6 p-6 lg:p-12">{children}</main>
    </div>
  );
}

export function PortalHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-4xl leading-[41px] font-bold tracking-[-0.72px]">{title}</h1>
        <span className="rounded-full bg-[#eceadb] px-3 py-1 text-xs">Demo data</span>
      </div>
      <p className={mutedClass}>{description}</p>
    </header>
  );
}

export function ProgramCard({ program, onDashboard = false }: { program: PortalProgram; onDashboard?: boolean }) {
  return (
    <article id={onDashboard ? undefined : program.id} className={cn(panelClass, "flex min-w-0 scroll-mt-6 flex-col gap-2")}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base leading-4 font-medium">{program.title}</h3>
        {program.matched && <span className="shrink-0 rounded-full bg-[#eceadb] px-2.5 py-1 text-sm leading-4">Matched</span>}
      </div>
      <p className={mutedClass}>{program.summary}</p>
      {onDashboard ? (
        <Link href={`/portal/programs#${program.id}`} className="text-sm leading-4 underline-offset-4 hover:underline">View program →</Link>
      ) : (
        // Program detail is a separate Figma page, not part of this assignment.
        <span aria-disabled="true" className="cursor-not-allowed text-sm leading-4" title="Program details are not implemented yet">View program →</span>
      )}
    </article>
  );
}

export function SectionHeading({ title, futureLink }: { title: string; futureLink?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <h2 className={sectionHeadingClass}>{title}</h2>
      {futureLink && <span aria-disabled="true" className="cursor-not-allowed text-sm leading-4" title="This page is not implemented yet">{futureLink} →</span>}
    </div>
  );
}
