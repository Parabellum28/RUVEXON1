import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DroneProduct } from "@/data/drones";
import { droneCategories } from "@/data/drones";
import { CapabilityCards, FeatureList, SectionHeading } from "@/components/sections/Sections";
import DroneProductImage from "@/components/ui/DroneProductImage";
import DroneProductCard from "@/components/ui/DroneProductCard";
import { droneProducts } from "@/data/drones";

const specRows = [
  { label: "Aircraft type", value: "Details to be confirmed" },
  { label: "Payload capacity", value: "Details to be confirmed" },
  { label: "Flight time", value: "Details to be confirmed" },
  { label: "Sensor suite", value: "Details to be confirmed" },
  { label: "Communication", value: "Details to be confirmed" },
  { label: "Certifications", value: "Details to be confirmed" },
];

export default function DroneProductDetail({ product }: { product: DroneProduct }) {
  const category = droneCategories.find((item) => item.droneGroup === product.group);
  const related = droneProducts.filter((item) => item.slug !== product.slug && item.group === product.group).slice(0, 3);

  return (
    <main className="drone-product-detail">
      <section className="drone-product-hero">
        <div className="container drone-product-hero-inner">
          <div className="drone-product-hero-media">
            <DroneProductImage src={product.image} alt={product.imageAlt} sizes="(max-width: 850px) 100vw, 45vw" className="drone-product-hero-image" />
          </div>
          <div className="drone-product-hero-copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/products">Products</Link><span>/</span>
              {category && <><Link href={`/products/${category.slug}`}>{category.name}</Link><span>/</span></>}
              <span>{product.name}</span>
            </nav>
            <span className="eyebrow">{product.tagline.toUpperCase()}</span>
            <h1>{product.name}</h1>
            <p className="drone-product-hero-desc">{product.description}</p>
            <span className="drone-product-badge">TBC — DETAILS TO BE CONFIRMED</span>
          </div>
        </div>
      </section>

      <section className="section solution-overview">
        <div className="container overview-layout">
          <div><span className="eyebrow">PRODUCT OVERVIEW</span><h2>{product.name}.</h2></div>
          <div><p className="overview-copy">{product.description}</p><p className="muted-copy">This is a placeholder product entry. Verified specifications, payloads and certifications will be published once confirmed.</p></div>
        </div>
      </section>

      <section className="section capability-section">
        <div className="container">
          <SectionHeading eyebrow="KEY FEATURES" title="Capability areas." description="Feature areas described for this drone concept." />
          <CapabilityCards items={product.features} icon="scan-eye" />
        </div>
      </section>

      <section className="section application-section">
        <div className="container application-layout">
          <SectionHeading eyebrow="APPLICATIONS" title="Operating contexts." description="Potential applications are subject to technical fit and the operating environment." />
          <FeatureList items={product.applications} />
        </div>
      </section>

      <section className="section drone-spec-section">
        <div className="container">
          <SectionHeading eyebrow="TECHNICAL SPECIFICATIONS" title="Specifications." description="Verified specifications will be published once confirmed." />
          <div className="drone-spec-grid">
            {specRows.map((row) => (
              <div className="drone-spec-row" key={row.label}>
                <span>{row.label}</span>
                <b>{row.value}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section product-enquiry-section">
        <div className="container product-enquiry-inner">
          <div><span className="eyebrow">START A CONVERSATION</span><h2>Discuss this drone with RUVEXON.</h2><p>Share your operational environment, mission requirements and integration needs.</p></div>
          <Link className="button button-primary" href="/contact#enquiry-form">Enquire now <ArrowRight size={16} /></Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related-products-section">
          <div className="container">
            <SectionHeading eyebrow="RELATED DRONES" title="Explore related concepts." />
            <div className="drone-product-grid drone-product-grid-3">
              {related.map((item) => <DroneProductCard key={item.slug} product={item} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
