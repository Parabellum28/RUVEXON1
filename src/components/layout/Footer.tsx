import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { products } from "@/data/catalog";

type FooterLink = {
  label: string;
  href?: string;
  productSlug?: string;
};

const groups: { title: string; links: FooterLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About RUVEXON", href: "/about" },
      { label: "Engineering Services", href: "/engineering-services" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Insights", href: "/insights" },
    ],
  },
  {
    title: "Artificial Intelligence (AI) & Vision Products",
    links: [
      { label: "AI Defect Detection" },
      { label: "Cell Plate Analytics Engine" },
      { label: "ANPR Number Plate Recognition" },
      { label: "AI Vision Camera Counter" },
    ],
  },
  {
    title: "Industry 4.0 Solutions & Smart Factory Infrastructure",
    links: [
      { label: "Industrial IIoT Edge Gateway", productSlug: "industrial-iiot-edge-gateway" },
      { label: "Vibration & Temperature Sensor", productSlug: "industrial-vibration-temperature-sensor" },
      { label: "AI Vision Inspection Camera", productSlug: "ai-vision-camera" },
    ],
  },
  {
    title: "Agri IoT Solutions & Precision Farming Hardware",
    links: [
      { label: "Agri Lens Optical Scanner", productSlug: "agri-lens" },
      { label: "Soil Moisture Sensor", productSlug: "soil-moisture-sensor" },
      { label: "7-in-1 Soil Sensor Device", productSlug: "7-in-1-soil-sensor" },
      { label: "Soil Conductivity Sensor" },
      { label: "Soil Temperature & Humidity Device" },
      { label: "Soil pH Device", productSlug: "soil-ph-sensor" },
      { label: "Soil NPK Sensor", productSlug: "soil-npk-sensor" },
      { label: "Agricultural IoT Gateway", productSlug: "agricultural-iot-gateway" },
      { label: "Gate Valve Actuator" },
      { label: "Smart Motor Controller", productSlug: "smart-agricultural-motor-controller" },
      { label: "Smart Irrigation System", productSlug: "smart-irrigation-system" },
    ],
  },
  {
    title: "Environmental & Smart Facility IoT Solutions",
    links: [
      { label: "Automatic Weather Station", productSlug: "automatic-weather-station" },
      { label: "Deep Freezer IoT Device", productSlug: "deep-freezer-iot" },
      { label: "Lux Light Meter" },
      { label: "Relative Humidity Meter" },
    ],
  },
  {
    title: "Water Meter Solutions & Digital Flow Systems",
    links: [
      { label: "Smart Water Meter Solution", productSlug: "digital-water-meter" },
      { label: "Smart Water I/O Modules" },
      { label: "Smart Watering System" },
    ],
  },
  {
    title: "Enterprise Procurement Solutions",
    links: [
      { label: "Astraa Procurement System" },
    ],
  },
  {
    title: "Pharma IT Solutions & R&D Laboratory Software",
    links: [
      { label: "Chem Reg Software" },
      { label: "Chem Invent Application" },
    ],
  },
];

const socialProfiles = [
  { label: "Instagram", type: "instagram" },
  { label: "Facebook", type: "facebook" },
  { label: "LinkedIn", type: "linkedin" },
] as const;

function SocialGlyph({ type }: { type: (typeof socialProfiles)[number]["type"] }) {
  if (type === "instagram") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.6" cy="6.6" r=".8" fill="currentColor" stroke="none" /></svg>;
  }
  if (type === "facebook") {
    return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.7 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5H17V3.6c-.3 0-1.2-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.2H8v3.1h2.6v8h3.1Z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M6 9v9M6 6.2v.1M10.5 18v-5c0-2.1 4.5-2.3 4.5.2V18M10.5 10v8M4 3.8h16a.2.2 0 0 1 .2.2v16a.2.2 0 0 1-.2.2H4a.2.2 0 0 1-.2-.2V4a.2.2 0 0 1 .2-.2Z" /></svg>;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand brand-footer" aria-label="RUVEXON home">
            <Image src="/images/ruvexon-footer-logo.svg" alt="" width={1586} height={493} className="brand-logo" />
          </Link>
          <p className="footer-tagline">Engineering Intelligence. Powering Autonomy.</p>
          <p className="footer-description">Engineering intelligence for connected, autonomous and more responsive systems.</p>
          <div className="footer-socials" role="group" aria-label="Social profiles">
            {socialProfiles.map(({ label, type }) => (
              <span className="footer-social-icon" key={label} role="img" aria-label={label} title={label}>
                <SocialGlyph type={type} />
              </span>
            ))}
          </div>
          <div className="footer-location">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <span className="footer-info-label">Location</span>
            </div>
          </div>
        </div>

        <div className="footer-navigation">
          {groups.map((group) => (
            <nav className="footer-column" key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              {group.links.map((item) => {
                const product = item.productSlug
                  ? products.find(({ slug }) => slug === item.productSlug)
                  : undefined;
                const href = item.href ?? (product && !product.placeholder ? `/products/${product.slug}` : undefined);

                return href
                  ? <Link key={item.label} href={href}>{item.label}</Link>
                  : <span className="footer-product-unavailable" key={item.label}>{item.label}</span>;
              })}
            </nav>
          ))}
        </div>

        <section className="footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Contact Us</h2>
          <ul>
            <li>
              <Phone size={17} aria-hidden="true" />
              <span><span className="footer-info-label">Phone</span><span className="footer-contact-value">+91 73533 86699</span></span>
            </li>
            <li>
              <Mail size={17} aria-hidden="true" />
              <span><span className="footer-info-label">Email</span><span className="footer-contact-value">ruthvik@ruvexon.com</span></span>
            </li>
          </ul>
          <Link className="footer-contact-link" href="/contact#enquiry-form">Open contact form <ArrowRight size={14} aria-hidden="true" /></Link>
        </section>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} RUVEXON. All rights reserved.</span>
        <div className="footer-legal" aria-label="Legal pages">
          <span className="footer-legal-item">Privacy Policy</span>
          <span className="footer-legal-item">Terms &amp; Conditions</span>
        </div>
      </div>
    </footer>
  );
}
