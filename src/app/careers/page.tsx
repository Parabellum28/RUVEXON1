import type { Metadata } from "next";
import CareersLanding from "@/components/sections/Careers";

const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
const canonical = new URL("/careers", origin).toString();
const description = "Explore RUVEXON internship and fundamentals programs across smart agriculture, IoT, AI/ML, PCB design, security and Azure cloud technologies.";
const image = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=85";

export const metadata: Metadata = {
  title: "Careers & Internship Opportunities",
  description,
  alternates: { canonical },
  openGraph: {
    title: "Careers & Internship Opportunities | RUVEXON",
    description,
    url: canonical,
    siteName: "RUVEXON",
    type: "website",
    images: [{ url: image, alt: "Engineer working with technical equipment and electronics" }],
  },
};

export default function CareersPage() {
  return <CareersLanding />;
}
