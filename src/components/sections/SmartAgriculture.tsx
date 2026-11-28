import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sprout } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import CardPointerGlow from "@/components/ui/CardPointerGlow";
import { Breadcrumbs, Icon, ProductCard, SectionHeading } from "@/components/sections/Sections";
import { Reveal } from "@/components/ui/Reveal";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import {
  smartAgricultureHub,
  smartAgricultureProducts,
  type SmartAgricultureProduct,
} from "@/data/smart-agriculture";
import {
  SmartAgricultureArchitecture,
  SmartAgricultureVariantSelector,
  SmartAgricultureWorkflow,
  SmartIrrigationArchitecture,
} from "@/components/sections/SmartAgricultureSystems";

const capabilityIcons = ["workflow", "sprout", "droplets", "radio", "flask-conical", "scan-eye"];

function SmartAgricultureHero({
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
    <section className={`smart-agri-hero${landing ? " smart-agri-hero-landing" : ""}`}>
      <Image
        className="smart-agri-hero-image"
        src={smartAgricultureHub.heroImage}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
      />
      <div className="smart-agri-hero-shade" />
      <div className="container smart-agri-hero-inner">
        <div className="smart-agri-hero-copy">
          <Breadcrumbs items={breadcrumbs} />
          <span className="smart-agri-kicker"><i /> {smartAgricultureHub.eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="smart-agri-hero-actions">
            <Link className="button button-primary" href="/contact#enquiry-form">
              Discuss your project <ArrowRight size={16} />
            </Link>
            {landing && <a className="smart-agri-explore-link" href="#agriculture-products">Explore products <ArrowRight size={15} /></a>}
          </div>
        </div>
        <div className="smart-agri-hero-panel" aria-label="Illustrative precision farming system">
          <div className="smart-agri-panel-header"><span><i /> FIELD SYSTEM</span><span>R / AGRI</span></div>
          <div className="smart-agri-panel-flow">
            <span><Sprout size={19} /> FIELD</span>
            <i aria-hidden="true" />
            <span><Icon name="radio" size={19} /> CONNECT</span>
            <i aria-hidden="true" />
            <span><Icon name="workflow" size={19} /> RESPOND</span>
          </div>
          <div className="smart-agri-panel-footer">OBSERVE / INTERPRET / ACT WITH CONTEXT</div>
        </div>
      </div>
    </section>
  );
}

function VerificationNote({ notes }: { notes: string[] }) {
  return (
    <aside className="smart-agri-verification" aria-label="Product specification verification note">
      <span className="eyebrow">SPECIFICATION REVIEW</span>
      <div>
        <strong>Reference information — verify before specifying.</strong>
        {notes.map((note) => <p key={note}>{note}</p>)}
      </div>
    </aside>
  );
}

export function SmartAgricultureLanding() {
  const productCards = smartAgricultureProducts.map((product) => ({
    slug: product.slug,
    name: product.name,
    category: product.category,
    description: product.description,
    icon: product.icon,
  }));

  return (
    <main className="smart-agri-shell">
      <BreadcrumbJsonLd
        name={smartAgricultureHub.name}
        href={smartAgricultureHub.href}
        breadcrumbs={[]}
      />
      <SmartAgricultureHero
        title={smartAgricultureHub.title}
        description={smartAgricultureHub.description}
        imageAlt={smartAgricultureHub.heroAlt}
        breadcrumbs={[{ label: smartAgricultureHub.name }]}
        landing
      />

      <section className="section smart-agri-intro">
        <div className="container smart-agri-intro-layout">
          <div>
            <span className="eyebrow">PRECISION AGRICULTURE</span>
            <h2>{smartAgricultureHub.introTitle}</h2>
          </div>
          <div>
            {smartAgricultureHub.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link className="text-button" href="/solutions">
              Explore all solutions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section smart-agri-capabilities">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="CORE CAPABILITIES"
              title="Connect observations with field decisions."
              description="A modular set of sensing and automation concepts, shaped around crop, site conditions and operating practice."
            />
            <span className="section-side-note"><span className="blue-dot" /> 06 CAPABILITY AREAS</span>
          </div>
          <div className="smart-agri-capability-grid">
            {smartAgricultureHub.capabilities.map((capability, index) => (
              <Reveal key={capability.title} delay={(index % 3) * 0.05}>
                <article className="smart-agri-capability-card rainbow-card">
                  <CardPointerGlow />
                  <span className="smart-agri-capability-icon"><Icon name={capabilityIcons[index] ?? "sprout"} size={22} /></span>
                  <span className="smart-agri-capability-number">0{index + 1}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section smart-agri-products" id="agriculture-products">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading
              eyebrow="AGRICULTURAL PRODUCT CATALOGUE"
              title="Explore field-ready concepts."
              description="Compare sensing and automation concepts. Confirm model, interfaces and specifications for your installation."
            />
            <span className="section-side-note"><span className="blue-dot" /> 07 PRODUCT PAGES</span>
          </div>
          <div className="product-grid">
            {productCards.map((product, index) => (
              <ProductCard key={product.slug} product={product} index={index} actionLabel="Explore product" />
            ))}
          </div>
          <p className="smart-agri-catalogue-note">
            The Agricultural IoT Gateway is documented separately as an integration product.{" "}
            <Link href="/products/agricultural-iot-gateway">Explore the gateway <ArrowRight size={13} /></Link>
          </p>
        </div>
      </section>

      <section className="section smart-agri-architecture-section">
        <div className="container">
          <div className="smart-agri-dark-heading">
            <span className="eyebrow eyebrow-light">FOUR-LAYER SYSTEM ARCHITECTURE</span>
            <h2>Make each layer clear before connecting the whole field.</h2>
            <p>
              Select a layer to explore its role. This is a reference architecture, not a confirmed device bill of materials.
            </p>
          </div>
          <SmartAgricultureArchitecture layers={smartAgricultureHub.layers} />
          <p className="smart-agri-gateway-note">{smartAgricultureHub.gatewayNote}</p>
        </div>
      </section>

      <section className="section smart-agri-workflow-section">
        <div className="container">
          <SectionHeading
            eyebrow="SMART FARMING WORKFLOW"
            title="From field context to reviewed action."
            description="Explore a practical sequence for planning and operating a connected agriculture workflow."
          />
          <SmartAgricultureWorkflow steps={smartAgricultureHub.workflow} />
        </div>
      </section>

      <section className="section smart-agri-applications">
        <div className="container smart-agri-applications-layout">
          <SectionHeading
            eyebrow="APPLICATIONS & INDUSTRIES"
            title="Designed around varied growing environments."
            description="Potential contexts depend on crop, soil, connectivity and the equipment already in place."
          />
          <ul className="smart-agri-application-list">
            {smartAgricultureHub.applications.map((application) => (
              <li key={application}><span />{application}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section smart-agri-faq">
        <div className="container faq-layout">
          <SectionHeading
            eyebrow="GOOD TO KNOW"
            title="Questions about connected farming."
            description="A few useful considerations before selecting sensors or automation."
          />
          <Accordion items={smartAgricultureHub.faqs} />
        </div>
      </section>

      <section className="smart-agri-cta">
        <div className="container smart-agri-cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">START WITH THE FIELD</span>
            <h2>Bring your growing environment into the conversation.</h2>
            <p>Share the crop, site conditions and equipment you want to connect.</p>
          </div>
          <Link className="button button-primary" href="/contact#enquiry-form">
            Enquire about Smart Agriculture <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

function ComparisonTable({ product }: { product: SmartAgricultureProduct }) {
  if (!product.comparison) return null;

  return (
    <section className="section smart-agri-product-section smart-agri-comparison-section">
      <div className="container">
        <SectionHeading
          eyebrow="VARIANT COMPARISON"
          title="Compare the reference variants."
          description="Values below are transcribed from public source material and require confirmation against any RUVEXON offer."
        />
        <div className="smart-agri-table-wrap">
          <table className="smart-agri-comparison-table">
            <caption>AgriLens source-listed variant comparison — verify before specifying.</caption>
            <thead>
              <tr><th scope="col">Feature</th>{product.comparison.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr>
            </thead>
            <tbody>
              {product.comparison.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => <td key={`${row.label}-${index}`}>{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function TechnicalTable({ specifications }: { specifications: NonNullable<SmartAgricultureProduct["specifications"]> }) {
  return (
    <div className="smart-agri-table-wrap">
      <table className="smart-agri-spec-table">
        <caption>Source-informed technical details; verify against the exact product model.</caption>
        <tbody>
          {specifications.map((specification) => (
            <tr key={specification.label}>
              <th scope="row">{specification.label}</th>
              <td>
                <strong>{specification.value}</strong>
                {specification.note && <small>{specification.note}</small>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SmartAgricultureProductDetail({ product }: { product: SmartAgricultureProduct }) {
  const relatedProducts = product.relatedSlugs
    .map((slug) => smartAgricultureProducts.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is SmartAgricultureProduct => candidate !== undefined);
  const breadcrumbs = [
    { name: smartAgricultureHub.name, href: smartAgricultureHub.href },
  ];

  return (
    <main className="smart-agri-shell smart-agri-product-page">
      <BreadcrumbJsonLd
        name={product.name}
        href={`/products/${product.slug}`}
        breadcrumbs={breadcrumbs}
      />
      <SmartAgricultureHero
        title={product.name}
        description={product.description}
        imageAlt={smartAgricultureHub.heroAlt}
        breadcrumbs={[
          { label: smartAgricultureHub.name, href: smartAgricultureHub.href },
          { label: product.name },
        ]}
      />

      <section className="section smart-agri-product-overview">
        <div className="container smart-agri-product-overview-layout">
          <div>
            <span className="eyebrow">{product.category}</span>
            <h2>Designed around a specific field question.</h2>
          </div>
          <div>
            {product.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link className="text-button" href={smartAgricultureHub.href}>
              Explore Smart Agriculture <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        {product.verificationNotes && (
          <div className="container">
            <VerificationNote notes={product.verificationNotes} />
          </div>
        )}
      </section>

      <section className="section smart-agri-product-section smart-agri-product-capabilities">
        <div className="container">
          <SectionHeading
            eyebrow="PRODUCT CAPABILITIES"
            title="Explore the operating concept."
            description="Capabilities and interfaces depend on the exact hardware and system configuration."
          />
          <div className="smart-agri-detail-grid">
            {product.capabilities.map((capability, index) => (
              <article className="smart-agri-detail-card rainbow-card" key={capability.title}>
                <CardPointerGlow />
                <span>0{index + 1}</span>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {product.measurements && (
        <section className="section smart-agri-product-section">
          <div className="container smart-agri-measurements">
            <div>
              <span className="eyebrow">MEASUREMENT OVERVIEW</span>
              <h2>What the reference device observes.</h2>
              <p>Measurement units, ranges, calibration and interpretation should be confirmed for the selected model.</p>
            </div>
            <ul>
              {product.measurements.map((measurement) => <li key={measurement}><span />{measurement}</li>)}
            </ul>
          </div>
        </section>
      )}

      {product.variants && (
        <section className="section smart-agri-product-section smart-agri-variants-section">
          <div className="container">
            <SectionHeading
              eyebrow="AVAILABLE FORM FACTORS"
              title="Choose the workflow, then verify the model."
              description="These variant descriptions follow source material and are not confirmation of RUVEXON stock or availability."
            />
            <SmartAgricultureVariantSelector variants={product.variants} label={`${product.name} variants`} />
          </div>
        </section>
      )}

      <ComparisonTable product={product} />

      {product.indices && (
        <section className="section smart-agri-product-section smart-agri-index-section">
          <div className="container">
            <SectionHeading
              eyebrow="VEGETATION INDICES"
              title="Interpret spectral bands with context."
              description="Indices are derived measures that support observation; they do not replace crop-specific agronomic assessment."
            />
            <div className="smart-agri-index-grid">
              {product.indices.map((index) => (
                <article key={index.name}>
                  <span className="eyebrow">{index.name}</span>
                  <code>{index.formula}</code>
                  <p>{index.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.specifications && (
        <section className="section smart-agri-product-section smart-agri-specifications">
          <div className="container smart-agri-spec-layout">
            <div>
              <span className="eyebrow">TECHNICAL INFORMATION</span>
              <h2>Reference specifications to review.</h2>
              <p>Only source-reported or user-specified details are shown. Blank or unverified values are not estimated.</p>
            </div>
            <TechnicalTable specifications={product.specifications} />
          </div>
        </section>
      )}

      {product.integrations && (
        <section className="section smart-agri-product-section smart-agri-integrations">
          <div className="container">
            <SectionHeading
              eyebrow="INTEGRATION & OPERATIONS"
              title="Connect the device to a practical workflow."
              description="Review communications, power, data and control boundaries before integrating a field device."
            />
            <div className="smart-agri-integration-grid">
              {product.integrations.map((integration) => (
                <article key={integration.title}>
                  <span className="smart-agri-integration-mark"><Icon name="radio" size={19} /></span>
                  <h3>{integration.title}</h3>
                  <p>{integration.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.fieldGuidance && (
        <section className="section smart-agri-product-section smart-agri-field-guidance">
          <div className="container">
            <SectionHeading
              eyebrow="FIELD GUIDANCE"
              title="Interpret readings in the soil context."
              description="Use measurement data alongside crop, soil and management knowledge."
            />
            <div className="smart-agri-guidance-grid">
              {product.fieldGuidance.map((guidance) => (
                <article key={guidance.title}>
                  <h3>{guidance.title}</h3>
                  <p>{guidance.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.components && (
        <section className="section smart-agri-product-section smart-agri-irrigation-diagram-section">
          <div className="container">
            <SectionHeading
              eyebrow="INTEGRATED SYSTEM ARCHITECTURE"
              title="Three controllers, one coordinated irrigation workflow."
              description="The gateway connects the field controllers to the monitoring and control experience selected for the installation."
            />
            <SmartIrrigationArchitecture components={product.components} />
          </div>
        </section>
      )}

      {product.workflow && (
        <section className="section smart-agri-product-section smart-agri-workflow-product">
          <div className="container">
            <SectionHeading
              eyebrow="FIVE-STAGE OPERATION"
              title="Follow the irrigation workflow."
              description="Select a stage to see its role in this illustrative system flow."
            />
            <SmartAgricultureWorkflow steps={product.workflow} />
          </div>
        </section>
      )}

      <section className="section smart-agri-product-section smart-agri-product-applications">
        <div className="container smart-agri-applications-layout">
          <SectionHeading
            eyebrow="AGRICULTURAL APPLICATIONS"
            title="Potential operating contexts."
            description="Suitability depends on agronomic requirements, device configuration and site conditions."
          />
          <ul className="smart-agri-application-list">
            {product.applications.map((application) => <li key={application}><span />{application}</li>)}
          </ul>
        </div>
      </section>

      {product.faqs && (
        <section className="section smart-agri-product-section smart-agri-faq">
          <div className="container faq-layout">
            <SectionHeading
              eyebrow="PRODUCT QUESTIONS"
              title="What to confirm before selection."
              description="Use these prompts to frame a model and integration review."
            />
            <Accordion items={product.faqs} />
          </div>
        </section>
      )}

      {relatedProducts.length > 0 && (
        <section className="section smart-agri-product-section smart-agri-related">
          <div className="container">
            <SectionHeading
              eyebrow="RELATED AGRICULTURE PRODUCTS"
              title="Explore connected concepts."
              description="Related sensing and automation pages can help define a wider system."
            />
            <div className="product-grid">
              {relatedProducts.map((related, index) => (
                <ProductCard
                  key={related.slug}
                  product={related}
                  index={index}
                  actionLabel="Explore product"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="smart-agri-cta">
        <div className="container smart-agri-cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">DISCUSS A CONFIGURATION</span>
            <h2>Start with your crop, soil and operating conditions.</h2>
            <p>Ask the RUVEXON team to review the product concept and integration requirements with you.</p>
          </div>
          <Link className="button button-primary" href="/contact#enquiry-form">
            Enquire about this product <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <div className="smart-agri-back-link">
        <Link href={smartAgricultureHub.href}><ArrowUpRight size={15} /> Return to Smart Agriculture</Link>
      </div>
    </main>
  );
}
