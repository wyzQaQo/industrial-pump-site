import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface ResourcesViewProps {
  locale: Locale;
}

export function ResourcesView({ locale }: ResourcesViewProps) {
  const dict = getDictionary(locale);

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{dict.nav.resources}</span>
        </nav>

        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.22em] mb-3">
            {dict.resources.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            {dict.resources.title}{" "}
            <span className="text-gradient-orange">{dict.resources.titleAccent}</span>
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {dict.resources.intro}
          </p>
        </div>

        <div className="space-y-10 mb-14">
          {dict.resources.groups.map((group) => (
            <section key={group.category}>
              <h2 className="text-sm font-bold font-mono text-brand-orange uppercase tracking-wider mb-5">
                {group.category}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {group.items.map((item) => (
                  <Link
                    key={item.name}
                    href={localePath(locale, "/contact")}
                    className="group bg-bg-card border border-border-subtle rounded-xl p-5 hover:border-brand-orange/45 transition-all flex flex-col"
                  >
                    <FileText className="w-5 h-5 text-brand-blue mb-3" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-text-primary group-hover:text-brand-orange transition-colors mb-2">
                      {item.name}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed mb-4">
                      {item.desc}
                    </p>
                    <div className="mt-auto pt-3 border-t border-border-subtle/60 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-text-muted">{item.meta}</span>
                      <span className="text-brand-orange">{dict.resources.requestPacket} →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Material Selection Matrix */}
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

        <div className="bg-gradient-to-r from-brand-orange/12 to-brand-blue/8 border border-brand-orange/25 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-text-primary mb-2">
            {dict.resources.ctaTitle}
          </h2>
          <p className="text-sm text-text-secondary mb-6 max-w-xl mx-auto">
            {dict.resources.ctaDesc}
          </p>
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-lg transition-colors"
          >
            {dict.resources.ctaBtn}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
