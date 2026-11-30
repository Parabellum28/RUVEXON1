import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

type FooterLink = {
  label: string;
  href: string;
};

const groups: { title: string; href?: string; links: FooterLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/engineering-services" },
      { label: "Products", href: "/products" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "AI & Industry 4.0",
    href: "/ai-industry-4-0",
    links: [
      { label: "Image Analytics", href: "/ai-industry-4-0/image-analytics" },
      { label: "Industry 4.0", href: "/solutions/industry-4-0" },
      { label: "AI / ML Services", href: "/ai-industry-4-0/ai-ml-services" },
      { label: "Custom Industry Software", href: "/ai-industry-4-0/custom-industry-software" },
      { label: "AI Vision Camera", href: "/products/ai-vision-camera" },
      { label: "ANPR Solutions", href: "/ai-industry-4-0/anpr-solutions" },
      { label: "AI Defect Detection", href: "/ai-industry-4-0/ai-defect-detection" },
      { label: "Cell Plate Analytics", href: "/ai-industry-4-0/cell-plate-analytics" },
    ],
  },
  {
    title: "Smart Agriculture",
    href: "/smart-agriculture",
    links: [
      { label: "Agriculture", href: "/smart-agriculture" },
      { label: "AgriLens", href: "/products/agri-lens" },
      { label: "7-in-1 Soil Sensor", href: "/products/7-in-1-soil-sensor" },
      { label: "Motor Controller", href: "/products/smart-agricultural-motor-controller" },
      { label: "Smart Irrigation System", href: "/products/smart-irrigation-system" },
      { label: "Soil Moisture Sensor", href: "/products/soil-moisture-sensor" },
      { label: "Soil NPK Sensor", href: "/products/soil-npk-sensor" },
      { label: "Soil pH Sensor", href: "/products/soil-ph-sensor" },
    ],
  },
  {
    title: "IoT Products",
    href: "/iot-products",
    links: [
      { label: "Agricultural IoT Gateway", href: "/products/agricultural-iot-gateway" },
      { label: "Automatic Weather Station", href: "/products/automatic-weather-station" },
      { label: "Deep Freezer IoT", href: "/products/deep-freezer-iot" },
      { label: "Industrial IIoT Gateway", href: "/products/industrial-iiot-edge-gateway" },
      { label: "Vibration Sensor", href: "/products/industrial-vibration-temperature-sensor" },
    ],
  },
];

const socialProfiles = [
  { label: "Instagram", type: "instagram", href: "https://www.instagram.com/ruvexon.llp" },
  { label: "Facebook", type: "facebook", href: "https://www.facebook.com/share/1CnnqmMKGc/" },
  { label: "LinkedIn", type: "linkedin", href: "https://www.linkedin.com/company/ruvexonllp/home/" },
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
            {socialProfiles.map(({ label, type, href }) => (
              <a
                aria-label={label}
                className="footer-social-icon"
                href={href}
                key={label}
                rel="noopener noreferrer"
                target="_blank"
                title={label}
              >
                <SocialGlyph type={type} />
              </a>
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
              <h2>{group.href ? <Link href={group.href}>{group.title}</Link> : group.title}</h2>
              {group.links.map((item) => (
                <Link key={item.label} href={item.href}>{item.label}</Link>
              ))}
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
