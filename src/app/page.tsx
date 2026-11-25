import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { engineeringServices, platforms, products, productsDescription, solutions } from "@/data/catalog";
import { Icon, PlatformCard, ProductCard, SectionHeading, SolutionCard } from "@/components/sections/Sections";
import HomeHeroCarousel from "@/components/sections/HomeHeroCarousel";
import { Reveal } from "@/components/ui/Reveal";

function EcosystemFlow() {
  const steps = [{ label: "Hardware", icon: "cpu" }, { label: "Connectivity", icon: "radio" }, { label: "Software", icon: "workflow" }, { label: "Intelligence", icon: "brain-circuit" }, { label: "Automation", icon: "factory" }];
  return <div className="ecosystem-flow" role="list" aria-label="Engineering ecosystem">{steps.map((step, index) => <div className="ecosystem-step" role="listitem" key={step.label}><span className="ecosystem-icon"><Icon name={step.icon} /></span><span>{step.label}</span>{index < steps.length - 1 && <span className="ecosystem-connector" aria-hidden="true"><i /></span>}</div>)}</div>;
}

const solutionTitles: Record<string, string> = {
  "industry-4-0": "Industry 4.0 & Smart Factory",
  "industrial-iot": "Industrial IoT & Edge Computing",
};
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

    <section className="ecosystem-section section section-tight" aria-label="Engineering ecosystem">
      <div className="container">
        <div className="ecosystem-heading"><div><span className="eyebrow">ONE CONNECTED PICTURE</span><h2>Engineering an ecosystem,<br /><span>not another silo.</span></h2></div><p>We bring the right building blocks together from field hardware to intelligent operations so systems can work as one.</p></div>
        <EcosystemFlow />
      </div>
    </section>

    <section className="section solutions-section" aria-label="Core solutions">
      <div className="container">
        <div className="section-heading-row"><SectionHeading eyebrow="CORE SOLUTIONS" title="Intelligence for the systems that move us." description="A connected portfolio spanning industrial operations, intelligent software and autonomous systems." /><Link href="/solutions" className="text-button">Explore all solutions <ArrowRight size={16} /></Link></div>
        <div className="solution-grid">{solutions.map((solution, index) => <Reveal key={solution.slug} delay={index * 0.05}><SolutionCard solution={solution} displayName={solutionTitles[solution.slug]} /></Reveal>)}</div>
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
        <div className="service-cards">{engineeringServices.map((service) => <Link href={`/engineering-services#${service.id}`} className="service-card" key={service.id}><span className="service-number">{service.number} / {serviceStages[service.id]}</span><div className="service-icon"><Icon name={serviceIcons[service.id]} /></div><h3>{serviceTitles[service.id]}</h3><p>{service.description}</p><ArrowUpRight size={17} /></Link>)}</div>
      </div>
    </section>

    <section className="section product-preview" aria-label="Featured products">
      <div className="container">
        <div className="section-heading-row"><SectionHeading eyebrow="FEATURED PRODUCTS" title="Purposeful building blocks." description={productsDescription} /><Link href="/products" className="text-button">View full product catalogue <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{featuredProducts.map((product, index) => <Reveal key={product.name} delay={index * 0.035}><ProductCard product={product} index={index} href="/products" actionLabel="View in catalogue" /></Reveal>)}</div>
        <p className="illustrative-note">These are illustrative product concepts. No specifications, pricing or performance figures are implied.</p>
      </div>
    </section>

  </main>;
}
