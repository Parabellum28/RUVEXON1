import Link from "next/link";
import {
  Activity, ArrowRight, Bot, Boxes, BrainCircuit, Building2, Camera, Cpu, Droplets,
  Factory, FlaskConical, Gauge, Layers3, Leaf, Radio, Router, ScanEye, Sprout, Thermometer,
  Workflow, type LucideIcon,
} from "lucide-react";
import type { Platform, Solution } from "@/data/catalog";
import Accordion from "@/components/ui/Accordion";
import CardPointerGlow from "@/components/ui/CardPointerGlow";
import ProductCardImage from "@/components/ui/ProductCardImage";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { faqs, solutionFaqs } from "@/data/catalog";

const icons: Record<string, LucideIcon> = {
  activity: Activity, "brain-circuit": BrainCircuit, bot: Bot, camera: Camera,
  "cpu": Cpu, droplets: Droplets, factory: Factory, "flask-conical": FlaskConical,
  "scan-eye": ScanEye, radio: Radio, router: Router, sprout: Sprout, leaf: Leaf,
  boxes: Boxes, "layers-3": Layers3,
  thermometer: Thermometer, gauge: Gauge, "building": Building2, workflow: Workflow,
};

export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const Symbol = icons[name] || Cpu;
  return <Symbol size={size} strokeWidth={1.6} aria-hidden="true" />;
}

