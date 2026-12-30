import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { partsData } from "@/data/parts";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";

interface PartsViewProps {
  locale: Locale;
}

export function PartsView({ locale }: PartsViewProps) {
  const dict = getDictionary(locale);

  const anchors = [
    { id: "ceramic", label: dict.nav.partsCeramic },
    { id: "impellers", label: dict.nav.partsImpellers },
    { id: "volute-liners", label: dict.nav.partsLiners },
    { id: "shafts-seals", label: dict.nav.partsSeals },
  ];

  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href={localePath(locale, "/")} className="hover:text-brand-orange transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <span className="text-text-secondary">{dict.nav.parts}</span>
        </nav>

        <div className="text-center mb-12">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.22em] mb-3">
            {dict.sections.partsEyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            {dict.sections.partsTitle}{" "}
            <span className="text-gradient-orange">{dict.sections.partsTitleAccent}</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed">
            {dict.sections.partsDesc}
          </p>

          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {anchors.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="px-3.5 py-1.5 text-xs font-mono bg-bg-card border border-border-subtle rounded-md hover:border-brand-orange/45 hover:text-brand-orange transition-colors"
              >
                {a.label}
              </a>
            ))}
          </div>
        </div>

        {/* Parts grid with anchor targets and clean non-nested links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {partsData.map((part) => (
            <article
              key={part.id}
              id={part.slug}
              className={`card-container flex flex-col bg-bg-card border rounded-xl overflow-hidden scroll-mt-24 ${
                part.isBlueOcean ? "border-brand-blue/35" : "border-border-subtle"
              }`}
            >
              {/* Anchor helper for category jumps */}
              <span id={part.anchorGroup} className="sr-only" />

              <div className="relative aspect-[4/3] bg-bg-deep border-b border-border-subtle overflow-hidden">
                <img
                  src={part.image}
                  alt={part.imageAlt[locale]}
                  width={600}
                  height={380}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 text-xs font-bold font-mono bg-bg-deep/90 text-brand-orange border border-brand-orange/35 rounded">
                  {part.partCode}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 text-[10px] font-mono bg-bg-deep/85 text-text-secondary border border-border-default rounded">
                  {part.category[locale]}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h2 className="text-base font-bold text-text-primary mb-1">{part.name[locale]}</h2>
                <p className="text-xs font-mono text-brand-blue mb-2">{part.material[locale]}</p>
                <p className="text-xs text-text-secondary leading-relaxed mb-4">
                  {part.description[locale]}
                </p>

                <div className="mb-4">
                  <span className="text-[10px] text-text-muted block mb-1.5">
                    {dict.labels.fits}:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {part.compatibleModels.map((m) => (
                      <Link
                        key={m}
                        href={localePath(locale, "/pumps")}
                        className="text-[10px] font-mono px-2 py-0.5 bg-bg-deep/80 text-text-secondary border border-border-subtle rounded hover:border-brand-orange/45 hover:text-brand-orange transition-colors"
                      >
                        {m}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-3 border-t border-border-subtle/60 space-y-1.5">
                  {Object.entries(part.specs).map(([key, val]) => (
                    <div key={key} className="flex justify-between text-[11px]">
                      <span className="text-text-muted">{key}</span>
                      <span className="font-mono text-text-primary">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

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
