import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { SiloProducts } from "@/components/sections/SiloProducts";
import { Solutions } from "@/components/sections/Solutions";
import { TrustSection } from "@/components/sections/TrustSection";
import { WearParts } from "@/components/sections/WearParts";
import { CTA } from "@/components/sections/CTA";
import { PerformanceCurveSvg } from "@/components/charts/PerformanceCurveSvg";
import { pumpModels } from "@/data/pumps";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  const dict = getDictionary(locale);
  const featuredModel = pumpModels[0]; // 6/4E-SC Lithium Brine Ceramic-Lined Slurry Pump

  return (
    <>
      <Hero locale={locale} />
      <SiloProducts locale={locale} />
      <Solutions locale={locale} />

      {/* Featured Engineering Profile — Blue Ocean 6/4E-SC Ceramic Pump */}
      <section className="below-fold-section relative overflow-hidden py-20 border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-xs font-mono text-brand-blue uppercase tracking-[0.22em] mb-3">
                {dict.sections.pdpEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight mb-3">
                <span className="text-gradient-orange">{dict.sections.pdpTitleAccent}</span>{" "}
                {dict.sections.pdpTitleRest}
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                {dict.sections.pdpDesc}
              </p>

              <div className="bg-bg-card border border-border-subtle rounded-xl overflow-hidden mb-6">
                <div className="px-5 py-3 border-b border-border-subtle bg-bg-surface/60">
                  <h3 className="text-xs font-bold font-mono text-text-primary uppercase tracking-wider">
                    {dict.sections.pdpSpecTitle}
                  </h3>
                </div>
                <table className="w-full text-sm">
                  <tbody>
                    {[
                      [dict.labels.inlet + " / " + dict.labels.outlet, `${featuredModel.inletMM} mm / ${featuredModel.outletMM} mm`],
                      [dict.labels.flow, `${featuredModel.maxFlowM3H.toLocaleString()} m³/h`],
                      [dict.labels.head, `${featuredModel.maxHeadM} m`],
                      [dict.labels.speed, `${featuredModel.maxSpeedRPM} RPM`],
                      [dict.labels.phRange, featuredModel.phRange],
                      [dict.labels.maxTemp, `${featuredModel.maxTempC} °C`],
                      [dict.labels.materials, featuredModel.materials.join(", ")],
                    ].map(([label, value]) => (
                      <tr key={label} className="border-b border-border-subtle last:border-b-0">
                        <td className="px-5 py-3 text-xs font-mono text-text-muted w-[44%]">
                          {label}
                        </td>
                        <td className="px-5 py-3 text-xs text-text-primary font-medium">
                          {value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <Link
                href={localePath(locale, `/pumps/${featuredModel.slug}`)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-xs rounded-lg transition-colors"
              >
                {dict.sections.pdpInspectCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-6">
              <div className="bg-bg-card border border-border-subtle rounded-xl p-5">
                <h3 className="text-xs font-bold font-mono text-text-muted uppercase tracking-wider mb-3">
                  {dict.sections.pdpCurveTitle} — {featuredModel.modelCode}
                </h3>
                <PerformanceCurveSvg
                  modelCode={featuredModel.modelCode}
                  maxFlowM3H={featuredModel.maxFlowM3H}
                  maxHeadM={featuredModel.maxHeadM}
                  maxSpeedRPM={featuredModel.maxSpeedRPM}
                  flowLabel={dict.labels.flow}
                  headLabel={dict.labels.head}
                />
              </div>

              <div className="bg-bg-card border border-border-subtle rounded-xl overflow-hidden">
                <img
                  src={featuredModel.image}
                  alt={featuredModel.imageAlt[locale]}
                  width={800}
                  height={440}
                  loading="lazy"
                  className="w-full h-56 object-cover"
                />
                <div className="p-4 text-xs text-text-secondary leading-relaxed">
                  {featuredModel.selectionNotes[locale]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustSection locale={locale} />
      <WearParts locale={locale} />

      {/* Engineering Selection FAQ using native <details> with interpolate-size */}
      <section className="below-fold-section py-20 bg-bg-surface border-b border-border-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight">
              {dict.sections.faqTitle}
            </h2>
            <p className="mt-3 text-sm text-text-secondary max-w-2xl mx-auto">
              {dict.sections.faqSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            {dict.faqItems.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="mwg-details group bg-bg-card border border-border-subtle rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none text-sm font-bold text-text-primary hover:text-brand-orange transition-colors">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="w-4 h-4 text-text-muted shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-5 text-xs sm:text-sm text-text-secondary leading-relaxed border-t border-border-subtle/50 pt-3">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTA locale={locale} />
    </>
  );
}
