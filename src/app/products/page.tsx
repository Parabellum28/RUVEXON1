import type { Metadata } from "next";
import ProductCatalog from "@/components/ui/ProductCatalog";
import { PageHero, SectionHeading } from "@/components/sections/Sections";
import { productsDescription } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Products & Technology",
  description: productsDescription,
  alternates: { canonical: new URL("/products", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
};

export default function ProductsPage() {
  return <main><PageHero eyebrow="PRODUCTS & TECHNOLOGY" title="Purpose-built ideas for connected systems." description={productsDescription} breadcrumbs={[{ label: "Products" }]} badge="05" />
    <section className="section product-page-section"><div className="container"><div className="product-disclaimer"><span className="eyebrow">ILLUSTRATIVE PRODUCT CONCEPTS</span><p>These cards represent product categories and concepts only. No product specifications, prices, certifications or performance figures are implied.</p></div><SectionHeading eyebrow="TECHNOLOGY CATEGORIES" title="Building blocks across the physical world." description="A selection of product and technology concepts that can support connected engineering systems." /><ProductCatalog /></div></section>
  </main>;
}
