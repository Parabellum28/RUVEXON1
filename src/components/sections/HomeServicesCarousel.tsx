"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import CardPointerGlow from "@/components/ui/CardPointerGlow";
import { homeServices } from "@/data/home-services";

export default function HomeServicesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [pageStops, setPageStops] = useState([0]);
  const [activePage, setActivePage] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const updatePages = useCallback(() => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild as HTMLElement | null;
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const visibleCards = Math.max(1, Math.floor((track.clientWidth + gap) / (firstCard.offsetWidth + gap)));
    const maxStart = Math.max(0, homeServices.length - visibleCards);
    const stride = visibleCards;
    const stops = [0];

    for (let start = stride; start < maxStart; start += stride) {
      stops.push(start);
    }
    if (maxStart > 0 && stops[stops.length - 1] !== maxStart) {
      stops.push(maxStart);
    }

    setPageStops(stops);
    setActivePage((current) => Math.min(current, stops.length - 1));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(updatePages);
    observer.observe(track);
    updatePages();
    return () => observer.disconnect();
  }, [updatePages]);

  const scrollToPage = (page: number) => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild as HTMLElement | null;
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = firstCard.offsetWidth + gap;
    const nextPage = Math.max(0, Math.min(page, pageStops.length - 1));
    track.scrollTo({
      left: pageStops[nextPage] * step,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
    setActivePage(nextPage);
  };

  const updateActivePage = () => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild as HTMLElement | null;
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = firstCard.offsetWidth + gap;
    const firstVisible = Math.round(track.scrollLeft / step);
    const page = pageStops.reduce((closest, stop, index) =>
      Math.abs(stop - firstVisible) < Math.abs(pageStops[closest] - firstVisible) ? index : closest, 0);
    setActivePage(page);
  };

  return (
    <div className="home-services-carousel">
      <div
        aria-label="RUVEXON services"
        aria-roledescription="carousel"
        className="home-services-track"
        onScroll={updateActivePage}
        ref={trackRef}
        role="region"
      >
        {homeServices.map((service) => (
          <article className="home-service-card rainbow-card" key={service.title} role="group" aria-roledescription="slide">
            <CardPointerGlow />
            <div className="home-service-image">
              <Image
                alt={service.imageAlt}
                fill
                sizes="(min-width: 1200px) 220px, (min-width: 851px) 25vw, (min-width: 561px) 40vw, 82vw"
                src={service.image}
              />
              <span className="home-service-image-shade" aria-hidden="true" />
            </div>
            <div className="home-service-copy">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link className="home-service-link" href={service.href}>
                Explore Service <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="home-services-navigation">
        <div className="home-services-pagination" aria-label="Choose a service page" role="group">
          {pageStops.map((start, index) => (
            <button
              aria-current={index === activePage ? "true" : undefined}
              aria-label={`Show services starting at item ${start + 1}`}
              className={`home-services-dot${index === activePage ? " is-active" : ""}`}
              key={start}
              onClick={() => scrollToPage(index)}
              type="button"
            />
          ))}
        </div>
        <div className="home-services-arrows">
          <button
            aria-label="Previous services"
            className="home-services-arrow"
            disabled={activePage === 0}
            onClick={() => scrollToPage(activePage - 1)}
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={18} />
          </button>
          <button
            aria-label="Next services"
            className="home-services-arrow"
            disabled={activePage === pageStops.length - 1}
            onClick={() => scrollToPage(activePage + 1)}
            type="button"
          >
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
