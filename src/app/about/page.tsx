import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Cpu, Network, Workflow } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/sections/Sections";
import CardPointerGlow from "@/components/ui/CardPointerGlow";

export const metadata: Metadata = {
  title: "About | Intelligent Engineering",
  description: "Learn about RUVEXON's focus on intelligent engineering, robotics, industrial automation and connected systems.",
  alternates: { canonical: new URL("/about", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
};

export default function AboutPage() {
  return <main><PageHero eyebrow="ABOUT RUVEXON" title="Engineering for a more intelligent world." description="We work at the intersection of engineering, robotics, industrial automation and AI—connecting physical systems with digital intelligence." breadcrumbs={[{ label: "About" }]} badge="01" />
    <section className="section about-statement"><div className="container about-statement-layout"><span className="eyebrow">OUR POSITIONING</span><h2>Intelligent systems are built by connecting the right disciplines.</h2><p>RUVEXON brings a systems perspective to engineering challenges. We think across hardware, connectivity, software and intelligence to help shape solutions that can fit into real operating environments.</p></div></section>
    <section className="section principles-section"><div className="container"><SectionHeading eyebrow="HOW WE APPROACH THE WORK" title="A grounded engineering mindset." description="Principles that keep the focus on useful systems, technical fit and the people who operate them." /><div className="principle-grid">
      {[["Systems thinking", "Connect decisions across hardware, software, data and operations.", Network], ["Practical intelligence", "Apply automation and AI where they support a clear operational need.", Cpu], ["Thoughtful integration", "Consider interfaces, constraints and existing systems from the start.", Workflow]].map(([title, copy, Icon]) => <article className="principle-card rainbow-card" key={title as string}><CardPointerGlow /><span><Icon size={22} strokeWidth={1.6} /></span><h3>{title as string}</h3><p>{copy as string}</p></article>)}
    </div></div></section>
    <section className="about-quote-section"><div className="container"><span className="eyebrow eyebrow-light">THE RUVEXON APPROACH</span><blockquote>“Good engineering makes the complex feel connected, understandable and ready for what comes next.”</blockquote><span className="quote-note"></span></div></section>
    <section className="section about-focus"><div className="container about-focus-layout"><div><span className="eyebrow">AREAS OF FOCUS</span><h2>Bridging physical systems and digital intelligence.</h2><p>Our work spans the design, development and integration of intelligent systems across different operational settings.</p></div><div className="focus-pill-list"><Link href="/solutions/industrial-iot">Industrial IoT <ArrowUpRight size={15} /></Link><Link href="/platforms/simlabs">Robotics platforms <ArrowUpRight size={15} /></Link><Link href="/solutions/ai-computer-vision">AI & computer vision <ArrowUpRight size={15} /></Link><Link href="/engineering-services">Engineering services <ArrowUpRight size={15} /></Link></div></div></section>
  </main>;
}
