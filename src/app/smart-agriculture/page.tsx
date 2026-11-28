import type { Metadata } from "next";
import { SmartAgricultureLanding } from "@/components/sections/SmartAgriculture";
import { smartAgricultureHub } from "@/data/smart-agriculture";

const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
const canonical = new URL(smartAgricultureHub.href, siteOrigin).toString();

export const metadata: Metadata = {
  title: smartAgricultureHub.metaTitle,
  description: smartAgricultureHub.metaDescription,
  alternates: { canonical },
  openGraph: {
    title: `${smartAgricultureHub.metaTitle} | RUVEXON`,
    description: smartAgricultureHub.metaDescription,
    url: canonical,
    siteName: "RUVEXON",
    type: "website",
    images: [{ url: smartAgricultureHub.heroImage, alt: smartAgricultureHub.heroAlt }],
  },
};

export default function SmartAgriculturePage() {
  return <SmartAgricultureLanding />;
}
