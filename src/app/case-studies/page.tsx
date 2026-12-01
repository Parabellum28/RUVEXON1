import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/sections/Sections";
import CardPointerGlow from "@/components/ui/CardPointerGlow";

export const metadata: Metadata = {
  title: "Case Studies & Scenarios",
  description: "Illustrative engineering scenarios showing the kinds of questions RUVEXON can help teams explore. No customer projects or outcomes are claimed.",
  alternates: { canonical: new URL("/case-studies", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
};

const scenarios = [
  { index: "01", type: "INDUSTRY 4.0", title: "Connecting an existing production line", prompt: "How might existing machines share timely operational signals with a monitoring workflow?", considerations: ["Reviewing available machine interfaces", "Choosing an edge and telemetry approach", "Presenting useful operational context"] },
  { index: "02", type: "ROBOTICS", title: "Planning a mobile robot system", prompt: "What sensing, navigation and safety considerations shape an autonomous mobile robot?", considerations: ["Understanding the operating environment", "Evaluating localization and path planning", "Defining mission and safety logic"] },
  { index: "03", type: "COMPUTER VISION", title: "Exploring a visual quality workflow", prompt: "Where could camera-based inspection support a repeatable, human-reviewed process?", considerations: ["Selecting capture conditions", "Establishing review workflows", "Planning deployment and monitoring"] },
  { index: "04", type: "SMART AGRICULTURE", title: "Connecting field conditions", prompt: "How can soil and environmental data become easier to monitor across a growing area?", considerations: ["Mapping sensor placement", "Connecting field telemetry", "Visualizing changing conditions"] },
];

export default function CaseStudiesPage() {
  return <main><PageHero eyebrow="CASE STUDIES / ILLUSTRATIVE SCENARIOS" title="Start with the questions that matter." description="These sample scenarios illustrate the kinds of engineering questions teams may explore with connected systems and automation." breadcrumbs={[{ label: "Case studies" }]} badge="07" />
    <section className="section case-page-section"><div className="container"><div className="case-disclaimer"><span className="eyebrow">TRANSPARENCY NOTE</span><p>The content below is illustrative only. It does not represent actual RUVEXON customers, engagements, results or performance outcomes.</p></div><SectionHeading eyebrow="ENGINEERING SCENARIOS" title="Possibilities, not project claims." description="Each example is a starting point for technical discovery—not a report of completed work." /><div className="scenario-grid">{scenarios.map((scenario) => <article className="scenario-card rainbow-card" key={scenario.index}><CardPointerGlow /><div className="scenario-card-head"><span>{scenario.type}</span><b>{scenario.index}</b></div><h3>{scenario.title}</h3><p>{scenario.prompt}</p><div className="scenario-considerations"><span>QUESTIONS TO EXPLORE</span>{scenario.considerations.map((item) => <i key={item}><ArrowRight size={13} />{item}</i>)}</div><span className="scenario-label">ILLUSTRATIVE SCENARIO <ArrowUpRight size={14} /></span></article>)}</div></div></section>
  </main>;
}
