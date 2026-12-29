import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface AboutViewProps {
  locale: Locale;
}

export function AboutView({ locale }: AboutViewProps) {
  const dict = getDictionary(locale);

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{dict.nav.about}</span>
        </nav>

        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.22em] mb-3">
            {dict.about.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            {dict.about.title}{" "}
            <span className="text-gradient-orange">{dict.about.titleAccent}</span>
          </h1>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            {dict.about.intro}
          </p>
        </div>

        {/* Real manufacturing facility photo */}
        <div className="mb-14 rounded-2xl overflow-hidden border border-border-subtle bg-bg-card">
          <img
            src="/images/factory-cnc-foundry.webp"
            alt={dict.factory.imageAlt}
            width={1280}
            height={720}
            className="w-full h-64 sm:h-96 object-cover"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl font-bold text-text-primary">{dict.about.storyTitle}</h2>
            <div className="space-y-4 text-sm text-text-secondary leading-relaxed">
              {dict.about.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="font-bold text-text-primary pt-1">{dict.about.storyPunch}</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-text-primary mb-5">{dict.about.qaTitle}</h2>
            <div className="space-y-3">
              {dict.about.qaItems.map((item) => (
                <div
                  key={item.title}
                  className="bg-bg-card border border-border-subtle rounded-xl p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-text-primary">{item.title}</div>
                    <div className="text-xs text-text-secondary mt-1 leading-relaxed">
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-brand-orange/12 to-brand-blue/8 border border-brand-orange/25 rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-text-primary mb-2">{dict.about.ctaTitle}</h2>
          <p className="text-sm text-text-secondary mb-6 max-w-xl mx-auto">{dict.about.ctaDesc}</p>
          <Link
            href={localePath(locale, "/factory")}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-lg transition-colors"
          >
            {dict.about.ctaBtn}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
