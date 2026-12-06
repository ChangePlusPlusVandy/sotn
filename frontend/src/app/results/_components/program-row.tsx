import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Program } from "@/lib/programs";
import { CONTENT, LINKS } from "../content";

// One program in the "Programs that fit you" list.
export const ProgramRow = ({ program }: { program: Program }) => {
  return (
    <li className="flex items-center justify-between gap-3 rounded-lg border border-line bg-white p-2.5">
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{program.name}</p>
        {program.description && (
          <p className="line-clamp-1 text-[11px] leading-[16.5px] text-ink-muted">
            {program.description}
          </p>
        )}
      </div>
      <Button asChild variant="outline" className="h-8 rounded-md border-line px-3 text-xs text-ink">
        <Link href={LINKS.startProgram}>{CONTENT.programs.start}</Link>
      </Button>
    </li>
  );
};
