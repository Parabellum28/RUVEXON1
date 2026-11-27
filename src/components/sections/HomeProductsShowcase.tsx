"use client";

import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProductCard, SectionHeading } from "@/components/sections/Sections";

type HomeProduct = Parameters<typeof ProductCard>[0]["product"];

type HomeProductsShowcaseProps = {
  products: HomeProduct[];
  description: string;
};

export default function HomeProductsShowcase({ products, description }: HomeProductsShowcaseProps) {
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion !== false || products.length < 2) return;

    let disposed = false;
    let revertContext: (() => void) | undefined;
    let refreshFrame: number | undefined;

    const initialize = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      const pinElement = pinRef.current;
      const stageElement = stageRef.current;
      const progressElement = progressRef.current;
      if (disposed || !pinElement || !stageElement || !progressElement) return;

      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        const slides = gsap.utils.toArray<HTMLElement>(".home-products-scroll-slide", stageElement);
        if (slides.length < 2) return;

        gsap.set(slides, { autoAlpha: 0, y: 18 });
        gsap.set(slides[0], { autoAlpha: 1, y: 0 });
        gsap.set(progressElement, { scaleX: 0, transformOrigin: "left center" });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: pinElement,
            pin: pinElement,
            start: () => {
              const header = document.querySelector<HTMLElement>(".site-header");
              const headerHeight = header?.getBoundingClientRect().height ?? 0;
              return `top top+=${Math.round(headerHeight)}`;
            },
            end: () => `+=${Math.round(window.innerHeight * products.length * 0.45)}`,
            scrub: 0.4,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            pinSpacing: true,
            onUpdate: (trigger) => {
              const step = trigger.progress * products.length;
              const nextIndex = Math.min(
                products.length - 1,
                Math.max(0, Math.floor(step + 0.15)),
              );
              if (nextIndex !== activeIndexRef.current) {
                activeIndexRef.current = nextIndex;
                setActiveIndex(nextIndex);
              }
            },
          },
        });

        slides.forEach((slide, index) => {
          if (index === 0) return;
          const transitionAt = index - 0.3;
          timeline
            .to(slides[index - 1], {
              autoAlpha: 0,
              y: -18,
              duration: 0.3,
              ease: "none",
            }, transitionAt)
            .to(slide, {
              autoAlpha: 1,
              y: 0,
              duration: 0.3,
              ease: "none",
            }, transitionAt);
        });

        timeline.to(progressElement, {
          scaleX: 1,
          duration: products.length,
          ease: "none",
        }, 0);
      }, pinElement);

      revertContext = () => context.revert();
      refreshFrame = window.requestAnimationFrame(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
    };

    void initialize();

    return () => {
      disposed = true;
      if (refreshFrame !== undefined) window.cancelAnimationFrame(refreshFrame);
      revertContext?.();
    };
  }, [prefersReducedMotion, products.length]);

  const stepProduct = (direction: -1 | 1) => {
    const nextIndex = (activeIndex + direction + products.length) % products.length;
    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
  };
  const totalLabel = String(products.length).padStart(2, "0");

  return (
    <div
      aria-label="Featured products"
      className={`home-products-pin${prefersReducedMotion ? " is-static" : ""}`}
      ref={pinRef}
      role="region"
    >
      <div className="section-heading-row home-products-heading">
        <SectionHeading
          eyebrow="FEATURED PRODUCTS"
          title="Purposeful building blocks."
          description={description}
        />
        <Link href="/products" className="text-button">
          View full product catalogue <ArrowRight size={16} />
        </Link>
      </div>

      <div className="home-products-stage" ref={stageRef}>
        {products.map((product, index) => (
          <div
            aria-hidden={index !== activeIndex}
            aria-label={`Product ${index + 1} of ${products.length}: ${product.name}`}
            aria-roledescription="product"
            className={`home-products-scroll-slide${index === activeIndex ? " is-current" : ""}`}
            key={product.name}
            role="group"
          >
            <ProductCard
              product={product}
              index={index}
              href="/products"
              actionLabel="View in catalogue"
            />
          </div>
        ))}
      </div>

      <div className="home-products-status">
        <div className="home-products-counter" aria-live="polite" aria-atomic="true">
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className="home-products-total"> / {totalLabel}</span>
        </div>
        <div
          aria-label="Product sequence progress"
          aria-valuemax={products.length}
          aria-valuemin={1}
          aria-valuenow={activeIndex + 1}
          className="home-products-progress-track"
          role="progressbar"
        >
          <span
            className="home-products-progress-fill"
            ref={progressRef}
            style={prefersReducedMotion
              ? { transform: `scaleX(${(activeIndex + 1) / products.length})` }
              : undefined}
          />
        </div>
        {prefersReducedMotion ? (
          <div className="home-products-controls">
            <button
              aria-label="Previous product"
              className="home-products-step-button"
              onClick={() => stepProduct(-1)}
              type="button"
            >
              <ArrowLeft aria-hidden="true" size={17} />
            </button>
            <button
              aria-label="Next product"
              className="home-products-step-button"
              onClick={() => stepProduct(1)}
              type="button"
            >
              <ArrowRight aria-hidden="true" size={17} />
            </button>
          </div>
        ) : (
          <span className="home-products-scroll-cue">
            Scroll to explore <ArrowDown aria-hidden="true" size={15} />
          </span>
        )}
      </div>
    </div>
  );
}
