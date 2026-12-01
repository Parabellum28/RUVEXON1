import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SalesChatbot from "@/components/ui/SalesChatbot";
import RobotCursor from "@/components/ui/RobotCursor";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com";
const ogImage = "/images/robotics-hero.webp";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RUVEXON",
  url: siteUrl,
  logo: new URL("/images/ruvexon-logo.svg", siteUrl).toString(),
  email: "ruthvik@ruvexon.com",
  telephone: "+91 73533 86699",
  sameAs: [
    "https://www.instagram.com/ruvexon.llp",
    "https://www.facebook.com/share/1CnnqmMKGc/",
    "https://www.linkedin.com/company/ruvexonllp/home/",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "RUVEXON",
  url: siteUrl,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RUVEXON | Engineering Intelligence. Powering Autonomy.",
    template: "%s | RUVEXON",
  },
  description: "Intelligent engineering across robotics, industrial automation, Industrial IoT and AI systems.",
  openGraph: {
    title: "RUVEXON | Engineering Intelligence. Powering Autonomy.",
    description: "Connecting physical systems with digital intelligence.",
    siteName: "RUVEXON",
    type: "website",
    images: [{ url: ogImage, alt: "Engineer working with robotics equipment in a modern lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RUVEXON | Engineering Intelligence. Powering Autonomy.",
    description: "Connecting physical systems with digital intelligence.",
    images: [ogImage],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }} />
        <a className="skip-link" href="#main-content">Skip to content</a><Header /><div id="main-content" tabIndex={-1}>{children}</div><Footer /><SalesChatbot /><RobotCursor />
      </body>
    </html>
  );
}
