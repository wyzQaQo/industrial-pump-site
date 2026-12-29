import { getDictionary, type Locale } from "@/lib/i18n";

interface TrustSectionProps {
  locale: Locale;
}

export function TrustSection({ locale }: TrustSectionProps) {
  const dict = getDictionary(locale);

  return (
    <section
      id="quality"
      className="below-fold-section relative overflow-hidden py-20 bg-bg-surface border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-mono text-text-muted uppercase tracking-[0.22em] mb-3">
            {dict.sections.trustEyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
            {dict.sections.trustTitle}{" "}
            <span className="text-gradient-orange">{dict.sections.trustTitleAccent}</span>
          </h2>
          <p className="mt-4 text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            {dict.sections.trustDesc}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {dict.trustMetrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-bg-card border border-border-subtle rounded-xl p-6 text-center hover:border-brand-orange/35 transition-colors"
            >
              <div className="text-xl sm:text-2xl font-black text-brand-orange tabular-nums font-mono tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs text-text-secondary mt-2 leading-relaxed">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {["ISO 9001 QMS", "ISO 9906 Hydraulic Test", "EN 10204 3.1 MTC", "Mohs 9.2 SiC QC"].map(
            (badge) => (
              <span
                key={badge}
                className="px-4 py-2 border border-border-subtle bg-bg-card/60 rounded-lg text-[11px] font-mono text-text-secondary tracking-wider"
              >
                {badge}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
