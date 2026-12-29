import Link from "next/link";
import { Mail, MessageCircle, Globe2 } from "lucide-react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, getWhatsappUrl } from "@/lib/seo";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const dict = getDictionary(locale);
  const waUrl = getWhatsappUrl(dict.brand.whatsappPrefill);

  const footerLinks = {
    products: [
      { label: dict.nav.pumpsCeramic, href: localePath(locale, "/pumps#sc-series") },
      { label: dict.nav.pumpsAH, href: localePath(locale, "/pumps#ah-series") },
      { label: dict.nav.pumpsHH, href: localePath(locale, "/pumps#hh-series") },
      { label: dict.nav.pumpsGH, href: localePath(locale, "/pumps#gh-series") },
      { label: dict.nav.pumpsSP, href: localePath(locale, "/pumps#sp-series") },
      { label: dict.footer.allModels, href: localePath(locale, "/pumps") },
    ],
    parts: [
      { label: dict.nav.partsCeramic, href: localePath(locale, "/parts#ceramic") },
      { label: dict.nav.partsImpellers, href: localePath(locale, "/parts#impellers") },
      { label: dict.nav.partsLiners, href: localePath(locale, "/parts#volute-liners") },
      { label: dict.nav.partsSeals, href: localePath(locale, "/parts#shafts-seals") },
      { label: dict.footer.allParts, href: localePath(locale, "/parts") },
    ],
    solutions: [
      { label: dict.nav.solutions, href: localePath(locale, "/solutions") },
      { label: dict.nav.industries, href: localePath(locale, "/industries") },
      { label: dict.nav.factory, href: localePath(locale, "/factory") },
      { label: dict.nav.resources, href: localePath(locale, "/resources") },
      { label: dict.nav.about, href: localePath(locale, "/about") },
    ],
  };

  return (
    <footer className="bg-bg-deep border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href={localePath(locale, "/")} className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-orange to-brand-orange-hover flex items-center justify-center font-black text-white text-sm shadow-[0_0_16px_rgba(232,92,26,0.35)]">
                100P
              </div>
              <div>
                <div className="text-sm font-bold text-text-primary leading-tight">
                  100<span className="text-brand-orange">Pumps</span>
                </div>
                <div className="text-[10px] text-text-muted font-mono uppercase tracking-widest">
                  {dict.brand.tagline}
                </div>
              </div>
            </Link>
            <p className="text-xs text-text-muted leading-relaxed mt-4 max-w-[240px]">
              {dict.footer.desc}
            </p>
          </div>

          {/* Pump Series */}
          <div>
            <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">
              {dict.footer.colProducts}
            </h3>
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

          {/* Wear Parts */}
          <div>
            <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">
              {dict.footer.colParts}
            </h3>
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

          {/* Solutions & Company */}
          <div>
            <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">
              {dict.footer.colSolutions}
            </h3>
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

          {/* Direct Contact */}
          <div>
            <h3 className="text-xs font-semibold text-text-primary uppercase tracking-wider mb-4">
              {dict.footer.colContact}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-orange mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-xs text-text-secondary hover:text-brand-orange transition-colors font-mono"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-text-secondary hover:text-emerald-400 transition-colors font-mono"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Globe2 className="w-3.5 h-3.5 text-brand-blue mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-xs text-text-muted leading-relaxed">
                  {dict.footer.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 pt-6 border-t border-border-subtle/60 text-[11px] text-text-muted leading-relaxed">
          {dict.brand.trademarkDisclaimer}
        </p>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-text-muted">
            © {new Date().getFullYear()} {dict.footer.copyright}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href={localePath(locale, "/privacy-policy")}
              className="text-[11px] text-text-muted hover:text-text-secondary transition-colors"
            >
              {dict.nav.privacy}
            </Link>
            <Link
              href={localePath(locale, "/terms-of-service")}
              className="text-[11px] text-text-muted hover:text-text-secondary transition-colors"
            >
              {dict.nav.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
