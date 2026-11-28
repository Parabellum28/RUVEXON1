"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, select, textarea, label, summary, [data-cursor]";

export default function RobotCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressing, setPressing] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setEnabled(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    document.body.classList.add("robot-cursor-on");

    let visible = false;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let velocityX = 0;
    let velocityY = 0;
    let frame = 0;
    let pressingTimeout: number | undefined;

    const onMouseMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        cursor.style.opacity = "1";
      }
    };

    const onMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      setHovering(Boolean(target?.closest?.(INTERACTIVE_SELECTOR)));
    };

    const onMouseDown = () => {
      setPressing(true);
      window.clearTimeout(pressingTimeout);
      pressingTimeout = window.setTimeout(() => setPressing(false), 180);
    };

    const onMouseLeave = () => {
      visible = false;
      cursor.style.opacity = "0";
    };

    const onMouseEnter = () => {
      if (targetX >= 0) {
        visible = true;
        cursor.style.opacity = "1";
      }
    };

    const tick = () => {
      const previousX = currentX;
      const previousY = currentY;
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      velocityX = currentX - previousX;
      velocityY = currentY - previousY;

      const tilt = Math.max(-14, Math.min(14, velocityX * 0.9));
      const lookX = Math.max(-3, Math.min(3, velocityX * 0.35));
      const lookY = Math.max(-3, Math.min(3, velocityY * 0.35));

      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -58%) rotate(${tilt}deg)`;
      const pupils = cursor.querySelectorAll<HTMLElement>(".robot-cursor-pupil");
      pupils.forEach((pupil) => {
        pupil.style.transform = `translate(${lookX}px, ${lookY}px)`;
      });

      frame = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mousedown", onMouseDown);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(pressingTimeout);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mousedown", onMouseDown);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      document.body.classList.remove("robot-cursor-on");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`robot-cursor${hovering ? " is-hover" : ""}${pressing ? " is-press" : ""}`}
      ref={cursorRef}
    >
      <svg viewBox="0 0 32 32" width="30" height="30" focusable="false">
        <defs>
          <linearGradient id="robot-cursor-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#dbe4ee" />
          </linearGradient>
        </defs>
        <rect x="7" y="4" width="18" height="4" rx="2" fill="#c9d4e2" />
        <circle cx="16" cy="6" r="1.6" fill="#246BFD" />
        <path d="M6 12a10 10 0 0 1 20 0v9a10 10 0 0 1-20 0z" fill="url(#robot-cursor-body)" stroke="#b9c6d8" strokeWidth="1" />
        <path d="M9.5 11.5h13" stroke="#eef3fa" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="11" y="14.5" width="4.4" height="5" rx="2.2" fill="#246BFD" className="robot-cursor-eye" />
        <rect x="16.6" y="14.5" width="4.4" height="5" rx="2.2" fill="#246BFD" className="robot-cursor-eye" />
        <g className="robot-cursor-pupil" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <rect x="12.4" y="16" width="1.6" height="2" rx="0.8" fill="#ffffff" opacity="0.85" />
        </g>
        <g className="robot-cursor-pupil" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
          <rect x="18" y="16" width="1.6" height="2" rx="0.8" fill="#ffffff" opacity="0.85" />
        </g>
        <path d="M13.5 23.5h5" stroke="#9fb0c6" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="4" y="17" width="2.4" height="6" rx="1.2" fill="#c9d4e2" />
        <rect x="25.6" y="17" width="2.4" height="6" rx="1.2" fill="#c9d4e2" />
      </svg>
    </div>
  );
}
