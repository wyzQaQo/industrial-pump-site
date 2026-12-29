import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface FactoryViewProps {
  locale: Locale;
}

export function FactoryView({ locale }: FactoryViewProps) {
  const dict = getDictionary(locale);

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <Link href={localePath(locale, "/about")} className="hover:text-brand-orange transition-colors">
            {dict.nav.about}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{dict.nav.factory}</span>
        </nav>

        <div className="mb-10 max-w-3xl">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.22em] mb-3">
            {dict.factory.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            {dict.factory.title}{" "}
            <span className="text-gradient-orange">{dict.factory.titleAccent}</span>
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {dict.factory.intro}
          </p>
        </div>

        <div className="mb-12 rounded-2xl overflow-hidden border border-border-subtle bg-bg-card">
          <img
            src="/images/factory-cnc-foundry.webp"
            alt={dict.factory.imageAlt}
            width={1280}
            height={720}
            className="w-full h-64 sm:h-96 object-cover"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {dict.factory.stages.map((stage, idx) => (
            <div
              key={stage.title}
              className="bg-bg-card border border-border-subtle rounded-xl p-6 flex flex-col"
            >
              <span className="text-xs font-mono text-brand-orange font-bold mb-2">
                0{idx + 1}
              </span>
              <h2 className="text-base font-bold text-text-primary mb-2.5">{stage.title}</h2>
              <p className="text-xs text-text-secondary leading-relaxed mb-4">{stage.desc}</p>
              <ul className="mt-auto space-y-1.5 pt-4 border-t border-border-subtle">
                {stage.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2 text-[11px] font-mono text-text-secondary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-bg-card border border-border-subtle rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-lg font-bold text-text-primary mb-2">{dict.factory.auditTitle}</h2>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              {dict.factory.auditDesc}
            </p>
          </div>
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-lg transition-colors shrink-0"
          >
            {dict.factory.auditBtn}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
