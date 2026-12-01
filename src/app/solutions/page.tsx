import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/data/catalog";
import { PageHero, SectionHeading, SolutionCard } from "@/components/sections/Sections";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Explore RUVEXON solutions across Industry 4.0, Industrial IoT, AI, smart agriculture, enterprise systems and water management.",
  alternates: { canonical: new URL("/solutions", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
};

export default function SolutionsPage() {
  return <main><PageHero eyebrow="CONNECTED SYSTEMS / PRACTICAL INTELLIGENCE" title="Engineering for a world in motion." description="Explore connected, intelligent solutions for industrial operations, agriculture, robotics and essential infrastructure." breadcrumbs={[{ label: "Solutions" }]} badge="02" />
    <section className="section"><div className="container"><div className="section-heading-row"><SectionHeading eyebrow="OUR SOLUTION AREAS" title="Find the right starting point." description="Each area can stand alone or connect with the systems around it. The right scope depends on your operating environment and goals." /><span className="section-side-note"><span className="blue-dot" /> 07 AREAS OF FOCUS</span></div><div className="solution-grid solution-grid-large">{solutions.map((solution) => <SolutionCard key={solution.slug} solution={solution} />)}</div></div></section>
    <section className="section approach-band"><div className="container approach-layout"><span className="eyebrow">HOW WE THINK</span><h2>Start with the system.<br />Then choose the technology.</h2><p>Our approach begins with the operation, interfaces and people involved. Technology choices follow from the needs of the system, not the other way around.</p><Link className="text-button" href="/engineering-services">Explore our engineering approach <ArrowRight size={16} /></Link></div></section>
  </main>;
}
