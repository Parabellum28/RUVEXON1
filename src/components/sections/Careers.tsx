import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/sections/Sections";
import { careerPrograms } from "@/data/careers";

export default function CareersLanding() {
  return (
    <main className="careers-shell">
      <section className="careers-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "Careers" }]} />
          <div className="careers-hero-layout">
            <div className="careers-hero-copy">
              <span className="careers-kicker"><Sparkles size={14} /> LEARN / BUILD / EXPLORE</span>
              <h1>Explore Internship Opportunities</h1>
              <p>Bring your curiosity to real-world technology themes. RUVEXON welcomes students and fresh graduates interested in learning across connected systems, AI, electronics and cloud technologies.</p>
              <a className="button button-primary" href="#opportunities">Explore opportunities <ArrowRight size={16} /></a>
            </div>
            <div className="careers-hero-panel" aria-label="Technology learning areas">
              <span className="careers-panel-index">R / EARLY CAREERS</span>
              <strong>Start with curiosity.<br />Grow through practice.</strong>
              <div><i /> AGRI IOT <i /> ARTIFICIAL INTELLIGENCE <i /> CLOUD</div>
              <span className="careers-panel-mark" aria-hidden="true">R</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section careers-opportunities" id="opportunities">
        <div className="container">
          <div className="careers-section-heading">
            <div>
              <span className="eyebrow">CAREERS & INTERNSHIPS</span>
              <h2>Explore a field that sparks your interest.</h2>
              <p>Browse the initial internship and fundamentals programs. Choose an opportunity to share your details and resume with the recruitment team.</p>
            </div>
            <span className="careers-count"><span /> 07 OPPORTUNITIES</span>
          </div>
          <div className="career-program-grid">
            {careerPrograms.map((program, index) => (
              <article className="career-program-card" key={program.slug}>
                <div className="career-program-image">
                  <Image src={program.image} alt={program.imageAlt} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />
                  <span className="career-program-number">0{index + 1}</span>
                </div>
                <div className="career-program-content">
                  <span className="career-program-type">INTERNSHIP / LEARNING PROGRAM</span>
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  <Link className="career-apply-link" href={`/careers/apply/${program.slug}`}>
                    Apply Now <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="careers-bottom-cta">
        <div className="container careers-bottom-inner">
          <div><span className="eyebrow eyebrow-light">YOUR NEXT STEP</span><h2>Ready to share what you&apos;re curious about?</h2><p>Select a program and send your application to the RUVEXON recruitment team.</p></div>
          <a className="button button-primary" href="#opportunities">View opportunities <ArrowRight size={16} /></a>
        </div>
      </section>
    </main>
  );
}
