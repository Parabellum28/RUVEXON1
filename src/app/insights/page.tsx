import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Boxes, Bot, Workflow } from "lucide-react";
import { insights } from "@/data/catalog";
import { PageHero, SectionHeading } from "@/components/sections/Sections";
import CardPointerGlow from "@/components/ui/CardPointerGlow";

export const metadata: Metadata = {
  title: "Insights & Resources",
  description: "Sample editorial topics on robotics, connected operations and applied AI from RUVEXON.",
  alternates: { canonical: new URL("/insights", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
};

const topics = [
  { title: "Connecting equipment data with operational context", category: "CONNECTED OPERATIONS", description: "Sample topic: the practical questions that shape an industrial telemetry workflow.", icon: Workflow },
  { title: "Building a robotics stack around the mission", category: "ROBOTICS", description: "Sample topic: thinking through sensing, control and mission logic as a connected system.", icon: Bot },
  { title: "Bringing computer vision into an existing process", category: "APPLIED AI", description: "Sample topic: image capture, operational constraints and human review in visual workflows.", icon: Boxes },
];

export default function InsightsPage() {
  return <main><PageHero eyebrow="INSIGHTS & RESOURCES" title="Ideas for what comes next." description="Explore sample editorial topics across intelligent engineering, robotics, connected operations and applied AI." breadcrumbs={[{ label: "Insights" }]} badge="08" />
    <section className="section insights-page-section"><div className="container"><div className="sample-content-note"><span className="eyebrow">SAMPLE CONTENT</span><p>These are sample editorial topics and excerpts, clearly labelled for demonstration. They are not published articles or technical guidance.</p></div><SectionHeading eyebrow="EDITORIAL / SAMPLE TOPICS" title="Perspectives for connected systems." description="A preview of themes that could support engineering teams as they explore new technologies." /><div className="insights-grid insights-page-grid">{insights.map((item, index) => <article className="insight-card rainbow-card" key={item.title}><CardPointerGlow /><div className={`insight-art insight-art-${index}`}><div className="insight-art-lines" /><span>{index === 0 ? <Workflow size={25} /> : index === 1 ? <Bot size={25} /> : <Boxes size={25} />}</span><b>SAMPLE / 0{index + 1}</b></div><div className="insight-copy"><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><p>{item.excerpt}</p><span className="insight-read">{item.read} <ArrowRight size={14} /></span></div></article>)}</div><div className="topic-list"><h3>More topics in the making</h3>{topics.map(({ title, category, description, icon: Icon }) => <article className="topic-row" key={title}><span className="topic-icon"><Icon size={20} /></span><div><span className="eyebrow">{category} / SAMPLE TOPIC</span><h4>{title}</h4><p>{description}</p></div><ArrowUpRight size={17} /></article>)}</div></div></section>
  </main>;
}
