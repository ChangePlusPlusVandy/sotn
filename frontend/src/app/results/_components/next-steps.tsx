import { Panel } from "./panel";
import { CONTENT } from "../content";

// The three steps the visitor can expect after submitting the form.
export const NextSteps = () => {
  return (
    <Panel label={CONTENT.nextSteps.label}>
      <ol className="flex flex-col gap-3 pt-3">
        {CONTENT.nextSteps.steps.map((step, index) => (
          <li key={step} className="flex items-center gap-3 text-sm text-ink">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-line bg-white text-xs font-medium">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </Panel>
  );
};
