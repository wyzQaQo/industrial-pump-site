import { Metadata } from "next";
import Link from "next/link";
import { partsData, partCategories } from "@/data/parts";

export const metadata: Metadata = {
  title: "Slurry Pump Wear Parts — OEM Part Code Replacement | Impellers, Volute Liners, Shafts",
  description:
    "Exact-fit replacement wear parts with OEM part codes. F6147A05 impeller, E4145 volute liner, throatbushes, shafts, mechanical seals. High Chrome A05, Rubber R55. Direct manufacturer.",
  keywords: [
    "slurry pump parts",
    "Warman pump replacement parts",
    "F6147A05 impeller",
    "volute liner replacement",
    "high chrome impeller",
    "slurry pump spare parts",
  ],
};

export default function PartsPage() {
  // Group by category
  const byCategory = new Map<string, typeof partsData>();
  for (const cat of partCategories) {
    byCategory.set(cat, []);
  }
  partsData.forEach((part) => {
    const existing = byCategory.get(part.category) || [];
    existing.push(part);
    byCategory.set(part.category, existing);
  });

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono text-brand-orange uppercase tracking-[0.25em] mb-3">
            Silo C — Wear Parts &amp; Spares
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-text-primary tracking-tight mb-4">
            OEM Part Code{" "}
            <span className="text-gradient-orange">Replacement Parts</span>
          </h1>
          <p className="text-sm text-text-secondary max-w-2xl mx-auto leading-relaxed mt-4">
            Exact-fit replacement parts with official OEM part codes. Engineers with parts manuals find exactly what they need — fast.
            All parts are <strong>100% interchangeable</strong> with original equipment.
          </p>

          {/* Category pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {partCategories.map((cat) => (
              <a
                key={cat}
                href={`#${cat.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className="px-3 py-1.5 text-xs font-mono bg-bg-card border border-border-subtle rounded-md hover:border-brand-orange/30 hover:text-brand-orange transition-all cursor-pointer"
              >
                {cat}
              </a>
            ))}
          </div>
        </div>

        {/* Featured parts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {partsData.map((part) => (
            <Link
              key={part.id}
              href={`/parts/${part.slug}`}
              id={part.slug}
              className="group relative bg-bg-card border border-border-subtle rounded-xl p-6 hover:border-brand-orange/40 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Part code + category */}
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 text-sm font-bold font-mono bg-brand-orange/10 text-brand-orange border border-brand-orange/20 rounded tracking-wide">
                  {part.partCode}
                </span>
                <span className="text-[10px] text-text-muted uppercase tracking-wider">{part.category}</span>
              </div>

              <h2 className="text-sm font-bold text-text-primary group-hover:text-brand-orange transition-colors mb-1.5">{part.name}</h2>
              <p className="text-xs text-text-secondary mb-3">{part.material}</p>

              {/* Compatible models */}
              <div className="mb-4">
                <span className="text-[10px] text-text-muted block mb-1.5">Compatible Models:</span>
                <div className="flex flex-wrap gap-1">
                  {part.compatibleModels.map((m) => (
                    <a key={m} href={`/pumps`} className="text-[10px] font-mono px-2 py-0.5 bg-bg-deep/80 text-text-secondary border border-border-subtle/50 rounded-md hover:text-brand-orange hover:border-brand-orange/30 transition-colors">
                      {m}
                    </a>
                  ))}
                </div>
              </div>

              {/* Specs preview */}
              <div className="pt-3 border-t border-border-subtle/50 space-y-1">
                {Object.entries(part.specs).slice(0, 3).map(([key, val]) => (
                  <div key={key} className="flex justify-between py-0.5">
                    <span className="text-[10px] text-text-muted">{key}</span>
                    <span className="text-[11px] font-mono text-text-primary tabular-nums truncate max-w-[160px]">{val}</span>
                  </div>
                ))}
              </div>

              {/* Arrow */}
              <div className="absolute top-6 right-6 w-7 h-7 rounded-full border border-border-default group-hover:border-brand-orange/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-4px] group-hover:translate-x-0">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="text-brand-orange"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
            </Link>
          ))}
        </div>

        {/* SEO keyword-rich content section */}
        <section className="bg-bg-surface border border-border-subtle rounded-xl p-8 mt-8">
          <h2 className="text-lg font-bold text-text-primary mb-4">Complete Slurry Pump Parts Catalog</h2>
          <div className="prose prose-invert prose-sm max-w-none text-text-secondary">
            <p className="leading-relaxed text-sm mb-4">
              SinoWear Pump manufactures a comprehensive range of <strong>slurry pump wear parts</strong> designed for
              <strong>100% interchangeability</strong> with Warman®, Weir Minerals®, and other major OEM brands. Our parts are used in mining operations worldwide,
              including gold mines in Western Australia and South Africa, copper mines in Chile and Peru, iron ore operations in Brazil, and coal preparation plants across China and Indonesia.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div>
                <h3 className="text-sm font-bold text-text-primary mb-2">Impellers</h3>
                <p className="text-xs leading-relaxed">
                  Our high chrome iron (A05) impellers feature 27% chromium content with HRC 58+ hardness, delivering exceptional wear resistance
                  in high-abrasive slurry applications. Natural rubber (R55) impellers provide superior impact and corrosion resistance for fine particle slurries.
                  Available for all AH, HH, G, and SP series pumps.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-primary mb-2">Volute Liners &amp; Wet End Components</h3>
                <p className="text-xs leading-relaxed">
                  Precision-cast volute liners with spiral profiles ensure optimal hydraulic performance matching original specifications.
                  Throatbushes, frame plate liners, and frame plate liner inserts complete the wet end assembly.
                  Every part undergoes dimensional inspection against OEM drawings before shipment.
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs text-text-muted">
              Looking for a specific part code not listed? We manufacture custom parts from your drawing or sample.
              Contact our engineering team with your part number or technical requirements.
            </p>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="text-center mt-12 pt-8 border-t border-border-subtle">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-semibold text-sm rounded-lg transition-all shadow-[0_0_16px_rgba(232,92,26,0.25)]"
          >
            Request Custom Part Quote
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
