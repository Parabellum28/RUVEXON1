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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com"),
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
      <body><a className="skip-link" href="#main-content">Skip to content</a><Header /><div id="main-content" tabIndex={-1}>{children}</div><Footer /><SalesChatbot /><RobotCursor /></body>
    </html>
  );
}
