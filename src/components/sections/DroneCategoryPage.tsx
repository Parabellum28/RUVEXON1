import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDroneProductsByGroup } from "@/data/drones";
import type { DroneCategory } from "@/data/drones";
import { PageHero, SectionHeading } from "@/components/sections/Sections";
import DroneProductCard from "@/components/ui/DroneProductCard";
import { Reveal } from "@/components/ui/Reveal";

export default function DroneCategoryPage({ category }: { category: DroneCategory }) {
  const categoryProducts = getDroneProductsByGroup(category.droneGroup);

  return (
    <main className="drone-category-page">
      <PageHero
        eyebrow={category.eyebrow}
        title={category.title}
        description={category.description}
        breadcrumbs={[{ label: "Products", href: "/products" }, { label: category.name }]}
        badge="TBC"
      />

      <section className="section solution-overview">
        <div className="container overview-layout">
          <div><span className="eyebrow">CATEGORY OVERVIEW</span><h2>{category.name}.</h2></div>
          <div><p className="overview-copy">{category.overview}</p><p className="muted-copy">Drone platforms, payloads and operational details are placeholders pending confirmation of the RUVEXON drone portfolio.</p></div>
        </div>
      </section>

      <section className="section product-page-section">
        <div className="container">
          <SectionHeading eyebrow="DRONE PRODUCTS" title="Platforms in this category." description="Individual drone product pages will be published as the portfolio is confirmed." />
          <div className="drone-product-grid">
            {categoryProducts.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.06}>
                <DroneProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section drone-category-cta">
        <div className="container drone-category-cta-inner">
          <div>
            <span className="eyebrow">START A CONVERSATION</span>
            <h2>Discuss drone systems with RUVEXON.</h2>
            <p>Share your operational environment, mission requirements and integration needs.</p>
          </div>
          <Link className="button button-primary" href="/contact#enquiry-form">Enquire now <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
