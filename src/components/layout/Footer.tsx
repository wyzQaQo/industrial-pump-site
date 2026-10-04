import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  products: [
    { label: "Slurry Pumps (AH)", href: "/pumps#ah-series" },
    { label: "High Head Pumps", href: "/pumps#hh-series" },
    { label: "Gravel Pumps (G/GH)", href: "/pumps#gh-series" },
    { label: "Vertical Sump (SP)", href: "/pumps#sp-series" },
    { label: "All Models →", href: "/pumps" },
  ],
  parts: [
    { label: "Impellers", href: "/parts#impellers" },
    { label: "Volute Liners", href: "/parts#volute-liners" },
    { label: "Throatbushes", href: "/parts#throatbushes" },
    { label: "Shafts & Seals", href: "/parts#shafts-seals" },
    { label: "All Parts Catalog →", href: "/parts" },
  ],
  solutions: [
    { label: "Mining Solutions", href: "/solutions/gold-mining" },
    { label: "Coal Preparation", href: "/solutions/coal-washing" },
    { label: "Dredging & Sand", href: "/solutions/dredging" },
    { label: "Power Plant Ash", href: "/solutions/power-plant" },
    { label: "All Solutions →", href: "/solutions" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Factory Tour", href: "/factory" },
    { label: "Quality Assurance", href: "/quality" },
    { label: "Certificates", href: "/quality#certificates" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-bg-deep border-t border-border-subtle">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-orange to-brand-orange-hover flex items-center justify-center font-bold text-white text-lg shadow-[0_0_16px_rgba(232,92,26,0.35)]">
                SW
              </div>
              <div>
                <div className="text-sm font-bold text-text-primary leading-tight">
                  Sino<span className="text-brand-orange">Wear</span>
                </div>
                <div className="text-[10px] text-text-muted font-mono uppercase tracking-widest">
                  Heavy-Duty Pumps
                </div>
              </div>
            </Link>
            <p className="text-xs text-text-muted leading-relaxed mt-4 max-w-[220px]">
              Direct manufacturer of heavy-duty slurry pumps and chrome iron wear parts.
              Warman-equivalent quality at factory prices.
            </p>
          </div>

          {/* Link columns */}
          <div>
            <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">
              Products
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-text-muted hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">
              Wear Parts
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.parts.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-text-muted hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.solutions.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-text-muted hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-orange mt-0.5 shrink-0" />
                <a
                  href="mailto:sales@sinowearpump.com"
                  className="text-xs text-text-muted hover:text-text-secondary transition-colors"
                >
                  sales@sinowearpump.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-orange mt-0.5 shrink-0" />
                <span className="text-xs text-text-muted">+86 138 0013 8000</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-orange mt-0.5 shrink-0" />
                <span className="text-xs text-text-muted leading-relaxed">
                  High-Tech Zone, Shijiazhuang,
                  <br />
                  Hebei Province, China
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-text-muted">
            © {new Date().getFullYear()} SinoWear Pump Co., Ltd. All rights reserved.
            ISO 9001:2015 Certified.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="text-[11px] text-text-muted hover:text-text-secondary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-[11px] text-text-muted hover:text-text-secondary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
