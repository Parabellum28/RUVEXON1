import Link from "next/link";
import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowRight, Check } from "lucide-react";
import { droneCategories } from "@/data/drones";
import { SectionHeading } from "@/components/sections/Sections";
import { Reveal } from "@/components/ui/Reveal";

export default function DroneSystems() {
  return (
    <section className="section drone-section" aria-label="Drone systems">
      <div className="container">
        <SectionHeading
          eyebrow="DRONE SYSTEMS"
          title="Aerial Intelligence. Engineered for Industry."
          description="Two drone categories extending RUVEXON's connected systems approach into aerial operations."
        />
        <div className="drone-category-grid">
          {droneCategories.map((category, index) => (
            <Reveal key={category.slug} delay={index * 0.1}>
              <Link href={`/products/${category.slug}`} className={`drone-category-card rainbow-card drone-card-${category.droneGroup}`}>
                <div className="drone-category-media">
                  {existsSync(path.join(process.cwd(), "public", category.image)) && (
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 850px) 100vw, 50vw"
                      className="drone-category-image"
                    />
                  )}
                  <span className="drone-category-eyebrow">{category.eyebrow}</span>
                </div>
                <div className="drone-category-body">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <ul className="drone-category-points">
                    {category.capabilities.slice(0, 4).map((capability) => (
                      <li key={capability}><Check size={13} aria-hidden="true" />{capability}</li>
                    ))}
                  </ul>
                  <span className="card-link">Explore {category.shortName} <ArrowRight size={15} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
