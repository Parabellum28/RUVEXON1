"use client";

import { useEffect, useRef } from "react";

export default function CardPointerGlow() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const card = markerRef.current?.parentElement;
    if (!card) return;

    let frame = 0;
    let latestEvent: PointerEvent | undefined;

    const updatePointerPosition = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      latestEvent = event;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!latestEvent) return;

        const bounds = card.getBoundingClientRect();
        if (bounds.width && bounds.height) {
          const x = Math.max(0, Math.min(100, ((latestEvent.clientX - bounds.left) / bounds.width) * 100));
          const y = Math.max(0, Math.min(100, ((latestEvent.clientY - bounds.top) / bounds.height) * 100));
          card.style.setProperty("--rainbow-x", `${x}%`);
          card.style.setProperty("--rainbow-y", `${y}%`);
        }

        latestEvent = undefined;
      });
    };

    const resetPointerPosition = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      latestEvent = undefined;
      card.style.removeProperty("--rainbow-x");
      card.style.removeProperty("--rainbow-y");
    };

    card.addEventListener("pointermove", updatePointerPosition);
    card.addEventListener("pointerleave", resetPointerPosition);

    return () => {
      card.removeEventListener("pointermove", updatePointerPosition);
      card.removeEventListener("pointerleave", resetPointerPosition);
      resetPointerPosition();
    };
  }, []);

  return <span ref={markerRef} className="rainbow-card-pointer" aria-hidden="true" />;
}
