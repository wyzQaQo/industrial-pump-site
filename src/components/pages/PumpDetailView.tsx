import Link from "next/link";
import { ArrowLeft, CheckCircle2, FileText, MessageCircle } from "lucide-react";
import { PerformanceCurveSvg } from "@/components/charts/PerformanceCurveSvg";
import type { PumpModel } from "@/data/pumps";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { BRAND_NAME, SITE_URL, getWhatsappUrl } from "@/lib/seo";

interface PumpDetailViewProps {
  locale: Locale;
  model: PumpModel;
}

export function PumpDetailView({ locale, model }: PumpDetailViewProps) {
  const dict = getDictionary(locale);
  const waUrl = getWhatsappUrl(
    `${dict.brand.whatsappPrefill} Model: ${model.modelCode} (${model.displayName[locale]})`
  );

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: model.displayName[locale],
    sku: model.modelCode,
    description: model.description[locale],
    image: `${SITE_URL}${model.image}`,
    brand: {
      "@type": "Brand",
      name: BRAND_NAME,
    },
    category: model.isBlueOcean
      ? "Silicon Carbide Ceramic-Lined Slurry Pumps"
      : "Heavy-Duty Centrifugal Slurry Pumps",
  };

  return (
    <div className="py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <Link href={localePath(locale, "/pumps")} className="hover:text-brand-orange transition-colors">
            {dict.nav.pumps}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{model.modelCode}</span>
        </nav>

        {/* Model Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span
              className={`px-3 py-1 text-xs font-bold font-mono rounded-md border uppercase tracking-wider ${
                model.isBlueOcean
                  ? "bg-brand-blue/15 text-brand-blue border-brand-blue/35"
                  : "bg-brand-orange/15 text-brand-orange border-brand-orange/35"
              }`}
            >
              {model.series} Series
            </span>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-semibold rounded-md border border-emerald-500/25">
              ✓ {dict.labels.inStock}
            </span>
            {model.isBlueOcean && (
              <span className="px-3 py-1 bg-brand-blue/10 text-brand-blue text-xs font-mono rounded-md border border-brand-blue/25">
                {dict.labels.blueOceanTag}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight mb-3">
            {model.displayName[locale]}
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-3xl">
            {model.description[locale]}
          </p>
          <p className="text-xs font-mono text-brand-blue mt-2">{model.warmanEquivalent}</p>
        </div>

        {/* Two-column engineering layout */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Specifications & Applications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-bg-card border border-border-subtle rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-border-subtle bg-bg-surface/60">
                <h2 className="text-xs font-bold font-mono text-text-primary uppercase tracking-wider">
                  {dict.labels.specsTitle}
                </h2>
              </div>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    [dict.labels.inlet, `${model.inletMM} mm`],
                    [dict.labels.outlet, `${model.outletMM} mm`],
                    [dict.labels.flow, `${model.maxFlowM3H.toLocaleString()} m³/h`],
                    [dict.labels.head, `${model.maxHeadM} m`],
                    [dict.labels.speed, `${model.maxSpeedRPM} RPM`],
                    [dict.labels.phRange, model.phRange],
                    [dict.labels.maxTemp, `${model.maxTempC} °C`],
                    [dict.labels.materials, model.materials.join(", ")],
                  ].map(([label, value]) => (
                    <tr key={label} className="border-b border-border-subtle last:border-b-0">
                      <td className="px-5 py-3 text-xs font-mono text-text-muted w-[44%]">
                        {label}
                      </td>
                      <td className="px-5 py-3 text-xs text-text-primary font-medium">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-bg-card border border-border-subtle rounded-xl p-5">
              <h2 className="text-xs font-bold font-mono text-text-primary uppercase tracking-wider mb-3">
                {dict.labels.applicationsTitle}
              </h2>
              <ul className="space-y-2">
                {model.applications[locale].map((app) => (
                  <li key={app} className="flex items-start gap-2 text-xs text-text-secondary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-bg-card border border-border-subtle rounded-xl p-5">
              <h2 className="text-xs font-bold font-mono text-text-primary uppercase tracking-wider mb-2.5">
                {dict.labels.selectionGuide}
              </h2>
              <p className="text-xs text-text-secondary leading-relaxed">
                {model.selectionNotes[locale]}
              </p>
            </div>
          </div>

          {/* Right: Real Product Photo + Hydraulic Curve + Direct RFQ */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-bg-card border border-border-subtle rounded-xl overflow-hidden">
              <img
                src={model.image}
                alt={model.imageAlt[locale]}
                width={960}
                height={540}
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>

            <div className="bg-bg-card border border-border-subtle rounded-xl p-6">
              <h2 className="text-xs font-bold font-mono text-text-muted uppercase tracking-wider mb-4">
                {dict.sections.pdpCurveTitle} — {model.modelCode}
              </h2>
              <PerformanceCurveSvg
                modelCode={model.modelCode}
                maxFlowM3H={model.maxFlowM3H}
                maxHeadM={model.maxHeadM}
                maxSpeedRPM={model.maxSpeedRPM}
                flowLabel={dict.labels.flow}
                headLabel={dict.labels.head}
              />
            </div>

            <div className="bg-gradient-to-br from-brand-orange/12 to-brand-blue/8 border border-brand-orange/30 rounded-xl p-6">
              <h2 className="text-base font-bold text-text-primary mb-2">
                {dict.labels.requestModelQuote} {model.modelCode}
              </h2>
              <p className="text-xs text-text-secondary mb-5 leading-relaxed">
                {dict.cta.desc}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={localePath(locale, "/contact")}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-xs rounded-lg transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  {dict.labels.getPriceLeadTime}
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {dict.cta.btnWhatsapp}
                </a>
              </div>
            </div>

            <Link
              href={localePath(locale, "/pumps")}
              className="inline-flex items-center gap-2 text-xs font-mono text-text-muted hover:text-brand-orange transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {dict.labels.backToCatalog}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
