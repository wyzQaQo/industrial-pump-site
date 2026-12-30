import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pumpModels, pumpSeriesOrder } from "@/data/pumps";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface PumpsViewProps {
  locale: Locale;
}

export function PumpsView({ locale }: PumpsViewProps) {
  const dict = getDictionary(locale);

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{dict.nav.pumps}</span>
        </nav>

        {/* Page header */}
        <div className="text-center mb-12">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.22em] mb-3">
            {dict.sections.productsEyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            {dict.sections.productsTitle}{" "}
            <span className="text-gradient-orange">{dict.sections.productsTitleAccent}</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            {dict.sections.productsDesc}
          </p>

          {/* Series quick-jump anchors */}
          <div className="flex flex-wrap justify-center gap-2 mt-7">
            {pumpSeriesOrder.map((series) => (
              <a
                key={series.code}
                href={`#${series.code.toLowerCase()}-series`}
                className={`px-3.5 py-1.5 text-xs font-mono rounded-md border transition-colors ${
                  series.isBlueOcean
                    ? "bg-brand-blue/15 text-brand-blue border-brand-blue/40 hover:bg-brand-blue hover:text-white"
                    : "bg-bg-card text-text-secondary border-border-subtle hover:border-brand-orange/45 hover:text-brand-orange"
                }`}
              >
                {series.code} Series
              </a>
            ))}
          </div>
        </div>

        {/* Series groups */}
        {pumpSeriesOrder.map((series) => {
          const models = pumpModels.filter((m) => m.series === series.code);
          return (
            <section
              key={series.code}
              id={`${series.code.toLowerCase()}-series`}
              className="mb-16 scroll-mt-24"
            >
              <div className="mb-6">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h2 className="text-xl sm:text-2xl font-black text-text-primary">
                    {series.label[locale]}
                  </h2>
                  <span
                    className={`px-2.5 py-0.5 text-xs font-mono rounded-md border ${
                      series.isBlueOcean
                        ? "bg-brand-blue/15 text-brand-blue border-brand-blue/35"
                        : "bg-brand-orange/10 text-brand-orange border-brand-orange/25"
                    }`}
                  >
                    {models.length} {dict.labels.modelsCount}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-text-secondary">{series.subtitle[locale]}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {models.map((model) => (
                  <div key={model.id} className="card-container">
                    <Link
                      href={localePath(locale, `/pumps/${model.slug}`)}
                      className={`group flex flex-col h-full bg-bg-card border rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                        model.isBlueOcean
                          ? "border-brand-blue/35 hover:border-brand-blue"
                          : "border-border-subtle hover:border-brand-orange/45"
                      }`}
                    >
                      <div className="relative aspect-[4/3] bg-bg-deep border-b border-border-subtle overflow-hidden">
                        <img
                          src={model.image}
                          alt={model.imageAlt[locale]}
                          width={640}
                          height={360}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 text-xs font-bold font-mono bg-bg-deep/90 text-brand-orange border border-brand-orange/35 rounded">
                          {model.modelCode}
                        </span>
                      </div>

                      <div className="p-5 flex-1 flex flex-col">
                        <h3 className="text-base font-bold text-text-primary group-hover:text-brand-orange transition-colors mb-2">
                          {model.displayName[locale]}
                        </h3>
                        <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-4">
                          {model.description[locale]}
                        </p>

                        <div className="card-spec-grid grid grid-cols-2 gap-2 mb-4">
                          <div className="bg-bg-deep/70 rounded px-2.5 py-1.5 text-center border border-border-subtle/50">
                            <div className="text-[9px] font-mono text-text-muted">{dict.labels.flow}</div>
                            <div className="text-xs font-bold text-text-primary tabular-nums font-mono">
                              {model.maxFlowM3H.toLocaleString()} m³/h
                            </div>
                          </div>
                          <div className="bg-bg-deep/70 rounded px-2.5 py-1.5 text-center border border-border-subtle/50">
                            <div className="text-[9px] font-mono text-text-muted">{dict.labels.head}</div>
                            <div className="text-xs font-bold text-text-primary tabular-nums font-mono">
                              {model.maxHeadM} m
                            </div>
                          </div>
                          <div className="bg-bg-deep/70 rounded px-2.5 py-1.5 text-center border border-border-subtle/50 col-span-2 sm:col-span-1">
                            <div className="text-[9px] font-mono text-text-muted">{dict.labels.speed}</div>
                            <div className="text-xs font-bold text-text-primary tabular-nums font-mono">
                              {model.maxSpeedRPM} RPM
                            </div>
                          </div>
                        </div>

                        <div className="mt-auto flex flex-wrap gap-1.5 pt-3 border-t border-border-subtle/50">
                          {model.materials.map((mat) => (
                            <span
                              key={mat}
                              className="text-[10px] px-2 py-0.5 bg-bg-elevated/60 text-text-secondary border border-border-subtle rounded"
                            >
                              {mat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {/* Wet-End Material Selection Matrix */}
        <section className="below-fold-section bg-bg-surface border border-border-subtle rounded-2xl p-6 sm:p-8 mb-14">
          <h2 className="text-xl font-black text-text-primary mb-2">
            {dict.materialMatrix.title}
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary mb-6">
            {dict.materialMatrix.subtitle}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-border-default text-text-muted font-mono uppercase">
                  {dict.materialMatrix.cols.map((col) => (
                    <th key={col} className="py-3 px-3 whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dict.materialMatrix.rows.map((row, idx) => (
                  <tr
                    key={row[0]}
                    className={`border-b border-border-subtle/60 last:border-b-0 ${
                      idx === 0 ? "bg-brand-blue/8" : ""
                    }`}
                  >
                    {row.map((cell, ci) => (
                      <td
                        key={cell}
                        className={`py-3 px-3 ${
                          ci === 0 ? "font-bold text-text-primary whitespace-nowrap" : "text-text-secondary"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="text-center pt-6 border-t border-border-subtle">
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-sm rounded-lg transition-all shadow-[0_0_16px_rgba(232,92,26,0.25)]"
          >
            {dict.hero.ctaPrimary}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
