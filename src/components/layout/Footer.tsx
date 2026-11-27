import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const groups = [
  {
    className: "footer-company",
    title: "Company",
    links: [
      ["About RUVEXON", "/about"],
      ["Engineering Services", "/engineering-services"],
      ["Case Studies", "/case-studies"],
      ["Insights", "/insights"],
    ],
  },
  {
    className: "footer-ai-industry",
    title: "AI & Industry 4.0",
    links: [
      ["Industry 4.0 & Smart Factory", "/solutions/industry-4-0"],
      ["AI & Computer Vision", "/solutions/ai-computer-vision"],
      ["AI/ML Automation", "/solutions/ai-automation"],
      ["Enterprise & Pharma IT", "/solutions/enterprise-pharma-it"],
      ["Robotics & Digital Twins", "/platforms/simlabs"],
    ],
  },
  {
    className: "footer-agriculture",
    title: "Smart Agriculture",
    links: [
      ["Smart Agriculture", "/solutions/smart-agriculture"],
      ["Water Management", "/solutions/water-management"],
      ["Industries", "/industries"],
    ],
  },
  {
    className: "footer-products",
    title: "IoT Products",
    links: [
      ["Product Catalogue", "/products"],
      ["Industrial IoT & Edge Computing", "/solutions/industrial-iot"],
      ["Robotics Platforms", "/platforms/simlabs"],
    ],
  },
] as const;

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
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
            <span className="brand-word">RUVEXON<span className="brand-period">.</span><small>ENGINEERING INTELLIGENCE</small></span>
          </Link>
          <p className="footer-tagline">Engineering Intelligence. Powering Autonomy.</p>
          <p className="footer-description">Engineering intelligence for connected, autonomous and more responsive systems.</p>
          <div className="footer-socials" role="group" aria-label="Social profiles to be confirmed">
            {socialProfiles.map(({ label, type }) => (
              <span className="footer-social-placeholder" key={label} role="img" aria-label={`${label} profile to be confirmed`} title={`${label} profile to be confirmed`}>
                <SocialGlyph type={type} />
              </span>
            ))}
          </div>
          <p className="footer-placeholder-note">[Social profile links to be confirmed]</p>
          <div className="footer-location">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <span className="footer-info-label">Location</span>
              <span className="footer-placeholder">[Office location to be confirmed]</span>
            </div>
          </div>
        </div>

        {groups.map((group) => (
          <nav className={`footer-column ${group.className}`} key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            {group.links.map(([label, href]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
        ))}

        <section className="footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Contact Us</h2>
          <ul>
            <li>
              <Phone size={17} aria-hidden="true" />
              <span><span className="footer-info-label">Phone</span><span className="footer-placeholder">[+91 73533 96699]</span></span>
            </li>
            <li>
              <Mail size={17} aria-hidden="true" />
              <span><span className="footer-info-label">Email</span><span className="footer-placeholder">ruthvik@ruvexon.com</span></span>
            </li>
            <li>
              <Building2 size={17} aria-hidden="true" />
              <span><span className="footer-info-label">Office</span><span className="footer-placeholder">[Office address to be confirmed]</span></span>
            </li>
          </ul>
          <Link className="footer-contact-link" href="/contact#enquiry-form">Open contact form <ArrowRight size={14} aria-hidden="true" /></Link>
        </section>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} RUVEXON. All rights reserved.</span>
        <div className="footer-legal" aria-label="Legal pages">
          <span className="footer-legal-placeholder" aria-label="Privacy Policy page not yet available">Privacy Policy <small>Coming soon</small></span>
          <span className="footer-legal-placeholder" aria-label="Terms and Conditions page not yet available">Terms &amp; Conditions <small>Coming soon</small></span>
        </div>
      </div>
    </footer>
  );
}
