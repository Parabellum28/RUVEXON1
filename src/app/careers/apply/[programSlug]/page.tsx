import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CareerApplication from "@/components/sections/CareerApplication";
import { careerPrograms, getCareerProgram } from "@/data/careers";

export const dynamicParams = false;

export function generateStaticParams() {
  return careerPrograms.map(({ slug }) => ({ programSlug: slug }));
}

type ProgramParams = { params: Promise<{ programSlug: string }> };

export async function generateMetadata({ params }: ProgramParams): Promise<Metadata> {
  const { programSlug } = await params;
  const program = getCareerProgram(programSlug);
  if (!program) return { title: "Application not found", robots: { index: false, follow: false } };

  const canonical = new URL(`/careers/apply/${program.slug}`, process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString();
  return {
    title: `Apply for ${program.title}`,
    description: `Submit an application for the ${program.title} opportunity at RUVEXON.`,
    alternates: { canonical },
    robots: { index: false, follow: false },
  };
}

export default async function CareerApplicationPage({ params }: ProgramParams) {
  const { programSlug } = await params;
  const program = getCareerProgram(programSlug);
  if (!program) notFound();
  return <CareerApplication program={program} />;
}
