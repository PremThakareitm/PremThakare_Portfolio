import type { CSSProperties } from "react";
import { Lens } from "@/components/system/Lens";
import type { FlowStep } from "@/data/projects";

/** The path data takes through a project. A pulse runs along it; each node lights as it passes. */
export function ProjectFlow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flow" style={{ "--n": steps.length } as CSSProperties}>
      {steps.map((step, i) => (
        <li key={step.title} style={{ "--i": i } as CSSProperties}>
          <span aria-hidden className="flow-node" />
          <h3 className="text-[0.95rem] font-medium text-foreground">{step.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            <Lens simple={step.plain ?? step.note} technical={step.note} />
          </p>
        </li>
      ))}
    </ol>
  );
}
