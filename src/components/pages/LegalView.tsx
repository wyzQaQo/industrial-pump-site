import Link from "next/link";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, getWhatsappUrl } from "@/lib/seo";

interface LegalViewProps {
  locale: Locale;
  kind: "privacy" | "terms";
}

export function LegalView({ locale, kind }: LegalViewProps) {
  const dict = getDictionary(locale);
  const title = kind === "privacy" ? dict.nav.privacy : dict.nav.terms;

  return (
    <div className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{title}</span>
        </nav>

        <h1 className="text-3xl font-black text-text-primary tracking-tight mb-3">{title}</h1>
        <p className="text-xs text-text-muted font-mono mb-8">{dict.legal.updated}</p>

        <div className="space-y-6 text-sm text-text-secondary leading-relaxed">
          {kind === "privacy" ? (
            <>
              <p>{dict.legal.privacyIntro}</p>
              <p>{dict.legal.privacyUse}</p>
              <p>{dict.legal.privacyContact}</p>
            </>
          ) : (
            <>
              <p>{dict.legal.termsIntro}</p>
              <p>{dict.legal.termsIp}</p>
              <p>{dict.legal.termsContact}</p>
            </>
          )}

          <div className="pt-6 border-t border-border-subtle flex flex-wrap gap-4 text-xs font-mono">
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-orange hover:underline">
              {CONTACT_EMAIL}
            </a>
            <a
              href={getWhatsappUrl(dict.brand.whatsappPrefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
