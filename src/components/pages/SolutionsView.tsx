import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { solutionsData } from "@/data/solutions";
import { pumpModels } from "@/data/pumps";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface SolutionsViewProps {
  locale: Locale;
}

export function SolutionsView({ locale }: SolutionsViewProps) {
  const dict = getDictionary(locale);

  const resolvePumpHref = (modelCode: string): string => {
    const matched = pumpModels.find(
      (m) =>
        m.modelCode.toLowerCase().includes(modelCode.toLowerCase()) ||
        modelCode.toLowerCase().includes(m.modelCode.split(" ")[0].toLowerCase())
    );
    return matched ? localePath(locale, `/pumps/${matched.slug}`) : localePath(locale, "/pumps");
  };

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{dict.nav.solutions}</span>
        </nav>

        <div className="text-center mb-14">
          <p className="text-xs font-mono text-brand-blue uppercase tracking-[0.22em] mb-3">
            {dict.sections.solutionsEyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            {dict.sections.solutionsTitle}{" "}
            <span className="text-brand-blue">{dict.sections.solutionsTitleAccent}</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            {dict.sections.solutionsDesc}
          </p>
        </div>

        <div className="space-y-8">
          {solutionsData.map((sol) => (
            <article
              key={sol.id}
              id={sol.slug}
              className={`bg-bg-card border rounded-2xl overflow-hidden scroll-mt-24 ${
                sol.isBlueOcean ? "border-brand-blue/40" : "border-border-subtle"
              }`}
            >
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-4 relative bg-bg-deep border-b lg:border-b-0 lg:border-r border-border-subtle">
                  <img
                    src={sol.image}
                    alt={sol.imageAlt[locale]}
                    width={640}
                    height={460}
                    loading="lazy"
                    className="w-full h-56 lg:h-full object-cover"
                  />
                  {sol.isBlueOcean && (
                    <span className="absolute top-4 left-4 px-2.5 py-1 text-[10px] font-mono font-bold rounded bg-brand-blue text-white uppercase tracking-wider">
                      {dict.blueOceanBanner.badge}
                    </span>
                  )}
                </div>

                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-text-primary mb-3">
                      {sol.title[locale]}
                    </h2>
                    <p className="text-sm text-text-secondary leading-relaxed mb-6">
                      {sol.longDescription[locale]}
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-[11px] font-bold font-mono text-amber-400 uppercase tracking-wider mb-2.5">
                          {dict.labels.challenges}
                        </h3>
                        <ul className="space-y-2">
                          {sol.challenges[locale].map((ch) => (
                            <li key={ch} className="flex items-start gap-2 text-xs text-text-secondary">
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{ch}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-[11px] font-bold font-mono text-emerald-400 uppercase tracking-wider mb-2.5">
                          {dict.labels.benefits}
                        </h3>
                        <ul className="space-y-2">
                          {sol.benefits[locale].map((ben) => (
                            <li key={ben} className="flex items-start gap-2 text-xs text-text-secondary">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{ben}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-text-muted font-mono">{dict.labels.recommended}:</span>
                      {sol.recommendedModels.map((m) => (
                        <Link
                          key={m}
                          href={resolvePumpHref(m)}
                          className="px-3 py-1 bg-brand-orange/12 hover:bg-brand-orange text-brand-orange hover:text-white border border-brand-orange/30 rounded-md text-xs font-mono font-semibold transition-colors"
                        >
                          {m} →
                        </Link>
                      ))}
                    </div>

                    <Link
                      href={localePath(locale, "/contact")}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
                    >
                      {dict.nav.requestQuote}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
