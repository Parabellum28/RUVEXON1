import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Boxes, Cpu } from "lucide-react";
import { platforms, products, productsDescription } from "@/data/catalog";
import { PlatformCard, SectionHeading } from "@/components/sections/Sections";
import HomeHeroCarousel from "@/components/sections/HomeHeroCarousel";
import HomeProductsShowcase from "@/components/sections/HomeProductsShowcase";
import HomeServicesCarousel from "@/components/sections/HomeServicesCarousel";
import DroneSystems from "@/components/sections/DroneSystems";
import VideoShowcase from "@/components/sections/VideoShowcase";
import { Reveal } from "@/components/ui/Reveal";

const featuredProductNames = new Set([
  "Industrial IoT gateway",
  "Industrial vibration sensor",
  "Temperature monitoring sensor",
  "AI vision camera",
  "Soil moisture sensor",
  "NPK sensor",
  "Digital water meter",
  "Robotics software platforms",
]);

export const metadata: Metadata = {
  alternates: {
    canonical: new URL("/", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString(),
  },
};
export default function Home() {
  const featuredProducts = products.filter((product) => featuredProductNames.has(product.name));

  return <main>
    <HomeHeroCarousel />

    <section className="home-services section section-tight" aria-label="RUVEXON services">
      <div className="container">
        <div className="home-services-heading">
          <div>
            <span className="eyebrow">CONNECTED SERVICES</span>
            <h2>Explore our service areas.</h2>
            <p>Discover solutions across industrial operations, AI, agriculture, enterprise systems, water and robotics.</p>
          </div>
          <div className="home-services-heading-mark" aria-hidden="true">R / 08</div>
        </div>
        <HomeServicesCarousel />
      </div>
    </section>

    <section className="section platforms-section" aria-label="Robotics platforms">
      <div className="container">
        <div className="section-heading-row"><SectionHeading eyebrow="ROBOTICS PLATFORMS" title="From virtual trial to real-world learning." description="Three complementary platform concepts, each with a distinct role in the robotics lifecycle." /><Link href="/platforms/simlabs" className="text-button">Explore our platforms <ArrowRight size={16} /></Link></div>
        <div className="platform-grid">{platforms.map((platform, index) => <Reveal key={platform.slug} delay={index * 0.08}><PlatformCard platform={platform} /></Reveal>)}</div>
        <div className="workflow-bar"><span className="workflow-label">A CONTINUOUS ENGINEERING LOOP</span><div className="workflow-steps" role="list" aria-label="Robotics lifecycle"><span role="listitem">SIMULATE</span><i aria-hidden="true" /><span role="listitem">DEPLOY</span><i aria-hidden="true" /><span role="listitem">OPERATE</span><i aria-hidden="true" /><span role="listitem">LEARN</span><i aria-hidden="true" /><span role="listitem">SIMULATE AGAIN</span></div></div>
      </div>
    </section>

    <DroneSystems />

    <section className="section leadership-section" aria-labelledby="leadership-heading">
      <div className="container">
        <div className="leadership-heading">
          <span className="eyebrow">WHY RUVEXON</span>
          <h2 id="leadership-heading">Why Industry Leaders Choose RUVEXON</h2>
          <p>One engineering team for connected hardware, intelligent software and practical industrial workflows.</p>
        </div>
        <div className="leadership-grid">
          <Reveal><article className="leadership-card"><div className="leadership-icon"><Award aria-hidden="true" size={24} /></div><span className="leadership-index">01</span><h3>5+ Years of Technology Excellence</h3><p>Experience-led engineering across robotics, automation, sensing and artificial intelligence.</p></article></Reveal>
          <Reveal delay={0.08}><article className="leadership-card"><div className="leadership-icon"><Boxes aria-hidden="true" size={24} /></div><span className="leadership-index">02</span><h3>15+ Successful Deployments</h3><p>From concept and simulation through system integration and connected operations.</p></article></Reveal>
          <Reveal delay={0.16}><article className="leadership-card"><div className="leadership-icon"><Cpu aria-hidden="true" size={24} /></div><span className="leadership-index">03</span><h3>Hardware + Software + AI</h3><p>A unified approach spanning physical systems, digital platforms and intelligent workflows.</p></article></Reveal>
        </div>
      </div>
    </section>

    <section className="section product-preview" aria-label="Featured products">
      <div className="container">
        <HomeProductsShowcase products={featuredProducts} description={productsDescription} />
        <p className="illustrative-note">These are illustrative product concepts. No specifications, pricing or performance figures are implied.</p>
      </div>
    </section>

    <VideoShowcase />

  </main>;
}
