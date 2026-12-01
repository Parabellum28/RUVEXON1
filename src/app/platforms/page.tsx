import type { Metadata } from "next";
import { platforms } from "@/data/catalog";
import { PageHero, PlatformCard, SectionHeading } from "@/components/sections/Sections";

export const metadata: Metadata = {
  title: "Robotics Platforms",
  description: "Explore SIMLABS, ARC and NEXUS—RUVEXON's robotics platform concepts for simulation, control and connectivity.",
  alternates: { canonical: new URL("/platforms", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
};

export default function PlatformsPage() {
  return <main><PageHero eyebrow="ROBOTICS / PLATFORM CONCEPTS" title="Build a more connected robotics lifecycle." description="Explore platform concepts spanning simulation, autonomous control and fleet connectivity—each with a distinct role in the robotics workflow." breadcrumbs={[{ label: "Platforms" }]} badge="03" />
    <section className="section"><div className="container"><SectionHeading eyebrow="SIMULATE / CONTROL / CONNECT" title="Three complementary ways to move forward." description="Platform concepts that can be shaped around your robot, operating environment and engineering goals." /><div className="platform-grid platform-grid-large">{platforms.map((platform) => <PlatformCard key={platform.slug} platform={platform} />)}</div><div className="workflow-bar"><span className="workflow-label">A CONTINUOUS ENGINEERING LOOP</span><div className="workflow-steps"><span>SIMULATE</span><i /><span>DEPLOY</span><i /><span>OPERATE</span><i /><span>LEARN</span><i /><span>SIMULATE AGAIN</span></div></div></div></section>
  </main>;
}
