import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, getWhatsappUrl } from "@/lib/seo";

interface ContactViewProps {
  locale: Locale;
}

export function ContactView({ locale }: ContactViewProps) {
  const dict = getDictionary(locale);
  const waUrl = getWhatsappUrl(dict.brand.whatsappPrefill);

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{dict.nav.contact}</span>
        </nav>

        <div className="text-center mb-12">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.22em] mb-3">
            {dict.contact.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            {dict.contact.title}{" "}
            <span className="text-gradient-orange">{dict.contact.titleAccent}</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            {dict.contact.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <ContactForm locale={locale} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-bg-card border border-border-subtle rounded-xl p-6 space-y-4">
              <h2 className="text-xs font-bold font-mono text-text-primary uppercase tracking-wider">
                {dict.contact.directTitle}
              </h2>

              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/15 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-brand-orange" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-text-primary group-hover:text-brand-orange transition-colors">
                    {dict.contact.emailLabel}
                  </div>
                  <div className="text-xs text-text-secondary font-mono mt-0.5">
                    {CONTACT_EMAIL}
                  </div>
                </div>
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-text-primary group-hover:text-emerald-400 transition-colors">
                    {dict.contact.whatsappLabel}
                  </div>
                  <div className="text-xs text-text-secondary font-mono mt-0.5">
                    {WHATSAPP_DISPLAY}
                  </div>
                  <div className="text-[11px] text-emerald-400/80 mt-0.5">
                    {dict.contact.whatsappStatus}
                  </div>
                </div>
              </a>
            </div>

            <div className="bg-gradient-to-br from-brand-orange/10 to-transparent border border-brand-orange/20 rounded-xl p-6">
              <h2 className="text-xs font-bold font-mono text-text-primary uppercase tracking-wider mb-4">
                {dict.contact.workflowTitle}
              </h2>
              <ol className="space-y-3 text-xs text-text-secondary">
                {dict.contact.workflowSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-brand-orange/20 text-brand-orange text-[10px] font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
