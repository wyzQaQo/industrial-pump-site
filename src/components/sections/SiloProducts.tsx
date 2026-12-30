import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pumpModels } from "@/data/pumps";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface SiloProductsProps {
  locale: Locale;
}

export function SiloProducts({ locale }: SiloProductsProps) {
  const dict = getDictionary(locale);

  // Feature all 3 new Blue Ocean SC ceramic pumps + 3 flagship AH/HH/GH models
  const featuredIds = [
    "sc-6-4-lithium",
    "sc-8-6-hydromet",
    "sc-4-3-dle-process",
    "ah-6-4d-e",
    "hh-6-4",
    "gh-8-6",
  ];
  const featured = featuredIds
    .map((id) => pumpModels.find((m) => m.id === id))
    .filter((m): m is (typeof pumpModels)[number] => Boolean(m));

  return (
    <section
      id="products"
      className="below-fold-section relative overflow-hidden py-20 border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.22em] mb-3">
            {dict.sections.productsEyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">
            {dict.sections.productsTitle}{" "}
            <span className="text-gradient-orange">{dict.sections.productsTitleAccent}</span>
          </h2>
          <p className="mt-4 text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            {dict.sections.productsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((model) => (
            <div key={model.id} className="card-container">
              <Link
                href={localePath(locale, `/pumps/${model.slug}`)}
                className={`group flex flex-col h-full bg-bg-card border rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  model.isBlueOcean
                    ? "border-brand-blue/35 hover:border-brand-blue/70 hover:shadow-[0_10px_32px_rgba(26,143,232,0.12)]"
                    : "border-border-subtle hover:border-brand-orange/45 hover:shadow-[0_10px_32px_rgba(232,92,26,0.10)]"
                }`}
              >
                {/* Real industrial pump photograph */}
                <div className="relative aspect-[4/3] bg-bg-deep overflow-hidden border-b border-border-subtle">
                  <img
                    src={model.image}
                    alt={model.imageAlt[locale]}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 text-[10px] font-bold font-mono rounded-md uppercase tracking-wider backdrop-blur-md ${
                        model.isBlueOcean
                          ? "bg-brand-blue/85 text-white"
                          : "bg-brand-orange/85 text-white"
                      }`}
                    >
                      {model.series} Series
                    </span>
                    {model.isBlueOcean && (
                      <span className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-bg-deep/85 text-brand-blue border border-brand-blue/40">
                        SiC Ceramic
                      </span>
                    )}
                  </div>
                  <span className="absolute top-3 right-3 px-2 py-0.5 text-[10px] font-mono rounded bg-bg-deep/85 text-text-primary border border-border-default">
                    {model.modelCode}
                  </span>
                </div>

                {/* Card content */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-base font-bold text-text-primary group-hover:text-brand-orange transition-colors mb-2">
                    {model.displayName[locale]}
                  </h3>

                  <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-4">
                    {model.description[locale]}
                  </p>

                  {/* Responsive container-queried spec grid */}
                  <div className="card-spec-grid grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-bg-deep/70 rounded-md p-2 border border-border-subtle/60">
                      <div className="text-[9px] font-mono text-text-muted uppercase">
                        {dict.labels.flow}
                      </div>
                      <div className="text-xs font-bold text-text-primary tabular-nums font-mono">
                        {model.maxFlowM3H.toLocaleString()} m³/h
                      </div>
                    </div>
                    <div className="bg-bg-deep/70 rounded-md p-2 border border-border-subtle/60">
                      <div className="text-[9px] font-mono text-text-muted uppercase">
                        {dict.labels.head}
                      </div>
                      <div className="text-xs font-bold text-text-primary tabular-nums font-mono">
                        {model.maxHeadM} m
                      </div>
                    </div>
                    <div className="bg-bg-deep/70 rounded-md p-2 border border-border-subtle/60 col-span-2 sm:col-span-1">
                      <div className="text-[9px] font-mono text-text-muted uppercase">
                        {dict.labels.phRange}
                      </div>
                      <div className="text-[11px] font-semibold text-brand-blue truncate font-mono">
                        {model.phRange.split("(")[0].trim()}
                      </div>
                    </div>
                  </div>

                  {/* Materials chips */}
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-3 border-t border-border-subtle/60">
                    {model.materials.slice(0, 3).map((mat) => (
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

        <div className="text-center mt-12">
          <Link
            href={localePath(locale, "/pumps")}
            className="inline-flex items-center gap-2 px-6 py-3 border border-border-default hover:border-brand-orange/50 text-sm font-semibold text-text-primary hover:text-brand-orange rounded-lg transition-all duration-200 hover:bg-bg-card"
          >
            {dict.sections.viewAllModels}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
