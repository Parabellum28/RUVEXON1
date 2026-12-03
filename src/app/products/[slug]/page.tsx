import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { notFound, permanentRedirect } from "next/navigation";
import { products } from "@/data/catalog";
import { CapabilityCards, FeatureList, PageHero, SectionHeading } from "@/components/sections/Sections";
import { IoTProductDetail } from "@/components/sections/IoTProducts";
import { SmartAgricultureProductDetail } from "@/components/sections/SmartAgriculture";
import { getSmartAgricultureProduct, smartAgricultureHub } from "@/data/smart-agriculture";
import { getIoTProduct, iotHub } from "@/data/iot-products";
import { droneProducts, getDroneProduct } from "@/data/drones";
import DroneProductDetail from "@/components/sections/DroneProductDetail";

const legacyProductRedirects: Record<string, string> = {
  "industrial-iot-gateway": "/products/industrial-iiot-edge-gateway",
  "industrial-vibration-sensor": "/products/industrial-vibration-temperature-sensor",
  "temperature-monitoring-sensor": "/products/industrial-vibration-temperature-sensor",
  "npk-sensor": "/products/soil-npk-sensor",
  "precision-agriculture-drone": "/products/precision-agriculture-drones",
  "industrial-inspection-drone": "/products/industrial-drones",
};

export function generateStaticParams() {
  return [
    ...products.map(({ slug }) => ({ slug })),
    ...droneProducts.map(({ slug }) => ({ slug })),
    ...Object.keys(legacyProductRedirects).map((slug) => ({ slug })),
  ];
}

type SlugParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const redirectPath = legacyProductRedirects[slug];
  if (redirectPath) {
    const canonical = new URL(redirectPath, process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString();
    return { title: "Product details | RUVEXON", alternates: { canonical } };
  }
  const iotProduct = getIoTProduct(slug);
  if (iotProduct) {
    const canonical = new URL(`/products/${iotProduct.slug}`, process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString();
    return {
      title: iotProduct.metaTitle,
      description: iotProduct.metaDescription,
      alternates: { canonical },
      openGraph: {
        title: `${iotProduct.metaTitle} | RUVEXON`,
        description: iotProduct.metaDescription,
        url: canonical,
        siteName: "RUVEXON",
        type: "website",
        images: [{ url: iotHub.heroImage, alt: "Close-up of electronic circuit components representing connected IoT systems" }],
      },
    };
  }
  const agricultureProduct = getSmartAgricultureProduct(slug);
  if (agricultureProduct) {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
    const canonical = new URL(`/products/${agricultureProduct.slug}`, baseUrl).toString();
    return {
      title: agricultureProduct.metaTitle,
      description: agricultureProduct.metaDescription,
      alternates: { canonical },
      openGraph: {
        title: agricultureProduct.metaTitle,
        description: agricultureProduct.metaDescription,
        url: canonical,
        siteName: "RUVEXON",
        type: "website",
        images: [{ url: smartAgricultureHub.heroImage, alt: smartAgricultureHub.heroAlt }],
      },
    };
  }
  const droneProduct = getDroneProduct(slug);
  if (droneProduct) {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
    const canonical = new URL(`/products/${droneProduct.slug}`, baseUrl).toString();
    return {
      title: `${droneProduct.name} | RUVEXON Drone Systems`,
      description: droneProduct.description,
      alternates: { canonical },
    };
  }
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Product not found" };
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
  const canonical = new URL(`/products/${product.slug}`, baseUrl).toString();
  return {
    title: `${product.name} | RUVEXON Products`,
    description: product.description,
    alternates: { canonical },
  };
}

export default async function ProductDetailPage({ params }: SlugParams) {
  const { slug } = await params;
  const redirectPath = legacyProductRedirects[slug];
  if (redirectPath) permanentRedirect(redirectPath);
  const iotProduct = getIoTProduct(slug);
  if (iotProduct) return <IoTProductDetail product={iotProduct} />;
  const agricultureProduct = getSmartAgricultureProduct(slug);
  if (agricultureProduct) return <SmartAgricultureProductDetail product={agricultureProduct} />;
  const droneProduct = getDroneProduct(slug);
  if (droneProduct) return <DroneProductDetail product={droneProduct} />;

  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const related = products
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .slice(0, 3);

  return (
    <main className="product-detail">
      <PageHero
        eyebrow={product.category}
        title={product.name}
        description={product.description}
        breadcrumbs={[{ label: "Products", href: "/products" }, { label: product.name }]}
        badge={product.placeholder ? "TBC" : "PRO"}
      />

      {product.placeholder && (
        <section className="section product-placeholder-notice">
          <div className="container">
            <div className="product-disclaimer">
              <span className="eyebrow">SOURCE INFORMATION PENDING</span>
              <p>This placeholder represents one of the 25 footer product positions. Verified name, overview, capabilities and applications should replace this content when confirmed.</p>
            </div>
          </div>
        </section>
      )}

      <section className="section solution-overview">
        <div className="container overview-layout">
          <div><span className="eyebrow">PRODUCT OVERVIEW</span><h2>{product.placeholder ? "Product information to be confirmed." : "A focused concept for connected operations."}</h2></div>
          <div><p className="overview-copy">{product.overview}</p><p className="muted-copy">This page uses information available on RUVEXON materials. It does not imply unpublished specifications, performance figures or certifications.</p></div>
        </div>
      </section>

      <section className="section capability-section">
        <div className="container">
          <SectionHeading eyebrow="KEY CAPABILITIES" title="Capability areas." description={product.placeholder ? "Replace these placeholders with verified product capabilities." : "Explore the capability areas described for this product concept."} />
          <CapabilityCards items={product.capabilities} icon={product.icon} />
        </div>
      </section>

      <section className="technology-section">
        <div className="container technology-layout">
          <div><span className="eyebrow eyebrow-light">RELEVANT TECHNOLOGY</span><h2>The technology context.</h2><p>Reference areas may support an implementation. A final technology set can only be confirmed through technical discovery.</p></div>
          <div className="technology-tags">{product.technology.map((item, index) => <span className="technology-tag" key={item}><i>{String(index + 1).padStart(2, "0")}</i>{item}<ArrowUpRight size={14} /></span>)}</div>
        </div>
      </section>

      <section className="section application-section">
        <div className="container application-layout">
          <SectionHeading eyebrow="APPLICATIONS" title="Operating contexts." description="Potential contexts are subject to technical fit and the operating environment." />
          <FeatureList items={product.applications} />
        </div>
      </section>

      <section className="section product-enquiry-section">
        <div className="container product-enquiry-inner">
          <div><span className="eyebrow">START A CONVERSATION</span><h2>Discuss this product with RUVEXON.</h2><p>Share your application, environment and integration requirements.</p></div>
          <Link className="button button-primary" href="/contact#enquiry-form">Enquire now <ArrowRight size={16} /></Link>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related-products-section">
          <div className="container">
            <SectionHeading eyebrow="RELATED PRODUCTS" title="Explore related concepts." />
            <div className="related-product-grid">{related.map((item) => (
              <Link className="related-product-card" href={`/products/${item.slug}`} key={item.slug}>
                <span className="eyebrow">{item.category}</span><h3>{item.name}</h3><p>{item.description}</p><span className="card-link">View product <ArrowRight size={15} /></span>
              </Link>
            ))}</div>
          </div>
        </section>
      )}
    </main>
  );
}
