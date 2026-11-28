import type { Metadata } from "next";
import { IoTProductsLanding } from "@/components/sections/IoTProducts";
import { iotHub } from "@/data/iot-products";

const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
const canonical = new URL(iotHub.href, origin).toString();

export const metadata: Metadata = {
  title: iotHub.metaTitle,
  description: iotHub.metaDescription,
  alternates: { canonical },
  openGraph: {
    title: `${iotHub.metaTitle} | RUVEXON`,
    description: iotHub.metaDescription,
    url: canonical,
    siteName: "RUVEXON",
    type: "website",
    images: [{ url: iotHub.heroImage, alt: iotHub.heroAlt }],
  },
};

export default function IoTProductsPage() {
  return <IoTProductsLanding />;
}
