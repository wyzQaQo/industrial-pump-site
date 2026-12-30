import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { partsData } from "@/data/parts";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface WearPartsProps {
  locale: Locale;
}

export function WearParts({ locale }: WearPartsProps) {
  const dict = getDictionary(locale);
  const featuredParts = partsData.slice(0, 6);

  return (
    <section
      id="parts"
      className="below-fold-section relative overflow-hidden py-20 border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.22em] mb-3">
            {dict.sections.partsEyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
            {dict.sections.partsTitle}{" "}
            <span className="text-gradient-orange">{dict.sections.partsTitleAccent}</span>
          </h2>
          <p className="mt-4 text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            {dict.sections.partsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredParts.map((part) => (
            <div key={part.id} className="card-container">
              <Link
                href={localePath(locale, `/parts#${part.slug}`)}
                className="group flex flex-col h-full bg-bg-card border border-border-subtle rounded-xl overflow-hidden hover:border-brand-orange/45 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] bg-bg-deep border-b border-border-subtle overflow-hidden">
                  <img
                    src={part.image}
                    alt={part.imageAlt[locale]}
                    width={560}
                    height={360}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 text-xs font-bold font-mono bg-bg-deep/90 text-brand-orange border border-brand-orange/35 rounded-md">
                    {part.partCode}
                  </span>
                  <span className="absolute top-3 right-3 px-2 py-0.5 text-[10px] font-mono bg-bg-deep/85 text-text-secondary border border-border-default rounded">
                    {part.category[locale]}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-sm font-bold text-text-primary group-hover:text-brand-orange transition-colors mb-1">
                    {part.name[locale]}
                  </h3>
                  <p className="text-xs text-text-secondary mb-3">{part.material[locale]}</p>

                  <div className="mb-4">
                    <span className="text-[10px] text-text-muted block mb-1.5">
                      {dict.labels.fits}:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {part.compatibleModels.map((m) => (
                        <span
                          key={m}
                          className="text-[10px] font-mono px-2 py-0.5 bg-bg-deep/80 text-text-secondary border border-border-subtle/60 rounded"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-3 border-t border-border-subtle/60 space-y-1">
                    {Object.entries(part.specs)
                      .slice(0, 2)
                      .map(([key, val]) => (
                        <div key={key} className="flex justify-between text-[11px]">
                          <span className="text-text-muted">{key}</span>
                          <span className="font-mono text-text-primary tabular-nums">{val}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href={localePath(locale, "/parts")}
            className="inline-flex items-center gap-2 px-6 py-3 border border-border-default hover:border-brand-orange/45 text-sm font-semibold text-text-primary hover:text-brand-orange rounded-lg transition-all duration-200 hover:bg-bg-card"
          >
            {dict.sections.viewAllParts}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
