import type { ReactNode } from "react";

export type LandingStep = {
  title: string;
  description: string;
  // Optional until the icon set is supplied; the red tile renders either way.
  icon?: ReactNode;
};

const LandingSteps = ({ steps }: { steps: LandingStep[] }) => {
  return (
    <ol className="flex flex-col gap-4 md:gap-8">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="flex items-center gap-4 rounded-2xl border border-neutral-400 p-4 md:rounded-none md:border-0 md:p-0"
        >
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white md:size-14 [&_svg]:size-6">
            {step.icon}
          </div>
          <div>
            <p className="font-bold text-neutral-900">
              {index + 1}. {step.title}
            </p>
            <p className="text-muted-foreground">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
};

export default LandingSteps;
