import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { CONTENT, LINKS } from "./content";
import { MatchedPrograms, MatchedProgramsSkeleton } from "./_components/matched-programs";
import { NextSteps } from "./_components/next-steps";

// Shown after the intake form is submitted. The visitor's role is passed in the URL,
// for example /results?role=athlete, and decides which programs are suggested.
const ResultsPage = ({ searchParams }: PageProps<"/results">) => {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl px-6 py-10">
        <div className="flex flex-col items-center text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-brand">
            <Check className="size-7 text-white" aria-hidden />
          </span>
          <h1 className="pt-6 text-3xl font-bold tracking-tight text-ink">{CONTENT.heading}</h1>
          <p className="pt-2 text-base text-ink-muted">{CONTENT.subheading}</p>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <Suspense fallback={<MatchedProgramsSkeleton />}>
            <MatchedPrograms searchParams={searchParams} />
          </Suspense>

          <NextSteps />
        </div>

        <div className="flex justify-center pt-6">
          <Button asChild className="h-10 gap-2 bg-brand px-6 text-white hover:bg-brand/90">
            <Link href={LINKS.portal}>
              {CONTENT.portal}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </main>
    </>
  );
};

export default ResultsPage;
