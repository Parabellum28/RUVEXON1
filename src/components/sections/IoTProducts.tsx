import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import CardPointerGlow from "@/components/ui/CardPointerGlow";
import { Breadcrumbs, Icon, ProductCard, SectionHeading } from "@/components/sections/Sections";
import { Reveal } from "@/components/ui/Reveal";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { IoTArchitecture, IoTGatewayVariantSelector } from "@/components/sections/IoTProductsSystems";
import { iotHub, iotProducts, type IoTProduct } from "@/data/iot-products";

function IoTHero({
  title,
  description,
  imageAlt,
  breadcrumbs,
  landing = false,
}: {
  title: string;
  description: string;
  imageAlt: string;
  breadcrumbs: { label: string; href?: string }[];
  landing?: boolean;
}) {
  return (
    <section className="iot-hero">
      <Image className="iot-hero-image" src={iotHub.heroImage} alt={imageAlt} fill priority sizes="100vw" />
      <div className="iot-hero-shade" />
      <div className="container iot-hero-inner">
        <div className="iot-hero-copy">
          <Breadcrumbs items={breadcrumbs} />
          <span className="iot-kicker"><i /> CONNECTED INTELLIGENCE / IOT</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="iot-hero-actions">
            <Link className="button button-primary" href="/contact#enquiry-form">Discuss your requirements <ArrowRight size={16} /></Link>
            {landing && <a className="iot-explore-link" href="#iot-catalogue">Explore products <ArrowRight size={15} /></a>}
          </div>
        </div>
        <div className="iot-hero-panel" aria-label="Illustrative connected device data path">
          <div className="iot-panel-top"><span><i /> DEVICE NETWORK</span><span>R / IOT</span></div>
          <div className="iot-panel-flow">
            <span><Icon name="cpu" size={20} /> DEVICE</span><i />
            <span><Icon name="radio" size={20} /> CONNECT</span><i />
            <span><Icon name="workflow" size={20} /> RESPOND</span>
          </div>
          <p>OBSERVE / CONNECT / INTEGRATE WITH CONTEXT</p>
        </div>
      </div>
    </section>
  );
}

function IoTCollectionJsonLd() {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: iotHub.name,
    description: iotHub.metaDescription,
    url: new URL(iotHub.href, origin).toString(),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: iotProducts.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: product.name,
        url: new URL(`/products/${product.slug}`, origin).toString(),
      })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function VerificationNote({ notes }: { notes: string[] }) {
  return (
    <aside className="iot-verification" aria-label="Specification verification note">
      <span className="eyebrow">SPECIFICATION REVIEW</span>
      <div>
        <strong>Reference information — verify before specifying.</strong>
        {notes.map((note) => <p key={note}>{note}</p>)}
      </div>
    </aside>
  );
}

