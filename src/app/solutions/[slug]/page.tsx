import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutions } from "@/data/catalog";
import { AiIndustryDetail } from "@/components/sections/AiIndustry";
import { CapabilityCards, FAQSection, FeatureList, PageHero, SectionHeading } from "@/components/sections/Sections";
import { getAiIndustryPage } from "@/data/ai-industry";
import { SmartAgricultureLanding } from "@/components/sections/SmartAgriculture";
import { smartAgricultureHub } from "@/data/smart-agriculture";

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

type SlugParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "smart-agriculture") {
    const canonical = new URL(smartAgricultureHub.href, process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString();
    return {
      title: smartAgricultureHub.metaTitle,
      description: smartAgricultureHub.metaDescription,
      alternates: { canonical },
      openGraph: {
        title: `${smartAgricultureHub.metaTitle} | RUVEXON`,
        description: smartAgricultureHub.metaDescription,
        url: canonical,
        siteName: "RUVEXON",
        type: "website",
        images: [{ url: smartAgricultureHub.heroImage, alt: smartAgricultureHub.heroAlt }],
      },
    };
  }
  const aiIndustryPage = slug === "industry-4-0" ? getAiIndustryPage(slug) : undefined;
  if (aiIndustryPage) {
    const canonical = new URL(aiIndustryPage.href, process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString();
    return {
      title: aiIndustryPage.metaTitle,
      description: aiIndustryPage.metaDescription,
      alternates: { canonical },
      openGraph: {
        title: `${aiIndustryPage.metaTitle} | RUVEXON`,
        description: aiIndustryPage.metaDescription,
        url: canonical,
        siteName: "RUVEXON",
        type: "website",
        images: [{ url: aiIndustryPage.heroImage, alt: aiIndustryPage.heroAlt }],
      },
    };
  }

  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) return { title: "Solution not found" };
  return {
    title: `${solution.name} — Solutions`,
    description: solution.description,
    alternates: { canonical: new URL(`/solutions/${solution.slug}`, process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
  };
}

export default async function SolutionDetailPage({ params }: SlugParams) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) notFound();

  if (slug === "smart-agriculture") return <SmartAgricultureLanding />;

  const aiIndustryPage = slug === "industry-4-0" ? getAiIndustryPage(slug) : undefined;
  if (aiIndustryPage) return <AiIndustryDetail page={aiIndustryPage} />;

  return <main>
    <PageHero eyebrow={solution.eyebrow} title={solution.title} description={solution.description} breadcrumbs={[{ label: "Solutions", href: "/solutions" }, { label: solution.name }]} badge="0S" />
    <section className="section solution-overview"><div className="container overview-layout"><div><span className="eyebrow">THE OPPORTUNITY</span><h2>{solution.shortName}, connected to the bigger picture.</h2></div><div><p className="overview-copy">{solution.overview}</p><p className="muted-copy">Every engagement is shaped around the available interfaces, operating conditions and goals of the team.</p></div></div></section>
    <section className="section capability-section"><div className="container"><div className="section-heading-row"><SectionHeading eyebrow="CAPABILITIES" title="A system built around the work." description={`Explore capability areas that can contribute to ${solution.name.toLowerCase()} initiatives.`} /><span className="section-side-note"><span className="blue-dot" /> MODULAR BY DESIGN</span></div><CapabilityCards items={solution.capabilities} icon={solution.icon} /></div></section>
    <section className="technology-section"><div className="container technology-layout"><div><span className="eyebrow eyebrow-light">TECHNOLOGY LANDSCAPE</span><h2>The right tools for your environment.</h2><p>Technology choices depend on your use case, existing systems and integration requirements. These are areas that may form part of a solution—not a fixed bill of materials.</p></div><div className="technology-tags">{solution.technology.map((item, index) => <span className="technology-tag" key={item}><i>0{index + 1}</i>{item}</span>)}</div></div></section>
    <section className="section application-section"><div className="container application-layout"><SectionHeading eyebrow="APPLICATIONS" title="Designed for real operating contexts." description="Potential application areas depend on environment, data availability and technical fit." /><FeatureList items={solution.applications} /></div></section>
    <FAQSection />
  </main>;
}
