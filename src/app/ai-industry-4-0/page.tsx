import type { Metadata } from "next";
import { AiIndustryLanding } from "@/components/sections/AiIndustry";
import { aiIndustryHub } from "@/data/ai-industry";

const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
const canonical = new URL("/ai-industry-4-0", siteOrigin).toString();

export const metadata: Metadata = {
  title: "AI & Industry 4.0 Solutions",
  description: aiIndustryHub.description,
  alternates: { canonical },
  openGraph: {
    title: "AI & Industry 4.0 Solutions | RUVEXON",
    description: aiIndustryHub.description,
    url: canonical,
    siteName: "RUVEXON",
    type: "website",
    images: [{ url: aiIndustryHub.heroImage, alt: aiIndustryHub.heroAlt }],
  },
};

export default function AiIndustryLandingPage() {
  return <AiIndustryLanding />;
}