export function IoTProductsLanding() {
  const productCards = iotProducts.map((product) => ({
    slug: product.slug,
    name: product.name,
    category: product.category,
    description: product.description,
    icon: product.icon,
  }));

  return (
    <main className="iot-shell">
      <IoTCollectionJsonLd />
      <IoTHero
        title={iotHub.title}
        description={iotHub.description}
        imageAlt={iotHub.heroAlt}
        breadcrumbs={[{ label: iotHub.name }]}
        landing
      />

      <section className="section iot-intro">
        <div className="container iot-intro-layout">
          <div><span className="eyebrow">CONNECTED SYSTEMS</span><h2>Link devices, data and decisions.</h2></div>
          <div>
            {iotHub.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link className="text-button" href="/products">Browse all product concepts <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section iot-capabilities">
        <div className="container">
          <SectionHeading eyebrow="CONNECTED CAPABILITIES" title="Build a practical path from signal to system." description="Select product capabilities around the measurements, networks and workflows your operation actually needs." />
          <div className="iot-capability-grid">
            {iotHub.capabilities.map((capability, index) => (
              <Reveal key={capability.title} delay={(index % 3) * 0.05}>
                <article className="iot-capability-card rainbow-card">
                  <CardPointerGlow />
                  <span className="iot-capability-icon"><Icon name={["radio", "workflow", "cloud-sun", "activity", "cpu", "scan-eye"][index]} size={21} /></span>
                  <span className="iot-capability-number">0{index + 1}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section iot-catalogue" id="iot-catalogue">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="IOT PRODUCT CATALOGUE" title="Explore connected product concepts." description="Each page outlines its described role and integration context. Confirm exact model capabilities and specifications before selection." />
            <span className="section-side-note"><span className="blue-dot" /> 05 PRODUCT PAGES</span>
          </div>
          <div className="product-grid">
            {productCards.map((product, index) => <ProductCard key={product.slug} product={product} index={index} actionLabel="Explore product" />)}
          </div>
        </div>
      </section>

      <section className="section iot-architecture-section">
        <div className="container">
          <div className="iot-dark-heading">
            <span className="eyebrow eyebrow-light">FOUR-LAYER IOT ARCHITECTURE</span>
            <h2>Connect each layer only where the product supports it.</h2>
            <p>Select a layer to explore its role and related product areas. This is a reference architecture, not a confirmed deployment design.</p>
          </div>
          <IoTArchitecture layers={iotHub.layers} />
          <p className="iot-architecture-note">Protocol, cloud and control support differ by product and variant. Confirm the full connection path against the chosen devices and destination system.</p>
        </div>
      </section>

      <section className="section iot-integration">
        <div className="container">
          <SectionHeading eyebrow="INTEGRATION CAPABILITIES" title="Plan the data path around real interfaces." description="Protocol and platform names are reference options, not a claim that every device supports every connection." />
          <div className="iot-integration-grid">
            {iotHub.integrationCapabilities.map((capability, index) => (
              <article key={capability.title}>
                <span>{String(index + 1).padStart(2, "0")}</span><h3>{capability.title}</h3><p>{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section iot-applications">
        <div className="container iot-applications-layout">
          <SectionHeading eyebrow="APPLICATIONS & INDUSTRIES" title="A connected foundation across varied environments." description="Potential contexts depend on device fit, network availability, integration scope and the operating environment." />
          <ul>{iotHub.applications.map((application) => <li key={application}><Check size={15} aria-hidden="true" />{application}</li>)}</ul>
        </div>
      </section>

      <section className="section iot-faq">
        <div className="container iot-faq-layout">
          <SectionHeading eyebrow="FREQUENTLY ASKED QUESTIONS" title="Start with the practical details." description="Product compatibility, network access and site conditions shape an effective IoT implementation." />
          <Accordion items={[...iotHub.faqs]} />
        </div>
      </section>

      <section className="iot-cta">
        <div className="container iot-cta-inner">
          <div><span className="eyebrow eyebrow-light">START A CONVERSATION</span><h2>Map your devices to a useful data path.</h2><p>Share the equipment, measurements and systems you need to connect.</p></div>
          <Link className="button button-primary" href="/contact#enquiry-form">Discuss an IoT project <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}

export function IoTProductDetail({ product }: { product: IoTProduct }) {
  const relatedProducts = product.relatedSlugs
    .map((slug) => iotProducts.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is IoTProduct => candidate !== undefined);
  const breadcrumbs = [{ name: iotHub.name, href: iotHub.href }];

  return (
    <main className="iot-shell iot-product-page">
      <BreadcrumbJsonLd name={product.name} href={`/products/${product.slug}`} breadcrumbs={breadcrumbs} />
      <IoTHero
        title={product.name}
        description={product.description}
        imageAlt="Close-up of electronic circuit components representing connected IoT systems"
        breadcrumbs={[{ label: iotHub.name, href: iotHub.href }, { label: product.name }]}
      />

      <section className="section iot-product-overview">
        <div className="container iot-intro-layout">
          <div><span className="eyebrow">{product.positioning}</span><h2>Designed around a specific connection need.</h2></div>
          <div>
            {product.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link className="text-button" href={iotHub.href}>Explore IoT Products <ArrowRight size={16} /></Link>
          </div>
        </div>
        <div className="container"><VerificationNote notes={product.verificationNotes} /></div>
      </section>

      <section className="section iot-product-capabilities">
        <div className="container">
          <SectionHeading eyebrow="CAPABILITIES" title="What this product concept brings together." description="Capabilities are subject to model, configuration, interfaces and system integration." />
          <div className="iot-detail-grid">
            {product.capabilities.map((capability, index) => (
              <article key={capability.title}>
                <span>{String(index + 1).padStart(2, "0")}</span><h3>{capability.title}</h3><p>{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {product.variants && (
        <section className="section iot-variants-section">
          <div className="container iot-section-split">
            <div><span className="eyebrow">GATEWAY VARIANTS</span><h2>Choose the communication role first.</h2><p>Variant selection depends on the field devices, network coverage and uplink needed for the installation.</p></div>
            <IoTGatewayVariantSelector variants={product.variants} />
          </div>
        </section>
      )}

      <section className="section iot-specifications">
        <div className="container iot-spec-layout">
          <div><span className="eyebrow">TECHNICAL REFERENCE</span><h2>Specifications to validate.</h2><p>Published reference details are presented for review and must be checked against the exact RUVEXON model before procurement or installation.</p></div>
          <div className="iot-table-wrap">
            <table className="iot-spec-table">
              <caption>{product.name} — reference specifications; confirmation required</caption>
              <tbody>
                {product.specifications.map((specification) => (
                  <tr key={specification.label}>
                    <th scope="row">{specification.label}</th>
                    <td><strong>{specification.value}</strong>{specification.note && <small>{specification.note}</small>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section iot-product-technology">
        <div className="container iot-technology-layout">
          <div><span className="eyebrow eyebrow-light">CONNECTIVITY & TECHNOLOGY</span><h2>Integration context.</h2><p>Confirm protocol support, ports and operating mode for the selected product and intended system.</p></div>
          <div className="iot-technology-tags">{product.technologies.map((technology, index) => <span key={technology}><i>{String(index + 1).padStart(2, "0")}</i>{technology}<ArrowUpRight size={14} /></span>)}</div>
        </div>
      </section>

      <section className="section iot-product-applications">
        <div className="container iot-applications-layout">
          <SectionHeading eyebrow="APPLICATIONS" title="Potential operating contexts." description="Confirm environmental fit, interfaces and operating requirements before system design." />
          <ul>{product.applications.map((application) => <li key={application}><Check size={15} aria-hidden="true" />{application}</li>)}</ul>
        </div>
      </section>

      <section className="section iot-product-cta">
        <div className="container iot-cta-inner">
          <div><span className="eyebrow">START A CONVERSATION</span><h2>Discuss {product.name} with RUVEXON.</h2><p>Share your equipment, connectivity and integration requirements for a technical review.</p></div>
          <Link className="button button-primary" href="/contact#enquiry-form">Enquire about this product <ArrowRight size={16} /></Link>
        </div>
      </section>

      {(relatedProducts.length > 0 || product.relatedLinks?.length) && (
        <section className="section iot-related">
          <div className="container">
            <SectionHeading eyebrow="RELATED PRODUCT AREAS" title="Explore connected concepts." />
            <div className="iot-related-grid">
              {relatedProducts.map((related) => (
                <Link className="iot-related-card" href={`/products/${related.slug}`} key={related.slug}>
                  <span className="eyebrow">{related.category}</span><h3>{related.name}</h3><p>{related.description}</p><span className="card-link">View product <ArrowRight size={15} /></span>
                </Link>
              ))}
              {product.relatedLinks?.map((link) => (
                <Link className="iot-related-card" href={link.href} key={link.href}>
                  <span className="eyebrow">RELATED SECTION</span><h3>{link.label}</h3><p>Explore related devices and system architecture.</p><span className="card-link">Explore section <ArrowRight size={15} /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="iot-back-link"><Link href={iotHub.href}><ArrowLeft size={14} /> Back to IoT Products</Link></div>
    </main>
  );
}
