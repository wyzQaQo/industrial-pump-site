import Link from "next/link";
import { FileText, Mail, MessageCircle } from "lucide-react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, getWhatsappUrl } from "@/lib/seo";

interface CTAProps {
  locale: Locale;
}

export function CTA({ locale }: CTAProps) {
  const dict = getDictionary(locale);
  const waUrl = getWhatsappUrl(dict.brand.whatsappPrefill);

  return (
    <section
      id="contact"
      className="below-fold-section relative py-20 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #e85c1a 0%, #c44a10 52%, #9a370a 100%)",
      }}
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight mb-3">
          {dict.cta.headline}
        </h2>
        <p className="text-xl sm:text-2xl font-bold text-white/95 mb-4">
          {dict.cta.subheadline}
        </p>

        <p className="text-sm sm:text-base text-white/85 max-w-xl mx-auto leading-relaxed mb-9">
          {dict.cta.desc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-brand-orange hover:bg-gray-100 font-black text-sm rounded-lg transition-all duration-200 shadow-lg hover:-translate-y-0.5"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            {dict.cta.btnRfq}
          </Link>

          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("100Pumps Engineering Inquiry")}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 border-2 border-white/40 text-white hover:bg-white/15 font-semibold text-sm rounded-lg transition-all duration-200"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            {dict.cta.btnEmail}
          </a>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-bg-deep/35 hover:bg-bg-deep/55 border border-white/30 text-white font-semibold text-sm rounded-lg transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            {dict.cta.btnWhatsapp}
          </a>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] text-white/80 font-mono">
          {dict.cta.badges.map((badge) => (
            <span key={badge}>✓ {badge}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
