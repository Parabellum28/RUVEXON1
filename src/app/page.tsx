import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { engineeringServices, platforms, products, productsDescription } from "@/data/catalog";
import { Icon, PlatformCard, SectionHeading } from "@/components/sections/Sections";
import CardPointerGlow from "@/components/ui/CardPointerGlow";
import HomeHeroCarousel from "@/components/sections/HomeHeroCarousel";
import HomeProductsShowcase from "@/components/sections/HomeProductsShowcase";
import HomeServicesCarousel from "@/components/sections/HomeServicesCarousel";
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
const serviceIcons: Record<string, string> = {
  simulation: "scan-eye",
  robotics: "workflow",
  integration: "layers-3",
};
const serviceStages: Record<string, string> = {
  simulation: "SIMULATE",
  robotics: "DEVELOP",
  integration: "INTEGRATE",
};
const serviceTitles: Record<string, string> = {
  simulation: "Simulation & Digital Twins",
  robotics: "ROS 2 & Robotics",
  integration: "Architecture & Integration",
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

    <section className="section services-preview" aria-label="Engineering services">
      <div className="container service-layout">
        <div className="service-copy"><span className="eyebrow">ENGINEERING SERVICES</span><h2>From the first model to the connected system.</h2><p>Collaborative engineering support for the decisions, software and integration behind intelligent systems.</p><Link href="/engineering-services" className="button button-primary">Explore engineering services <ArrowRight size={16} /></Link></div>
        <div className="service-cards">{engineeringServices.map((service) => <Link href={`/engineering-services#${service.id}`} className="service-card rainbow-card" key={service.id}><CardPointerGlow /><span className="service-number">{service.number} / {serviceStages[service.id]}</span><div className="service-icon"><Icon name={serviceIcons[service.id]} /></div><h3>{serviceTitles[service.id]}</h3><p>{service.description}</p><ArrowUpRight size={17} /></Link>)}</div>
      </div>
    </section>

    <section className="section product-preview" aria-label="Featured products">
      <div className="container">
        <HomeProductsShowcase products={featuredProducts} description={productsDescription} />
        <p className="illustrative-note">These are illustrative product concepts. No specifications, pricing or performance figures are implied.</p>
      </div>
    </section>

  </main>;
}