export function SectionHeading({ eyebrow, title, description, centered = false }: { eyebrow: string; title: string; description?: string; centered?: boolean }) {
  return <div className={`section-heading ${centered ? "centered" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{items.map((item, index) => <span key={`${item.label}-${index}`}><i>/</i>{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</span>)}</nav>;
}

export function PageHero({ eyebrow, title, description, breadcrumbs, badge }: { eyebrow: string; title: string; description: string; breadcrumbs: { label: string; href?: string }[]; badge?: string }) {
  const current = breadcrumbs[breadcrumbs.length - 1];
  const ancestors = breadcrumbs.slice(0, -1).map((item) => ({ name: item.label, href: item.href }));
  return <section className="page-hero"><div className="container"><BreadcrumbJsonLd name={current?.label ?? title} href={current?.href} breadcrumbs={ancestors} /><Breadcrumbs items={breadcrumbs} /><div className="page-hero-content"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p><Link className="button button-primary" href="/contact#enquiry-form">Talk to our team <ArrowRight size={16} /></Link></div><div className="page-hero-aside" aria-hidden="true"><div className="hero-aside-orbit orbit-one" /><div className="hero-aside-orbit orbit-two" /><span className="hero-aside-cross">+</span><span className="aside-index">R / {badge || "01"}</span><span className="aside-caption">ENGINEERING<br />IN MOTION</span><div className="aside-square"><Icon name="cpu" size={34} /></div></div></div></div></section>;
}

export function SolutionCard({ solution, displayName }: { solution: Solution; displayName?: string }) {
  const href = solution.slug === "smart-agriculture" ? "/smart-agriculture" : `/solutions/${solution.slug}`;
  return <Link href={href} className="solution-card rainbow-card">
    <CardPointerGlow />
    <div className="card-icon"><Icon name={solution.icon} /></div><span className="card-index">0{(solution.slug.length % 8) + 1}</span>
    <h3>{displayName || solution.name}</h3><p>{solution.description}</p><span className="card-link">Explore solution <ArrowRight size={15} /></span>
  </Link>;
}

const platformCardImages: Record<string, string> = {
  simlabs: "/images/simlabs-card.webp",
  arc: "/images/arc-card.webp",
  nexus: "/images/nexus-card.webp",
};

export function PlatformCard({ platform }: { platform: Platform }) {
  const cardImage = platformCardImages[platform.slug];
  return <Link href={`/platforms/${platform.slug}`} className={`platform-card platform-${platform.accent} rainbow-card`}>
    {cardImage && <span className="platform-card-media" style={{ backgroundImage: `url(${cardImage})` }} aria-hidden="true" />}
    <CardPointerGlow />
    <div className="platform-card-top"><span className="platform-symbol"><Icon name={platform.slug === "simlabs" ? "scan-eye" : platform.slug === "arc" ? "workflow" : "radio"} size={24} /></span><span className="platform-verb">{platform.verb}</span></div>
    <h3>{platform.name}</h3><p>{platform.description}</p><span className="card-link">Explore platform <ArrowRight size={15} /></span><span className="platform-attribution">BY SENTIAC<br />LAB</span>
  </Link>;
}

export function ProductCard({ product, index, href, actionLabel, image }: { product: { slug?: string; name: string; category: string; description: string; icon: string }; index: number; href?: string; actionLabel?: string; image?: string }) {
  const productHref = href ?? (product.slug ? `/products/${product.slug}` : "/contact#enquiry-form");
  const productAction = actionLabel ?? "View product";
  const productImage = image ?? (product.slug ? `/images/products/${product.slug}.webp` : undefined);
  return <article className="product-card rainbow-card">
    <CardPointerGlow />
    <div className={`product-visual${productImage ? " product-visual-image" : ` product-visual-${index % 4}`}`}>
      {productImage ? (
        <ProductCardImage src={productImage} alt={product.name} />
      ) : (
        <>
          <div className="product-visual-grid" /><div className="product-device"><Icon name={product.icon} size={39} /></div><span className="product-orbit" /><span className="product-dot" />
        </>
      )}
    </div>
    <div className="product-copy"><span className="eyebrow">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><Link href={productHref} className="card-link">{productAction} <ArrowRight size={15} /></Link></div>
  </article>;
}

function FaqJsonLd({ items }: { items: { question: string; answer: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function FAQSection({ all = false }: { all?: boolean }) {
  const items = all ? faqs : solutionFaqs;
  return <section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow="GOOD TO KNOW" title="Questions, meet answers." description="A few helpful details about how we work and what you see across this site." /><Accordion items={items} /><FaqJsonLd items={items} /></div></section>;
}

export function FeatureList({ items }: { items: string[] }) {
  return <ul className="feature-list">{items.map((item) => <li key={item}><span className="feature-check"><ArrowRight size={14} /></span>{item}</li>)}</ul>;
}

export function ArchitectureDiagram({ platform }: { platform: Platform }) {
  const steps = platform.slug === "simlabs" ? ["Robot model", "Virtual world", "Test scenarios", "Development insights"] : platform.slug === "arc" ? ["Sensors", "Perception", "Planning", "Control & safety"] : ["Robot fleet", "Connectivity", "Operations", "Mission insights"];
  return <div className={`architecture architecture-${platform.accent}`}><div className="architecture-top"><span>REFERENCE ARCHITECTURE</span><span>RUVEXON / {platform.name}</span></div><div className="architecture-flow">{steps.map((step, index) => <div className="architecture-step" key={step}><span className="architecture-number">0{index + 1}</span><span className="architecture-icon"><Icon name={["cpu", "scan-eye", "workflow", "radio"][index]} size={20} /></span><strong>{step}</strong>{index !== steps.length - 1 && <span className="architecture-line"><ArrowRight size={16} /></span>}</div>)}</div><p>Illustrative system pattern. Components and interfaces vary by application.</p></div>;
}

export function CapabilityCards({ items, icon = "cpu", showAttribution = false }: { items: string[]; icon?: string; showAttribution?: boolean }) {
  return <div className="capability-grid">{items.map((item, index) => <article className={`capability-card rainbow-card${showAttribution ? " capability-card-attributed" : ""}`} key={item}><CardPointerGlow /><span className="capability-icon"><Icon name={index % 3 === 0 ? icon : ["activity", "workflow", "gauge"][index % 3]} /></span><span className="capability-count">0{index + 1}</span><h3>{item}</h3>{showAttribution && <span className="platform-attribution">BY SENTIAC<br />LAB</span>}</article>)}</div>;
}
