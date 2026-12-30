import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutionsData } from "@/data/solutions";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface SolutionsProps {
  locale: Locale;
}

export function Solutions({ locale }: SolutionsProps) {
  const dict = getDictionary(locale);

  return (
    <section
      id="solutions"
      className="below-fold-section relative overflow-hidden py-20 bg-bg-surface border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-mono text-brand-blue uppercase tracking-[0.22em] mb-3">
            {dict.sections.solutionsEyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
            {dict.sections.solutionsTitle}{" "}
            <span className="text-brand-blue">{dict.sections.solutionsTitleAccent}</span>
          </h2>
          <p className="mt-4 text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            {dict.sections.solutionsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutionsData.map((sol) => (
            <div key={sol.id} className="card-container">
              <Link
                href={localePath(locale, `/solutions#${sol.slug}`)}
                className={`group flex flex-col h-full bg-bg-card border rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  sol.isBlueOcean
                    ? "border-brand-blue/40 hover:border-brand-blue"
                    : "border-border-subtle hover:border-brand-blue/40"
                }`}
              >
                <div className="relative aspect-[4/3] bg-bg-deep overflow-hidden border-b border-border-subtle">
                  <img
                    src={sol.image}
                    alt={sol.imageAlt[locale]}
                    width={640}
                    height={360}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {sol.isBlueOcean && (
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 text-[10px] font-mono font-bold rounded bg-brand-blue text-white uppercase tracking-wider">
                      {dict.blueOceanBanner.badge}
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-base font-bold text-text-primary group-hover:text-brand-blue transition-colors mb-2 leading-snug">
                    {sol.title[locale]}
                  </h3>

                  <p className="text-xs text-text-secondary leading-relaxed line-clamp-3 mb-4">
                    {sol.description[locale]}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-border-subtle/60">
                    <span className="text-[11px] text-text-muted">{dict.labels.recommended}:</span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-brand-orange font-semibold">
                      {sol.recommendedModels[0]}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
