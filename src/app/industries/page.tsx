import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Factory } from "lucide-react";
import { industries } from "@/data/catalog";
import { Icon, PageHero, SectionHeading } from "@/components/sections/Sections";
import CardPointerGlow from "@/components/ui/CardPointerGlow";

export const metadata: Metadata = {
  title: "Industries",
  description: "Explore the industrial and infrastructure contexts RUVEXON's intelligent engineering and automation can support.",
  alternates: { canonical: new URL("/industries", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
};

const descriptions: Record<string, string> = {
  Manufacturing: "Connected operations, machine data and automation workflows.",
  Automotive: "Robotics, production visibility and computer vision applications.",
  Logistics: "Connected assets, intelligent workflows and mobile robotics.",
  FMCG: "Manufacturing visibility, inspection and process automation.",
  "Oil & gas": "Remote monitoring, industrial telemetry and connected infrastructure.",
  Agriculture: "Field sensing, Agri IoT and crop-health monitoring.",
  Healthcare: "Connected systems and workflow software for complex operations.",
  "Life sciences": "Laboratory workflows, inventory systems and data integration.",
  "Research laboratories": "Robotics, simulation and flexible engineering platforms.",
  "Water infrastructure": "Digital metering, telemetry and distributed monitoring.",
};

const iconNames: Record<string, string> = {
  Manufacturing: "factory", Automotive: "workflow", Logistics: "radio", FMCG: "boxes",
  "Oil & gas": "activity", Agriculture: "sprout", Healthcare: "scan-eye",
  "Life sciences": "flask-conical", "Research laboratories": "cpu", "Water infrastructure": "droplets",
};

export default function IndustriesPage() {
  return <main><PageHero eyebrow="INDUSTRIES & OPERATING CONTEXTS" title="Engineering that meets the environment." description="Connected systems and intelligent automation for the teams working across industry, infrastructure and research." breadcrumbs={[{ label: "Industries" }]} badge="06" />
    <section className="section industries-page"><div className="container"><SectionHeading eyebrow="INDUSTRIES SERVED" title="Different challenges. Connected thinking." description="The right system depends on its operating environment. These are illustrative areas of focus, not a claim of customer engagements." /><div className="industry-detail-grid">{industries.map((industry, index) => <Link className="industry-detail-card rainbow-card" href={industry === "Agriculture" ? "/smart-agriculture" : industry === "Water infrastructure" ? "/solutions/water-management" : "/contact#enquiry-form"} key={industry}><CardPointerGlow /><span className="industry-detail-icon"><Icon name={iconNames[industry]} size={23} /></span><span className="industry-detail-index">0{index + 1} / CONTEXT</span><h3>{industry}</h3><p>{descriptions[industry]}</p><span className="card-link">Explore possibilities <ArrowRight size={15} /></span><ArrowUpRight className="industry-corner" size={17} /></Link>)}</div></div></section>
    <section className="industry-note"><div className="container industry-note-inner"><span className="industry-note-mark"><Factory size={24} /></span><div><span className="eyebrow eyebrow-light">BUILT AROUND CONTEXT</span><h2>Start with the constraints that make your environment unique.</h2><p>Operational conditions, system interfaces, safety requirements and people all shape the right technical approach.</p></div></div></section>
  </main>;
}
