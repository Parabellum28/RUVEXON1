"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { showcaseVideos, showcaseVideoSrc, type ShowcaseVideo } from "@/data/showcase-videos";

export default function VideoShowcase() {
  const setRef = useRef<HTMLDivElement>(null);
  const [missing, setMissing] = useState<Set<string>>(new Set());
  const [paused, setPaused] = useState(false);
  const [copies, setCopies] = useState(2);
  const [setWidth, setSetWidth] = useState(0);
  const [active, setActive] = useState<ShowcaseVideo | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const videos = useMemo(
    () => showcaseVideos.filter((video) => !missing.has(video.file)),
    [missing],
  );

  const markMissing = useCallback((file: string) => {
    setMissing((current) => {
      if (current.has(file)) return current;
      const next = new Set(current);
      next.add(file);
      return next;
    });
  }, []);

  // Duplicate the set enough times that one full set is always wider than
  // the viewport, so the translateX(-setWidth) loop never reveals a gap.
  useEffect(() => {
    const measure = () => {
      const set = setRef.current;
      if (!set) return;
      const width = set.scrollWidth;
      if (width <= 0) return;
      setSetWidth((current) => (current === width ? current : width));
      const needed = Math.max(2, Math.ceil((window.innerWidth + width) / width));
      setCopies((current) => (current === needed ? current : needed));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (setRef.current) observer.observe(setRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [videos.length]);

  const pause = useCallback(() => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    setPaused(true);
  }, []);

  const resume = useCallback(() => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 400);
  }, []);

  const resumeAfterTouch = useCallback(() => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 2600);
  }, []);

  useEffect(() => () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  if (videos.length === 0) return null;

  const reduced = Boolean(prefersReducedMotion);
  const trackStyle = {
    "--set-width": `${setWidth}px`,
  } as React.CSSProperties;

  const renderCard = (video: ShowcaseVideo, key: string, hidden: boolean) => (
    <article
      aria-hidden={hidden || undefined}
      className="showcase-card"
      key={key}
      tabIndex={hidden ? -1 : undefined}
    >
      <div className="showcase-video-wrap">
        <ShowcaseVideoPlayer
          file={video.file}
          paused={paused || reduced}
          reduced={reduced}
          onMissing={markMissing}
          title={video.title}
        />
        <div className="showcase-card-shade" aria-hidden="true" />
        <button
          aria-label={`Play ${video.title} with sound`}
          className="showcase-expand"
          onClick={() => setActive(video)}
          type="button"
        >
          <Maximize2 aria-hidden="true" size={14} />
        </button>
        <div className="showcase-card-meta">
          <span className="showcase-card-category">{video.category}</span>
          <h3>{video.title}</h3>
        </div>
      </div>
    </article>
  );

  return (
    <section
      aria-label="RUVEXON product showcase"
      className={`video-showcase${paused ? " is-paused" : ""}`}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resumeAfterTouch}
    >
      <div className="showcase-heading-band">
        <div className="container">
          <div className="section-heading showcase-heading">
            <span className="eyebrow">PRODUCT SHOWCASE</span>
            <h2>RUVEXON <span className="showcase-title-accent">in Action</span></h2>
            <p>Explore our drones, robotics, automation systems and intelligent machines in motion.</p>
          </div>
        </div>
      </div>
      <div className={`showcase-viewport${reduced ? " is-reduced" : ""}`}>
        <div className="showcase-track" style={trackStyle}>
          {Array.from({ length: copies }).map((_, copyIndex) => (
            <div
              aria-hidden={copyIndex > 0 || undefined}
              className="showcase-set"
              key={copyIndex}
              ref={copyIndex === 0 ? setRef : undefined}
            >
              {videos.map((video) => renderCard(video, `${copyIndex}-${video.file}`, copyIndex > 0))}
            </div>
          ))}
        </div>
      </div>
      {active && (
        <div
          aria-label={`${active.title} video player`}
          aria-modal="true"
          className="showcase-modal"
          onClick={() => setActive(null)}
          role="dialog"
        >
          <div className="showcase-modal-inner" onClick={(event) => event.stopPropagation()}>
            <button
              aria-label="Close video"
              className="showcase-modal-close"
              onClick={() => setActive(null)}
              type="button"
            >
              <X aria-hidden="true" size={18} />
            </button>
            <video
              autoPlay
              className="showcase-modal-video"
              controls
              playsInline
              preload="metadata"
              src={showcaseVideoSrc(active.file)}
            />
            <p className="showcase-modal-title">{active.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function ShowcaseVideoPlayer({
  file,
  paused,
  reduced,
  onMissing,
  title,
}: {
  file: string;
  paused: boolean;
  reduced: boolean;
  onMissing: (file: string) => void;
  title: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        inView.current = entries[0]?.isIntersecting ?? false;
        if (inView.current && !paused && !reduced) {
          element.play().catch(() => {});
        } else {
          element.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [paused, reduced]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (paused || reduced) element.pause();
    else if (inView.current) element.play().catch(() => {});
  }, [paused, reduced]);

  return (
    <video
      aria-label={`${title} demonstration`}
      className="showcase-video"
      loop
      muted
      onError={() => onMissing(file)}
      playsInline
      preload="metadata"
      ref={ref}
    >
      <source src={showcaseVideoSrc(file)} type="video/webm" onError={() => onMissing(file)} />
    </video>
  );
}
