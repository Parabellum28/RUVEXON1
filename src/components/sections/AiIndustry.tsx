import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, Factory, Network, ScanEye } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import CardPointerGlow from "@/components/ui/CardPointerGlow";
import AiIndustryWorkflow from "@/components/sections/AiIndustryWorkflow";
import { Breadcrumbs, Icon, ProductCard, SectionHeading } from "@/components/sections/Sections";
import { Reveal } from "@/components/ui/Reveal";
import { aiIndustryHub, aiIndustryPages, type AiIndustryPage } from "@/data/ai-industry";
import { products, type Product } from "@/data/catalog";

const iconBySlug: Record<string, string> = {
  "image-analytics": "scan-eye",
  "industry-4-0": "factory",
  "ai-ml-services": "brain-circuit",
  "custom-industry-software": "workflow",
  "ai-vision-camera-counter": "camera",
  "anpr-solutions": "scan-eye",
  "ai-defect-detection": "activity",
  "cell-plate-analytics": "flask-conical",
};

function AiIndustryHero({
  title,
  description,
  image,
  imageAlt,
  breadcrumbs,
  landing = false,
}: {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  breadcrumbs: { label: string; href?: string }[];
  landing?: boolean;
}) {
  return (
    <section className={`ai-themed-section ai-industry-hero${landing ? " ai-industry-hero-landing" : ""}`}>
      <Image className="ai-industry-hero-image" src={image} alt={imageAlt} fill priority sizes="100vw" />
      <div className="ai-industry-hero-shade" />
      <div className="container ai-industry-hero-inner">
        <div className="ai-industry-hero-copy">
          <Breadcrumbs items={breadcrumbs} />
          <span className="ai-industry-kicker"><i /> AI &amp; INDUSTRY 4.0</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="ai-industry-hero-actions">
            <Link className="button button-primary" href="/contact#enquiry-form">Talk to our team <ArrowRight size={16} /></Link>
            {landing && <a className="ai-industry-secondary-link" href="#services">Explore capabilities <ArrowRight size={15} /></a>}
          </div>
        </div>
        <div className="ai-hero-console" aria-label="Illustrative industrial AI system flow">
          <div className="ai-console-heading"><span><i /> SYSTEM OVERVIEW</span><span>R / 04</span></div>
          <div className="ai-console-flow">
            <span><ScanEye size={16} /> VISION</span>
            <i aria-hidden="true" />
            <span><Cpu size={16} /> EDGE AI</span>
            <i aria-hidden="true" />
            <span><Network size={16} /> OPERATIONS</span>
          </div>
          <div className="ai-console-footer"><Factory size={14} /> CONNECTED SYSTEMS <span>DESIGN FOR CONTEXT</span></div>
        </div>
      </div>
    </section>
  );
}

