"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { SmartAgricultureLayer, SmartAgricultureStage } from "@/data/smart-agriculture";

export function SmartAgricultureArchitecture({
  layers,
}: {
  layers: SmartAgricultureLayer[];
}) {
  const [activeId, setActiveId] = useState(layers[0]?.id ?? "");
  const activeLayer = layers.find((layer) => layer.id === activeId) ?? layers[0];

  if (!activeLayer) return null;

  return (
    <div className="smart-agri-architecture">
      <div className="smart-agri-layer-list" role="group" aria-label="Agriculture architecture layers">
        {layers.map((layer, index) => (
          <button
            className="smart-agri-layer-button"
            type="button"
            key={layer.id}
            aria-pressed={activeId === layer.id}
            onClick={() => setActiveId(layer.id)}
          >
            <span className="smart-agri-layer-number">0{index + 1}</span>
            <span className="smart-agri-layer-label">
              <strong>{layer.name}</strong>
              <small>{layer.items.slice(0, 2).join(" · ")}</small>
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
      <article className="smart-agri-layer-detail" aria-live="polite">
        <span className="eyebrow eyebrow-light">ACTIVE ARCHITECTURE LAYER</span>
        <h3>{activeLayer.name}</h3>
        <p>{activeLayer.description}</p>
        <ul>
          {activeLayer.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <span className="smart-agri-layer-footnote">Illustrative system pattern — validate devices, interfaces and data paths for the site.</span>
      </article>
    </div>
  );
}

export function SmartAgricultureWorkflow({
  steps,
}: {
  steps: SmartAgricultureStage[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] ?? steps[0];

  if (!activeStep) return null;

  return (
    <div className="smart-agri-workflow">
      <ol className="smart-agri-workflow-list" aria-label="Smart farming workflow">
        {steps.map((step, index) => (
          <li key={step.title}>
            <button
              type="button"
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            >
              <span>0{index + 1}</span>
              <strong>{step.title}</strong>
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
      <article className="smart-agri-workflow-detail" aria-live="polite">
        <span className="eyebrow">FIELD WORKFLOW / {String(activeIndex + 1).padStart(2, "0")}</span>
        <h3>{activeStep.title}</h3>
        <p>{activeStep.description}</p>
      </article>
    </div>
  );
}

export function SmartAgricultureVariantSelector({
  variants,
  label = "Select a variant",
}: {
  variants: { name: string; description: string }[];
  label?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVariant = variants[activeIndex] ?? variants[0];

  if (!activeVariant) return null;

  return (
    <div className="smart-agri-variant-selector">
      <div className="smart-agri-variant-options" role="group" aria-label={label}>
        {variants.map((variant, index) => (
          <button
            key={variant.name}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          >
            {variant.name}
          </button>
        ))}
      </div>
      <p className="smart-agri-variant-description" aria-live="polite">
        <strong>{activeVariant.name}</strong>
        {activeVariant.description}
      </p>
    </div>
  );
}

export function SmartIrrigationArchitecture({
  components,
}: {
  components: { name: string; description: string }[];
}) {
  const gateway = components.find((component) => component.name === "Gateway Controller");
  const fieldControllers = components.filter((component) => component !== gateway);

  return (
    <div className="smart-irrigation-architecture" aria-label="Illustrative smart irrigation system architecture">
      <div className="smart-irrigation-dashboard">Web / mobile dashboard integration</div>
      <ArrowDown className="smart-irrigation-dashboard-link" size={17} aria-hidden="true" />
      {gateway && (
        <article className="smart-irrigation-node smart-irrigation-gateway-node">
          <span>INTEGRATION LAYER</span>
          <h3>{gateway.name}</h3>
          <p>{gateway.description}</p>
        </article>
      )}
      <div className="smart-irrigation-branches">
        <span className="smart-irrigation-branch-line" aria-hidden="true" />
        <div className="smart-irrigation-field-nodes">
          {fieldControllers.map((component, index) => (
            <article className="smart-irrigation-node" key={component.name}>
              <span>0{index + 1} / FIELD CONTROLLER</span>
              <h3>{component.name}</h3>
              <p>{component.description}</p>
            </article>
          ))}
        </div>
      </div>
      <p className="smart-irrigation-caption">
        Illustrative control and status paths. The actual topology, communication and safeguards depend on the installation.
      </p>
    </div>
  );
}
