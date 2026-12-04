import { programs } from "../portal-data";
import { PortalHeader, PortalShell, ProgramCard } from "../_components/portal-ui";

export default function PortalProgramsPage() {
  return (
    <PortalShell current="/portal/programs">
      <PortalHeader title="Programs" description="Every way to get involved with Special Olympics Tennessee." />
      <section aria-label="All programs" className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {programs.map((program) => <ProgramCard key={program.id} program={program} />)}
      </section>
    </PortalShell>
  );
}
