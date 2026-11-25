"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowDown, ArrowRight, Menu, X } from "lucide-react";
import { solutions, platforms } from "@/data/catalog";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions", menu: "solutions" },
  { label: "Platforms", href: "/platforms/simlabs", menu: "platforms" },
  { label: "Engineering services", href: "/engineering-services" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const closeMenus = () => {
    setOpen(false);
    setDropdown(null);
  };

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="RUVEXON home" onClick={closeMenus}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span className="brand-word">RUVEXON<span className="brand-period">.</span><small>ENGINEERING INTELLIGENCE</small></span>
        </Link>
        <button className="mobile-menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => {
            const items = link.menu === "solutions" ? solutions.map((item) => ({ label: item.name, href: `/solutions/${item.slug}` })) :
              link.menu === "platforms" ? platforms.map((item) => ({ label: `${item.name} — ${item.verb}`, href: `/platforms/${item.slug}` })) : [];
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <div className={`nav-item ${link.menu ? "has-dropdown" : ""}`} key={link.label}>
                <Link href={link.href} className={`nav-link ${active ? "active" : ""}`} onClick={closeMenus}>{link.label}</Link>
                {link.menu && <button className="nav-dropdown-toggle" aria-label={`Show ${link.label} menu`} aria-expanded={dropdown === link.menu} onClick={() => setDropdown(dropdown === link.menu ? null : link.menu!)}><ArrowDown size={13} /></button>}
                {link.menu && <div className={`nav-dropdown ${dropdown === link.menu ? "dropdown-open" : ""}`}>
                  <span className="dropdown-kicker">{link.menu === "solutions" ? "EXPLORE SOLUTIONS" : "ROBOTICS PLATFORMS"}</span>
                  {items.map((item) => <Link key={item.href} href={item.href} onClick={closeMenus}>{item.label}<ArrowRight size={14} /></Link>)}
                  {link.menu === "solutions" && <Link className="dropdown-all" href="/solutions" onClick={closeMenus}>All solutions<ArrowRight size={14} /></Link>}
                </div>}
              </div>
            );
          })}
          <Link className="nav-contact" href="/contact#enquiry-form" onClick={closeMenus}>Let&apos;s talk <ArrowRight size={15} /></Link>
        </nav>
      </div>
    </header>
  );
}
