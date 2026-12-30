import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutionsData } from "@/data/solutions";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface IndustriesViewProps {
  locale: Locale;
}

export function IndustriesView({ locale }: IndustriesViewProps) {
  const dict = getDictionary(locale);

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{dict.nav.industries}</span>
        </nav>

        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.22em] mb-3">
            {dict.industriesPage.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            {dict.industriesPage.title}{" "}
            <span className="text-gradient-orange">{dict.industriesPage.titleAccent}</span>
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {dict.industriesPage.intro}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutionsData.map((ind) => (
            <div
              key={ind.id}
              className={`bg-bg-card border rounded-xl overflow-hidden flex flex-col ${
                ind.isBlueOcean ? "border-brand-blue/40" : "border-border-subtle"
              }`}
            >
              <img
                src={ind.image}
                alt={ind.imageAlt[locale]}
                width={640}
                height={360}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover border-b border-border-subtle"
              />
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-base font-bold text-text-primary mb-2">{ind.title[locale]}</h2>
                <p className="text-xs text-text-secondary leading-relaxed mb-4">
                  {ind.description[locale]}
                </p>
                <div className="mt-auto pt-3 border-t border-border-subtle flex flex-wrap gap-1.5">
                  {ind.recommendedModels.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 text-[10px] font-mono bg-brand-orange/10 text-brand-orange rounded border border-brand-orange/20"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-gradient-to-r from-brand-orange/12 to-brand-blue/8 border border-brand-orange/25 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-text-primary mb-2">
            {dict.industriesPage.ctaTitle}
          </h2>
          <p className="text-sm text-text-secondary mb-6 max-w-xl mx-auto">
            {dict.industriesPage.ctaDesc}
          </p>
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-lg transition-colors"
          >
            {dict.industriesPage.ctaBtn}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
