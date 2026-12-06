import { getPrograms, parseRole } from "@/lib/programs";
import { CONTENT } from "../content";
import { Panel } from "./panel";
import { ProgramRow } from "./program-row";

// Programs for the visitor's role, which comes from the URL (/results?role=athlete).
// It reads searchParams and calls the backend, which both happen at request time, so the
// page renders this inside <Suspense> and the rest of the page can load without waiting.
export const MatchedPrograms = async ({
  searchParams,
}: {
  searchParams: PageProps<"/results">["searchParams"];
}) => {
  const role = parseRole((await searchParams).role);
  // Without a known role there is nothing to match, so show no card.
  if (!role) return null;

  const programs = await getPrograms(role);

  if (programs === null) {
    return (
      <Panel label={CONTENT.programs.label}>
        <p className="pt-1 text-sm text-ink-muted">{CONTENT.programs.loadError}</p>
      </Panel>
    );
  }
  if (programs.length === 0) return null;

  return (
    <Panel label={CONTENT.programs.label} description={CONTENT.programs.intro}>
      <ul className="flex flex-col gap-2 pt-4">
        {programs.map((program) => (
          <ProgramRow key={program.id} program={program} />
        ))}
      </ul>
    </Panel>
  );
};

// Shown while the programs are loading.
export const MatchedProgramsSkeleton = () => {
  return (
    <Panel label={CONTENT.programs.label}>
      <div className="flex animate-pulse flex-col gap-2 pt-4" aria-hidden>
        <div className="h-[54px] rounded-lg bg-muted" />
        <div className="h-[54px] rounded-lg bg-muted" />
      </div>
    </Panel>
  );
};
