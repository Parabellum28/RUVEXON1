import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { platforms } from "@/data/catalog";
import { ArchitectureDiagram, CapabilityCards, FeatureList, PageHero, SectionHeading } from "@/components/sections/Sections";

export function generateStaticParams() {
  return platforms.map(({ slug }) => ({ slug }));
}

type SlugParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: SlugParams): Promise<Metadata> {
  const { slug } = await params;
  const platform = platforms.find((item) => item.slug === slug);
  if (!platform) return { title: "Platform not found" };
  return {
    title: `${platform.name} — ${platform.verb}`,
    description: platform.description,
    alternates: { canonical: new URL(`/platforms/${platform.slug}`, process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
  };
}

export default async function PlatformPage({ params }: SlugParams) {
  const { slug } = await params;
  const platform = platforms.find((item) => item.slug === slug);
  if (!platform) notFound();

  return <main className={`platform-detail platform-detail-${platform.accent}`}>
    <PageHero eyebrow={`ROBOTICS PLATFORM / ${platform.verb}`} title={platform.title} description={platform.description} breadcrumbs={[{ label: "Platforms", href: "/platforms/simlabs" }, { label: platform.name }]} badge={platform.name.slice(0, 2).toUpperCase()} />
    <section className="section solution-overview"><div className="container overview-layout"><div><span className="eyebrow">{platform.name} / OVERVIEW</span><h2>A focused role in a connected robotics lifecycle.</h2></div><div><p className="overview-copy">{platform.overview}</p><p className="muted-copy">SIMLABS, ARC and NEXUS are platform concepts. Their architecture and availability depend on the needs of each application.</p></div></div></section>
    <section className="section capability-section"><div className="container"><SectionHeading eyebrow={`${platform.name} / CAPABILITIES`} title="Designed to work as a system." description="A modular set of capability areas that can be shaped around the robot, environment and mission." /><CapabilityCards items={platform.capabilities} icon={platform.slug === "simlabs" ? "scan-eye" : platform.slug === "arc" ? "workflow" : "radio"} showAttribution={platform.slug === "nexus"} /></div></section>
    <section className="architecture-section"><div className="container"><SectionHeading eyebrow="SYSTEM ARCHITECTURE" title="A clear path through complexity." description="An illustrative reference pattern—not a fixed architecture or product specification." /><ArchitectureDiagram platform={platform} /></div></section>
    <section className="technology-section"><div className="container technology-layout"><div><span className="eyebrow eyebrow-light">TECHNOLOGY ECOSYSTEM</span><h2>Built to work with a broader ecosystem.</h2><p>These are reference technologies that may be considered where they fit. They are ecosystem technologies, not claims of proprietary RUVEXON products.</p></div><div className="technology-tags">{platform.technologies.map((item, index) => <span className="technology-tag" key={item}><i>0{index + 1}</i>{item}<ArrowUpRight size={14} /></span>)}</div></div></section>
    <section className="section application-section"><div className="container application-layout"><SectionHeading eyebrow="APPLICATIONS" title="Support for different missions." description="Potential applications are determined by the system, operating environment and integration scope." /><FeatureList items={platform.applications} /></div></section>
    <section className="platform-loop"><div className="container platform-loop-inner"><span className="eyebrow">THE ROBOTICS LIFECYCLE</span><div className="platform-loop-steps">{["SIMULATE", "DEPLOY", "OPERATE", "LEARN"].map((item, index) => <span className={index === (platform.slug === "simlabs" ? 0 : platform.slug === "arc" ? 1 : 2) ? "loop-active" : ""} key={item}>{item}<i>{index < 3 && <ArrowRight size={15} />}</i></span>)}<b>↻ SIMULATE AGAIN</b></div><Link href="/platforms/simlabs" className="loop-link">Explore the full platform family <ArrowRight size={15} /></Link></div></section>
  </main>;
}
