import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const groups = [
  { title: "Explore", links: [["Solutions", "/solutions"], ["Platforms", "/platforms/simlabs"], ["Products", "/products"], ["Industries", "/industries"]] },
  { title: "Company", links: [["About RUVEXON", "/about"], ["Engineering services", "/engineering-services"], ["Insights", "/insights"], ["Case studies", "/case-studies"]] },
  { title: "Solutions", links: [["Industry 4.0", "/solutions/industry-4-0"], ["Industrial IoT", "/solutions/industrial-iot"], ["AI & computer vision", "/solutions/ai-computer-vision"], ["Water management", "/solutions/water-management"]] },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand brand-footer" aria-label="RUVEXON home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span className="brand-word">RUVEXON<span className="brand-period">.</span><small>ENGINEERING INTELLIGENCE</small></span></Link>
          <p>Engineering intelligence for connected, autonomous and more responsive systems.</p>
        </div>
        {groups.map((group) => <div className="footer-column" key={group.title}><h3>{group.title}</h3>{group.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div>)}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} RUVEXON. All rights reserved.</span>
        <span className="footer-note">Illustrative concepts are identified throughout this website.</span>
        <Link href="#top">Back to top <ArrowUpRight size={14} /></Link>
      </div>
    </footer>
  );
}
