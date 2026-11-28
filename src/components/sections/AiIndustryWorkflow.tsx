"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { AiIndustryStage } from "@/data/ai-industry";

export default function AiIndustryWorkflow({ steps }: { steps: AiIndustryStage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];

  if (!activeStep) return null;

  return (
    <div className="ai-workflow">
      <ol className="ai-workflow-steps" aria-label="Workflow stages">
        {steps.map((step, index) => (
          <li key={step.title}>
            <button
              type="button"
              aria-pressed={activeIndex === index}
              aria-controls="ai-workflow-detail"
              onClick={() => setActiveIndex(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step.title}</strong>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
      <section className="ai-workflow-detail" id="ai-workflow-detail" aria-live="polite">
        <span className="eyebrow eyebrow-light">STAGE {String(activeIndex + 1).padStart(2, "0")}</span>
        <h3>{activeStep.title}</h3>
        <p>{activeStep.description}</p>
      </section>
    </div>
  );
}
