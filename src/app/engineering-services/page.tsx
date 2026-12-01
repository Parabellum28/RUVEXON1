import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/Sections";
import { engineeringServices, engineeringServicesDescription } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Engineering Services",
  description: "Simulation, ROS 2 development, architecture and systems integration for robotics and intelligent engineering.",
  alternates: { canonical: new URL("/engineering-services", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
};

export default function EngineeringServicesPage() {
  return <main><PageHero eyebrow="ENGINEERING SERVICES" title="Make the system work as one." description={engineeringServicesDescription} breadcrumbs={[{ label: "Engineering services" }]} badge="04" />
    <section className="section service-intro"><div className="container overview-layout"><div><span className="eyebrow">ENGINEERING, END TO END</span><h2>Clarity at each layer of the system.</h2></div><p className="overview-copy">Engineering work often spans multiple disciplines and interfaces. We help teams reason through system design and implementation with the operating environment in view.</p></div></section>
    {engineeringServices.map((service, index) => <section id={service.id} className={`service-detail-section ${index % 2 ? "service-detail-alt" : ""}`} key={service.id}><div className="container service-detail-layout"><div className="service-detail-index"><span>{service.number}</span><div className="service-detail-line" /><small>RUVEXON / ENGINEERING</small></div><div className="service-detail-content"><span className="eyebrow">ENGINEERING CAPABILITY / {service.number}</span><h2>{service.name}</h2><p>{service.description}</p><ul>{service.points.map((point) => <li key={point}><Check size={15} />{point}</li>)}</ul><Link href="/contact#enquiry-form" className="text-button">Discuss this capability <ArrowRight size={16} /></Link></div><div className={`service-detail-visual service-detail-visual-${index}`}><div className="service-visual-ring ring-a" /><div className="service-visual-ring ring-b" /><div className="service-visual-core">{index === 0 ? "SIM" : index === 1 ? "ROS" : "SYS"}</div><span className="visual-coordinate">0{index + 1} / ENGINEERING</span><span className="visual-caption">{index === 0 ? "VIRTUAL ENVIRONMENT" : index === 1 ? "ROBOTICS SOFTWARE" : "SYSTEMS INTEGRATION"}</span></div></div></section>)}
  </main>;
}
