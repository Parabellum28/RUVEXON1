import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutions } from "@/data/catalog";
import { CapabilityCards, FAQSection, FeatureList, PageHero, SectionHeading } from "@/components/sections/Sections";

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

type SlugParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) return { title: "Solution not found" };
  return { title: `${solution.name} — Solutions`, description: solution.description };
}

export default async function SolutionDetailPage({ params }: SlugParams) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) notFound();

  return <main>
    <PageHero eyebrow={solution.eyebrow} title={solution.title} description={solution.description} breadcrumbs={[{ label: "Solutions", href: "/solutions" }, { label: solution.name }]} badge="0S" />
    <section className="section solution-overview"><div className="container overview-layout"><div><span className="eyebrow">THE OPPORTUNITY</span><h2>{solution.shortName}, connected to the bigger picture.</h2></div><div><p className="overview-copy">{solution.overview}</p><p className="muted-copy">Every engagement is shaped around the available interfaces, operating conditions and goals of the team.</p></div></div></section>
    <section className="section capability-section"><div className="container"><div className="section-heading-row"><SectionHeading eyebrow="CAPABILITIES" title="A system built around the work." description={`Explore capability areas that can contribute to ${solution.name.toLowerCase()} initiatives.`} /><span className="section-side-note"><span className="blue-dot" /> MODULAR BY DESIGN</span></div><CapabilityCards items={solution.capabilities} icon={solution.icon} /></div></section>
    <section className="technology-section"><div className="container technology-layout"><div><span className="eyebrow eyebrow-light">TECHNOLOGY LANDSCAPE</span><h2>The right tools for your environment.</h2><p>Technology choices depend on your use case, existing systems and integration requirements. These are areas that may form part of a solution—not a fixed bill of materials.</p></div><div className="technology-tags">{solution.technology.map((item, index) => <span className="technology-tag" key={item}><i>0{index + 1}</i>{item}</span>)}</div></div></section>
    <section className="section application-section"><div className="container application-layout"><SectionHeading eyebrow="APPLICATIONS" title="Designed for real operating contexts." description="Potential application areas depend on environment, data availability and technical fit." /><FeatureList items={solution.applications} /></div></section>
    <FAQSection />
  </main>;
}
