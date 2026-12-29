import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const dict = getDictionary(locale);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-industrial border-b border-border-subtle"
    >
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,92,26,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(232,92,26,0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-orange/30 bg-brand-orange/10">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
              <span className="text-xs font-mono text-brand-orange tracking-wider uppercase">
                {dict.hero.eyebrow}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black leading-[1.08] tracking-tight text-text-primary">
              {dict.hero.titleLead}{" "}
              <span className="text-gradient-orange">{dict.hero.titleAccent}</span>{" "}
              {dict.hero.titleEnd}
            </h1>

            <p className="text-base text-text-secondary max-w-xl leading-relaxed">
              {dict.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <Link
                href={localePath(locale, "/contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-lg transition-all duration-200 shadow-[0_0_20px_rgba(232,92,26,0.3)] hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                {dict.hero.ctaPrimary}
              </Link>

              <Link
                href={localePath(locale, "/pumps#sc-series")}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-border-default hover:border-brand-blue/60 text-text-primary font-semibold text-sm rounded-lg transition-all duration-200 hover:bg-bg-elevated/60"
              >
                {dict.hero.ctaSecondary}
                <ArrowRight className="w-4 h-4 text-brand-blue" aria-hidden="true" />
              </Link>
            </div>

            {/* Key verified performance metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-border-subtle/70">
              {dict.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-base sm:text-lg font-black text-text-primary tabular-nums font-mono">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-text-muted font-mono uppercase tracking-wider mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Real industrial pump assembly photograph */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-border-default bg-bg-card shadow-2xl shadow-black/50">
              <img
                src="/images/hero-slurry-pump.webp"
                alt={dict.hero.heroImageAlt}
                width={1060}
                height={700}
                fetchPriority="high"
                className="w-full h-[300px] sm:h-[380px] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg-deep/95 via-bg-deep/65 to-transparent p-5">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-brand-blue/20 border border-brand-blue/40 text-[10px] font-mono text-brand-blue uppercase tracking-wider mb-1.5">
                  {dict.blueOceanBanner.badge}
                </div>
                <p className="text-sm font-bold text-text-primary">
                  {dict.blueOceanBanner.title}
                </p>
              </div>
            </div>

            {/* Blue ocean technical highlights card */}
            <div className="bg-bg-card/90 border border-brand-blue/25 rounded-xl p-5">
              <p className="text-xs text-text-secondary leading-relaxed mb-3">
                {dict.blueOceanBanner.subtitle}
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {dict.blueOceanBanner.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs text-text-primary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
