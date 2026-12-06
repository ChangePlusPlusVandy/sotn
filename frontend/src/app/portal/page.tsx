import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { demoInquiry, demoProfile, events, inquirySteps, programs, resources } from "./portal-data";
import { mutedClass, panelClass, PortalHeader, PortalShell, ProgramCard, SectionHeading } from "./_components/portal-ui";

export default function PortalHomePage() {
  return (
    <PortalShell current="/portal">
      <PortalHeader title={`Welcome, ${demoProfile.firstName}`} description="Here’s where your inquiry stands and what to do next." />

      <section aria-labelledby="inquiry-heading" className={cn(panelClass, "flex flex-col gap-4")}>
        <h2 id="inquiry-heading" className="text-base leading-4 font-medium">Your inquiry</h2>
        <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {inquirySteps.map((step, index) => {
            const complete = index < demoInquiry.completedSteps;
            const current = index === demoInquiry.completedSteps;
            return (
              <li key={step} aria-current={current ? "step" : undefined} className="flex min-w-0 items-center gap-2 text-sm leading-4">
                <span aria-hidden="true" className={cn("flex size-7 shrink-0 items-center justify-center rounded-full border", complete ? "border-black bg-black text-white" : current ? "border-black" : "border-[#bcbec0] text-[#636359]")}>
                  {complete ? "✓" : index + 1}
                </span>
                <span className={cn(!complete && !current && "text-[#636359]")}>{step}</span>
                <span className="sr-only">{complete ? "Completed" : current ? "Current step" : "Pending"}</span>
              </li>
            );
          })}
        </ol>
        <p className={mutedClass}>{demoInquiry.note}</p>
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="flex min-w-0 flex-col gap-3">
          <SectionHeading title="Your matched programs" />
          <div className="grid gap-4 sm:grid-cols-2">
            {programs.filter((program) => program.matched).map((program) => <ProgramCard key={program.id} program={program} onDashboard />)}
          </div>
        </section>
        <section className="flex flex-col gap-3 rounded-xl bg-[#eceadb] p-5">
          <h2 className="text-base leading-4 font-medium">Your coordinator</h2>
          <p className="text-base leading-[18px]">{demoInquiry.coordinator}</p>
          <p className={mutedClass}>{demoInquiry.coordinatorRole}</p>
          <Button type="button" disabled variant="outline" className="h-[46px] rounded-xl border-[#bcbec0] bg-white text-base text-black disabled:opacity-100">Send a message</Button>
        </section>
      </div>

      <section className="flex flex-col gap-3">
        <SectionHeading title="Recommended for you" futureLink="All resources" />
        <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {resources.map((resource) => (
            <article key={resource.title} className={cn(panelClass, "flex flex-col gap-3")}>
              <div className="flex items-center justify-between gap-2">
                <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-xl bg-[#eceadb] font-medium">↓</span>
                <span className="rounded-full bg-[#eceadb] px-2.5 py-1 text-sm leading-4">{resource.kind}</span>
              </div>
              <h3 className="text-base leading-4 font-medium">{resource.title}</h3>
              <p className={mutedClass}>{resource.program}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeading title="Upcoming near you" futureLink="All events" />
        <ul className="divide-y divide-[#bcbec0] overflow-hidden rounded-xl border border-[#bcbec0]">
          {events.map((event) => (
            <li key={event.title} className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 text-sm leading-4">
              <div className="min-w-0 flex-1">
                <p>{event.title}</p>
                <p className={cn(mutedClass, "mt-1")}>{event.location}</p>
              </div>
              <time dateTime={event.dateTime} className={mutedClass}>{event.date}</time>
            </li>
          ))}
        </ul>
      </section>
    </PortalShell>
  );
}
