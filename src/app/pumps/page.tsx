import { Metadata } from "next";
import Link from "next/link";
import { pumpModels } from "@/data/pumps";

export const metadata: Metadata = {
  title: "Slurry Pumps — Warman AH/HH/G Series Equivalents",
  description:
    "Browse our complete range of heavy-duty centrifugal slurry pumps. Warman AH, HH, G/GH, SP series equivalents with 100% interchangeability. A05 High Chrome, Rubber R55.",
  openGraph: {
    title: "Slurry Pumps — Warman Equivalents | SinoWear Pump",
    description: "280+ models of centrifugal slurry pumps with OEM interchangeability.",
  },
};

export default function PumpsPage() {
  const seriesGroups = [
    { name: "AH Series", code: "AH", models: pumpModels.filter((m) => m.series === "AH") },
    { name: "High Head HH", code: "HH", models: pumpModels.filter((m) => m.series === "HH") },
    { name: "Gravel G/GH", code: "GH", models: pumpModels.filter((m) => m.series === "GH") },
    { name: "Vertical SP", code: "SP", models: pumpModels.filter((m) => m.series === "SP") },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.25em] mb-3">
            Silo B — Complete Product Catalog
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            Heavy-Duty{" "}
            <span className="text-gradient-orange">Slurry Pumps</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed mt-4">
            Full range of centrifugal slurry pumps with <strong>100% interchangeability</strong> to Warman
            and major OEM brands. Direct factory pricing with ISO 9001 certification.
          </p>
        </div>

        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-xs text-text-muted font-mono">
          <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
          <span>/</span>
          <span className="text-text-secondary">Products</span>
        </nav>

        {/* Series sections */}
        {seriesGroups.map((group) => (
          <section key={group.code} id={`${group.code.toLowerCase()}-series`} className="mb-16 scroll-mt-24">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-xl font-black text-text-primary">{group.name}</h2>
              <span className="px-2 py-0.5 bg-brand-orange/10 text-brand-orange text-xs font-mono rounded-md border border-brand-orange/20">
                {group.models.length} models
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {group.models.map((model) => (
                <Link
                  key={model.id}
                  href={`/pumps/${model.slug}`}
                  className="group relative bg-bg-card border border-border-subtle rounded-xl p-6 hover:border-brand-orange/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(232,92,26,0.08)]"
                >
                  {/* Model code */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold font-mono text-brand-orange">{model.modelCode}</span>
                    <span className="text-[10px] text-text-muted">→ {model.warmanEquivalent.split(" ").slice(1).join(" ")}</span>
                  </div>

                  <h3 className="text-base font-bold text-text-primary group-hover:text-brand-orange transition-colors mb-2">
                    {model.displayName}
                  </h3>

                  <p className="text-xs text-text-muted leading-relaxed line-clamp-2 mb-4">{model.description}</p>

                  {/* Spec highlights */}
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="bg-bg-deep/60 rounded px-2 py-1.5 text-center">
                      <div className="text-[9px] text-text-muted">Flow</div>
                      <div className="text-sm font-bold text-text-primary tabular-nums">{(model.maxFlowM3H / 1000).toFixed(1)}k</div>
                    </div>
                    <div className="bg-bg-deep/60 rounded px-2 py-1.5 text-center">
                      <div className="text-[9px] text-text-muted">Head</div>
                      <div className="text-sm font-bold text-text-primary tabular-nums">{model.maxHeadM}m</div>
                    </div>
                    <div className="bg-bg-deep/60 rounded px-2 py-1.5 text-center">
                      <div className="text-[9px] text-text-muted">Speed</div>
                      <div className="text-sm font-bold text-text-primary tabular-nums">{model.maxSpeedRPM}</div>
                    </div>
                  </div>

                  {/* Materials */}
                  <div className="flex flex-wrap gap-1.5">
                    {model.materials.map((mat) => (
                      <span key={mat} className="text-[10px] px-2 py-0.5 bg-bg-elevated/50 text-text-secondary border border-border-subtle rounded-md">
                        {mat}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        {/* Bottom CTA */}
        <div className="text-center pt-8 border-t border-border-subtle">
          <p className="text-sm text-text-muted mb-4">Can&apos;t find your model? We make custom sizes too.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-sm rounded-lg transition-all shadow-[0_0_16px_rgba(232,92,26,0.25)]"
          >
            Request Custom Quote
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
