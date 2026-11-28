import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/sections/Sections";
import CareerApplicationForm from "@/components/ui/CareerApplicationForm";
import type { CareerProgram } from "@/data/careers";

export default function CareerApplication({ program }: { program: CareerProgram }) {
  return (
    <main className="career-application-shell">
      <section className="career-application-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "Careers", href: "/careers" }, { label: "Apply" }]} />
          <div className="career-application-heading">
            <Link className="career-back-link" href="/careers"><ArrowLeft size={14} /> All opportunities</Link>
            <span className="eyebrow">CAREERS / APPLICATION</span>
            <h1>Apply for {program.title}</h1>
            <p>{program.description}</p>
          </div>
        </div>
      </section>
      <section className="section career-application-section">
        <div className="container career-application-layout">
          <aside className="career-application-aside">
            <span className="career-application-label">SELECTED PROGRAM</span>
            <h2>{program.title}</h2>
            <p>Complete the form and attach your resume. Required fields are marked; the recruitment team will receive your application after successful email delivery.</p>
            <div className="career-application-aside-footer"><span>R / EARLY CAREERS</span><span>APPLICATION FORM</span></div>
          </aside>
          <CareerApplicationForm initialProgramSlug={program.slug} />
        </div>
      </section>
      <section className="career-application-footer-link">
        <Link href="/careers"><ArrowLeft size={14} /> Return to Careers</Link>
        <span>Need help? <Link href="/contact#enquiry-form">Contact RUVEXON <ArrowRight size={13} /></Link></span>
      </section>
    </main>
  );
}