function CapabilityGrid({ page }: { page: AiIndustryPage }) {
  const icon = iconBySlug[page.slug] ?? "cpu";

  return (
    <div className="ai-capability-grid">
      {page.capabilities.map((capability, index) => (
        <Reveal key={capability.title} delay={(index % 3) * 0.06}>
          <article className="ai-capability-card rainbow-card">
            <CardPointerGlow />
            <span className="ai-capability-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="ai-capability-icon"><Icon name={icon} size={21} /></span>
            <h3>{capability.title}</h3>
            <p>{capability.description}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

function RelatedPages({ page }: { page: AiIndustryPage }) {
  const related = page.relatedSlugs
    .map((slug) => aiIndustryPages.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is AiIndustryPage => candidate !== undefined);

  if (related.length === 0) return null;

  return (
    <section className="section ai-themed-section ai-related-section">
      <div className="container">
        <SectionHeading eyebrow="RELATED CAPABILITIES" title="Explore connected areas." description="Related topics can be combined where the operating context and integration requirements support it." />
        <div className="ai-related-grid">
          {related.map((item) => (
            <Link className="ai-related-card" href={item.href} key={item.slug}>
              <span className="eyebrow">{item.eyebrow}</span>
              <h3>{item.name}</h3>
              <span className="card-link">Explore capability <ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function RelatedProducts({ page }: { page: AiIndustryPage }) {
  const relatedProducts = (page.productSlugs ?? [])
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is Product => product !== undefined && !product.placeholder);

  if (relatedProducts.length === 0) return null;

  return (
    <section className="section ai-themed-section ai-products-section">
      <div className="container">
        <SectionHeading eyebrow="RELATED PRODUCT CONCEPTS" title="Hardware to evaluate." description="These existing product pages describe illustrative concepts; confirm interfaces and specifications for your application." />
        <div className="product-grid">
          {relatedProducts.map((product, index) => (
            <ProductCard key={product.slug} product={product} index={index} href={`/products/${product.slug}`} actionLabel="Explore concept" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiIndustryLanding() {
  return (
    <main className="ai-industry-shell">
      <AiIndustryHero
        title={aiIndustryHub.title}
        description={aiIndustryHub.description}
        image={aiIndustryHub.heroImage}
        imageAlt={aiIndustryHub.heroAlt}
        breadcrumbs={[{ label: "AI & Industry 4.0" }]}
        landing
      />

      <section className="section ai-themed-section ai-intro-section">
        <div className="container ai-intro-layout">
          <div>
            <span className="eyebrow">ENGINEERING INTELLIGENCE</span>
            <h2>{aiIndustryHub.introTitle}</h2>
          </div>
          <div>
            <p>{aiIndustryHub.intro}</p>
            <Link className="text-button" href="/engineering-services">Explore engineering services <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section ai-themed-section ai-services-section" id="services">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="AI & INDUSTRY 4.0" title="Explore the capability areas." description="From visual intelligence to connected manufacturing, start with the question your operation needs to answer." />
            <span className="section-side-note"><span className="blue-dot" /> 08 AREAS</span>
          </div>
          <div className="ai-service-grid">
            {aiIndustryPages.map((page, index) => (
              <Reveal key={page.slug} delay={(index % 4) * 0.05}>
                <Link className="ai-service-card rainbow-card" href={page.href}>
                  <CardPointerGlow />
                  <div className="ai-service-card-top">
                    <span><Icon name={iconBySlug[page.slug] ?? "cpu"} size={22} /></span>
                    <i>{String(index + 1).padStart(2, "0")}</i>
                  </div>
                  <span className="eyebrow">{page.eyebrow}</span>
                  <h3>{page.name}</h3>
                  <p>{page.description}</p>
                  <span className="card-link">Explore capability <ArrowRight size={15} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section ai-themed-section ai-architecture-section">
        <div className="container">
          <div className="ai-architecture-heading">
            <div>
              <span className="eyebrow eyebrow-light">INTEGRATION OVERVIEW</span>
              <h2>Connect the parts that make the workflow useful.</h2>
              <p>Illustrative architecture only. Components, interfaces and data paths depend on the application and site.</p>
            </div>
            <Link className="button button-outline ai-outline-light" href="/solutions/industrial-iot">Explore Industrial IoT <ArrowUpRight size={15} /></Link>
          </div>
          <div className="ai-integration-flow">
            {aiIndustryHub.integrationSteps.map((step, index) => (
              <div className="ai-integration-step" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {index < aiIndustryHub.integrationSteps.length - 1 && <ArrowRight className="ai-integration-arrow" size={18} aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section ai-themed-section ai-applications-section">
        <div className="container ai-applications-layout">
          <SectionHeading eyebrow="INDUSTRY APPLICATIONS" title="Start with the work in front of you." description="Potential contexts depend on available data, operating conditions and technical fit." />
          <ul className="ai-application-list">
            {aiIndustryHub.applications.map((application) => <li key={application}><span />{application}</li>)}
          </ul>
        </div>
      </section>

      <section className="section ai-themed-section ai-faq-section">
        <div className="container faq-layout">
          <SectionHeading eyebrow="GOOD TO KNOW" title="Questions, meet answers." description="A few useful considerations before shaping an AI or connected-factory project." />
          <Accordion items={aiIndustryHub.faqs} />
        </div>
      </section>

      <section className="ai-themed-section ai-cta-section">
        <div className="container ai-cta-inner">
          <div><span className="eyebrow eyebrow-light">START WITH A CONVERSATION</span><h2>Bring us the problem. We’ll explore the system around it.</h2><p>Share your workflow, environment and integration needs with the RUVEXON team.</p></div>
          <Link className="button button-primary" href="/contact#enquiry-form">Discuss your project <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}

export function AiIndustryDetail({ page }: { page: AiIndustryPage }) {
  const breadcrumbItems = [
    { label: "AI & Industry 4.0", href: "/ai-industry-4-0" },
    { label: page.name },
  ];

  return (
    <main className="ai-industry-shell">
      <AiIndustryHero
        title={page.title}
        description={page.description}
        image={page.heroImage}
        imageAlt={page.heroAlt}
        breadcrumbs={breadcrumbItems}
      />

      <section className="section ai-themed-section ai-detail-intro">
        <div className="container ai-detail-intro-layout">
          <div><span className="eyebrow">{page.eyebrow}</span><h2>{page.introTitle}</h2></div>
          <div>{page.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
      </section>

      <section className="section ai-themed-section ai-detail-capabilities" id="capabilities">
        <div className="container">
          <SectionHeading eyebrow="CAPABILITY AREAS" title="A system built around the work." description={`Explore the components that may contribute to ${page.name.toLowerCase()} initiatives.`} />
          <CapabilityGrid page={page} />
        </div>
      </section>

      <section className="section ai-themed-section ai-workflow-section">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="REFERENCE WORKFLOW" title="Follow the information through the system." description="Choose a stage to see its role in this illustrative workflow. Actual sequence and interfaces vary by implementation." />
            <span className="section-side-note"><span className="blue-dot" /> {String(page.workflow.length).padStart(2, "0")} STAGES</span>
          </div>
          <AiIndustryWorkflow steps={page.workflow} />
        </div>
      </section>

      <section className="section ai-themed-section ai-technology-section">
        <div className="container ai-technology-layout">
          <div><span className="eyebrow eyebrow-light">TECHNICAL LANDSCAPE</span><h2>Choose interfaces for the environment.</h2><p>Reference technologies and integration areas are candidates for technical discovery—not a fixed bill of materials or confirmed compatibility list.</p></div>
          <div className="ai-technology-tags">{page.technologies.map((technology, index) => <span key={technology}><i>{String(index + 1).padStart(2, "0")}</i>{technology}</span>)}</div>
        </div>
      </section>

      <section className="section ai-themed-section ai-detail-applications">
        <div className="container ai-applications-layout">
          <SectionHeading eyebrow="APPLICATIONS" title="Operating contexts." description="Potential applications are subject to technical fit, data readiness and operating requirements." />
          <ul className="ai-application-list">{page.applications.map((application) => <li key={application}><span />{application}</li>)}</ul>
        </div>
      </section>

      {page.verificationNotes && (
        <section className="section ai-themed-section ai-verification-section">
          <div className="container">
            <span className="eyebrow">IMPLEMENTATION NOTES</span>
            <h2>Confirm the details before specifying a system.</h2>
            <ul>{page.verificationNotes.map((note) => <li key={note}>{note}</li>)}</ul>
          </div>
        </section>
      )}

      <section className="section ai-themed-section ai-faq-section">
        <div className="container faq-layout">
          <SectionHeading eyebrow="GOOD TO KNOW" title={`Questions about ${page.name.toLowerCase()}.`} description="Use these prompts to frame an informed technical conversation." />
          <Accordion items={page.faqs} />
        </div>
      </section>

      <RelatedProducts page={page} />
      <RelatedPages page={page} />

      <section className="ai-themed-section ai-cta-section">
        <div className="container ai-cta-inner">
          <div><span className="eyebrow eyebrow-light">START WITH A CONVERSATION</span><h2>Discuss {page.name.toLowerCase()} with RUVEXON.</h2><p>Share the operating context, available interfaces and the outcome you want to explore.</p></div>
          <Link className="button button-primary" href="/contact#enquiry-form">Enquire now <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
