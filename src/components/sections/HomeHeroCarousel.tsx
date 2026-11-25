"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { homeHeroSlides } from "@/data/home-hero";

type HomeHeroCarouselProps = {
  intervalMs?: number;
};

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 56,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -56,
    transition: { duration: 0.42, ease: "easeIn" as const },
  }),
};

export default function HomeHeroCarousel({
  intervalMs = 6500,
}: HomeHeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isPaused = isHovered || isFocused;
  const activeSlide = homeHeroSlides[activeIndex];

  const goToSlide = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    setDirection(nextIndex > activeIndex ? 1 : -1);
    setActiveIndex(nextIndex);
  };

  const showNext = () => {
    setDirection(1);
    setActiveIndex((index) => (index + 1) % homeHeroSlides.length);
  };

  const showPrevious = () => {
    setDirection(-1);
    setActiveIndex((index) => (index - 1 + homeHeroSlides.length) % homeHeroSlides.length);
  };

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((index) => (index + 1) % homeHeroSlides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [activeIndex, intervalMs, isPaused, prefersReducedMotion]);

  return (
    <section
      className={`home-hero-carousel${isPaused ? " is-paused" : ""}`}
      aria-label="RUVEXON engineering solutions"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsFocused(false);
        }
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const startX = touchStartX.current;
        const endX = event.changedTouches[0]?.clientX;
        touchStartX.current = null;
        if (startX === null || endX === undefined) return;
        const distance = endX - startX;
        if (Math.abs(distance) < 48) return;
        if (distance < 0) showNext();
        else showPrevious();
      }}
    >
      <div className="home-hero-track">
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.article
            key={activeSlide.id}
            className="home-hero-slide"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeIndex + 1} of ${homeHeroSlides.length}: ${activeSlide.eyebrow}`}
          >
            <div className="home-hero-copy">
              <div className="home-hero-copy-content">
                <span className="home-hero-eyebrow">
                  <i aria-hidden="true" />
                  {activeSlide.eyebrow}
                </span>
                <h1>
                  {activeSlide.headline.map((part, index) => (
                    <span
                      className={part.highlighted ? "is-highlighted" : undefined}
                      key={`${activeSlide.id}-headline-${index}`}
                    >
                      {part.text}
                    </span>
                  ))}
                </h1>
                <p>{activeSlide.description}</p>
                <Link className="home-hero-cta" href={activeSlide.href}>
                  {activeSlide.action}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="home-hero-image">
              <motion.div
                className="home-hero-image-motion"
                initial={{ scale: prefersReducedMotion ? 1 : 1.035 }}
                animate={{ scale: 1 }}
                transition={{ duration: prefersReducedMotion ? 0 : 1.1, ease: "easeOut" }}
              >
                <Image
                  alt={activeSlide.imageAlt}
                  className="home-hero-photo"
                  fill
                  priority={activeIndex === 0}
                  sizes="(max-width: 800px) 100vw, 50vw"
                  src={activeSlide.image}
                />
              </motion.div>
              <div className="home-hero-image-shade" aria-hidden="true" />
              <span className="home-hero-image-label" aria-hidden="true">
                <i>0{activeIndex + 1}</i>
                / 0{homeHeroSlides.length} &nbsp;·&nbsp; {activeSlide.eyebrow}
              </span>
            </div>
          </motion.article>
        </AnimatePresence>
        <div className="home-hero-controls">
          <nav className="home-hero-pagination" aria-label="Choose a slide">
            {homeHeroSlides.map((slide, index) => (
              <button
                aria-label={`Go to slide ${index + 1}: ${slide.eyebrow}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`home-hero-indicator${index === activeIndex ? " is-active" : ""}`}
                key={slide.id}
                onClick={() => goToSlide(index)}
                type="button"
              >
                <span>
                  {index === activeIndex && (
                    <span
                      className="home-hero-progress"
                      key={activeSlide.id}
                      style={{ animationDuration: `${intervalMs}ms` }}
                    />
                  )}
                </span>
              </button>
            ))}
          </nav>
        </div>
        <div className="home-hero-arrows">
          <button
            aria-label="Previous slide"
            className="home-hero-arrow"
            onClick={showPrevious}
            type="button"
          >
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <button
            aria-label="Next slide"
            className="home-hero-arrow"
            onClick={showNext}
            type="button"
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
