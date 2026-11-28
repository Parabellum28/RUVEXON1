"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { iotHub, type IoTGatewayVariant } from "@/data/iot-products";

type IoTLayer = (typeof iotHub.layers)[number];

export function IoTArchitecture({ layers }: { layers: readonly IoTLayer[] }) {
  const [selectedId, setSelectedId] = useState(layers[0]?.id ?? "");
  const selected = layers.find((layer) => layer.id === selectedId) ?? layers[0];

  if (!selected) return null;

  return (
    <div className="iot-architecture">
      <div className="iot-layer-list" role="group" aria-label="Select an IoT architecture layer">
        {layers.map((layer) => (
          <button
            className="iot-layer-button"
            type="button"
            key={layer.id}
            aria-pressed={selected.id === layer.id}
            aria-controls="iot-layer-detail"
            onClick={() => setSelectedId(layer.id)}
          >
            <span className="iot-layer-number">{layer.number}</span>
            <span className="iot-layer-label"><strong>{layer.title}</strong><small>{layer.summary}</small></span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
      <article className="iot-layer-detail" id="iot-layer-detail" aria-live="polite">
        <span className="eyebrow eyebrow-light">LAYER {selected.number}</span>
        <h3>{selected.title}</h3>
        <p>{selected.detail}</p>
        <ul>{selected.items.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="iot-layer-products">
          <span>RELATED PRODUCT AREAS</span>
          <p>{selected.products.join(" · ")}</p>
        </div>
      </article>
      <div className="iot-layer-flow" aria-label="Data typically flows from devices through connectivity and edge systems to applications">
        {layers.map((layer, index) => (
          <span className={selected.id === layer.id ? "is-selected" : ""} key={layer.id}>
            {layer.title.replace(" Layer", "")}
            {index < layers.length - 1 && <ArrowDown size={13} aria-hidden="true" />}
          </span>
        ))}
      </div>
    </div>
  );
}

export function IoTGatewayVariantSelector({ variants }: { variants: IoTGatewayVariant[] }) {
  const [selectedName, setSelectedName] = useState(variants[0]?.name ?? "");
  const selected = variants.find((variant) => variant.name === selectedName) ?? variants[0];

  if (!selected) return null;

  return (
    <div className="iot-variant-selector">
      <div className="iot-variant-options" role="group" aria-label="Agricultural IoT Gateway variants">
        {variants.map((variant) => (
          <button
            type="button"
            key={variant.name}
            aria-pressed={variant.name === selected.name}
            onClick={() => setSelectedName(variant.name)}
          >
            {variant.name}
          </button>
        ))}
      </div>
      <div className="iot-variant-description" aria-live="polite">
        <span className="eyebrow">COMMUNICATION PURPOSE</span>
        <h3>{selected.purpose}</h3>
        <p>{selected.details}</p>
      </div>
    </div>
  );
}
